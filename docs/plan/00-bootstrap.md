## 0. Bootstrap (done) and maintenance

P0 is complete: plan, context files, tracker files, design inputs (`docs/design/`) and spec copies (`docs/specs/`) are in the repo.

**Re-split after editing `docs/FRONTEND_PLAN.md`** (run from the repo root):

```bash
node -e "const fs=require('fs'),p=require('path');const t=fs.readFileSync('docs/FRONTEND_PLAN.md','utf8');const s=t.split(/<!-- split: (.+?) -->\n/);for(let i=1;i<s.length;i+=2){fs.mkdirSync(p.dirname(s[i]),{recursive:true});fs.writeFileSync(s[i],s[i+1].trim()+'\n');}console.log((s.length-1)/2,'files');"
```

**Sibling backend clone (read-only).** Each developer clones both repos side by side:

```
<any folder>/educonnect-frontend
<any folder>/educonnect-backend
```

Claude Code may read `../educonnect-backend` only to sync the API contract (section 3.4). It never edits, commits or runs migrations there. If the folder is missing, it asks for the contract detail instead of guessing.
