"use client";

import { Checkbox } from "@/components/ui/Checkbox";
import { PasswordField } from "@/components/ui/PasswordField";
import { RadioGroup } from "@/components/ui/RadioGroup";
import { Select } from "@/components/ui/Select";
import { Switch } from "@/components/ui/Switch";
import { Textarea } from "@/components/ui/Textarea";
import { TextField } from "@/components/ui/TextField";
import { QUESTION_TITLE_MAX_LENGTH } from "@/lib/limits";

const courses = [
  { value: "cs212", label: "CS-212 Object Oriented Programming" },
  { value: "cs250", label: "CS-250 Data Structures" },
];

export function FormsDemo() {
  return (
    <form className="flex max-w-md flex-col gap-4" onSubmit={(event) => event.preventDefault()}>
      <TextField label="Full name" required placeholder="Your name" autoComplete="name" />
      <TextField
        label="University email"
        required
        type="email"
        defaultValue="ayesha@"
        error="Enter a full email address, like name@university.edu."
      />
      <TextField label="Disabled field" disabled defaultValue="Cannot edit" />
      <PasswordField label="Password" required showStrength hint="At least 8 characters." />
      <Textarea label="Title" limit={QUESTION_TITLE_MAX_LENGTH} rows={2} />
      <Textarea label="Over the limit" limit={5} defaultValue="Too long text" rows={2} />
      <Select label="Course" options={courses} placeholder="Choose a course" />
      <Select
        label="Course with error"
        options={courses}
        error="Choose a course."
        placeholder="—"
      />
      <RadioGroup
        legend="I am joining as"
        name="role"
        defaultValue="student"
        options={[
          { value: "student", label: "Student" },
          { value: "mentor", label: "Peer Mentor (needs verification)" },
        ]}
      />
      <Checkbox label="I accept the Terms and Community guidelines" />
      <Checkbox label="Required choice" error="Accept the terms to continue." />
      <Switch label="Email notifications" defaultChecked />
      <Switch label="Unavailable setting" disabled />
    </form>
  );
}
