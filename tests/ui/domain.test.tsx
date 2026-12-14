import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";

import { DomainDemo } from "@/app/dev/components/demos/Domain";
import { FileDropzone } from "@/components/ui/FileDropzone";
import { Markdown } from "@/components/ui/Markdown";
import { applyFormat, MarkdownEditor } from "@/components/ui/MarkdownEditor";
import { type Vote, VoteControl } from "@/components/ui/VoteControl";
import { validateFile } from "@/lib/files";
import { MAX_RESOURCE_FILE_BYTES } from "@/lib/limits";

import { axe } from "../axe";

function file(name: string, type: string, size = 10) {
  const result = new File(["x"], name, { type });
  Object.defineProperty(result, "size", { value: size });
  return result;
}

describe("domain components", () => {
  it("renders without accessibility violations", async () => {
    const { container } = render(<DomainDemo />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it("validates type and size before upload", () => {
    expect(validateFile(file("notes.pdf", "application/pdf"))).toBeUndefined();
    expect(validateFile(file("a.zip", "application/zip"))).toMatch(/not supported/);
    expect(validateFile(file("fake.pdf", "text/html"))).toMatch(/not supported/);
    expect(validateFile(file("empty.txt", "text/plain", 0))).toMatch(/empty/);
    expect(validateFile(file("big.mp4", "video/mp4", MAX_RESOURCE_FILE_BYTES + 1))).toMatch(
      /larger than 25 MB/,
    );
  });

  it("opens the file picker from the keyboard and rejects a bad file", async () => {
    const user = userEvent.setup({ applyAccept: false });
    const onFileChange = vi.fn();
    const { container } = render(
      <FileDropzone label="File" file={null} onFileChange={onFileChange} />,
    );
    const input = container.querySelector<HTMLInputElement>('input[type="file"]')!;
    const click = vi.spyOn(input, "click");
    await user.tab();
    await user.keyboard("{Enter}");
    expect(click).toHaveBeenCalled();
    await user.upload(input, file("a.zip", "application/zip"));
    expect(screen.getByRole("alert")).toHaveTextContent("not supported");
    expect(onFileChange).not.toHaveBeenCalled();
    fireEvent.drop(screen.getByText("Drag a file here, or"), {
      dataTransfer: { files: [file("notes.pdf", "application/pdf")] },
    });
    expect(onFileChange).toHaveBeenCalledOnce();
  });

  it("adds, switches and removes a vote", async () => {
    const user = userEvent.setup();
    function Voting() {
      const [vote, setVote] = useState<Vote>(0);
      return <VoteControl score={3 + vote} vote={vote} onVote={setVote} />;
    }
    render(<Voting />);
    const up = screen.getByRole("button", { name: "Upvote" });
    const down = screen.getByRole("button", { name: "Downvote" });
    await user.tab();
    await user.keyboard("{Enter}");
    expect(up).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("status")).toHaveTextContent("Score: 4");
    await user.click(down);
    expect(up).toHaveAttribute("aria-pressed", "false");
    expect(screen.getByRole("status")).toHaveTextContent("Score: 2");
    await user.click(down);
    expect(screen.getByRole("status")).toHaveTextContent("Score: 3");
  });

  it("explains why voting is disabled and ignores presses", async () => {
    const user = userEvent.setup();
    const onVote = vi.fn();
    render(<VoteControl score={1} vote={0} onVote={onVote} disabledReason="Own answer." />);
    const up = screen.getByRole("button", { name: "Upvote" });
    await user.click(up);
    expect(onVote).not.toHaveBeenCalled();
    expect(up).toHaveAccessibleDescription("Own answer.");
  });

  it("does not render raw HTML or script URLs", () => {
    const { container } = render(
      <Markdown>
        {
          '# Title\n\n<script>alert(1)</script>\n\n<b onclick="x()">hi</b>\n\n[bad](javascript:alert(1)) ![pic](https://example.com/a.png)'
        }
      </Markdown>,
    );
    expect(container.querySelector("script, b, img, h1")).toBeNull();
    expect(container.innerHTML).not.toMatch(/javascript:|onclick/);
    expect(screen.getByText("pic")).toHaveAttribute("href", "https://example.com/a.png");
  });

  it("formats the selection", () => {
    expect(applyFormat("hello world", 6, 11, "bold").value).toBe("hello **world**");
    expect(applyFormat("a\nb", 0, 3, "list").value).toBe("- a\n- b");
    expect(applyFormat("", 0, 0, "link").value).toBe("[link text](https://)");
  });

  it("types, formats and previews in the editor", async () => {
    const user = userEvent.setup();
    function Editor() {
      const [value, setValue] = useState("");
      return <MarkdownEditor label="Body" value={value} onChange={setValue} />;
    }
    render(<Editor />);
    await user.type(screen.getByRole("textbox", { name: "Body" }), "Hi ");
    await user.click(screen.getByRole("button", { name: "Bold" }));
    expect(screen.getByRole("textbox", { name: "Body" })).toHaveValue("Hi **bold text**");
    await user.click(screen.getByRole("tab", { name: "Preview" }));
    expect(screen.getByText("bold text").tagName).toBe("STRONG");
  });
});
