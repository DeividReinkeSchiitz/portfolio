# Professional Profile Synchronization

Treat both language versions of the LinkedIn profile, both language versions of the resumes, and the portfolio as synchronized representations of the same professional history.

## Synchronization Rules

- Before changing professional information, inspect all three surfaces for the affected fact:
  - LinkedIn: English primary profile and Portuguese secondary profile, including the headline, About section, experience, education, skills, and featured projects; also inspect the resume PDFs stored in LinkedIn Jobs preferences.
  - Resumes: Portuguese sources in "resume/sections/pt/" and English sources in "resume/sections/en/", plus the published PDFs in "public/resume/".
  - Portfolio: the relevant page data and components under "src/app/".
- Never update only one surface when the change affects a shared fact such as a role, company, date, metric, technology, language level, project, education, or achievement.
- Use the latest user-confirmed information as the source of truth. If the sources conflict or a metric is ambiguous, stop and ask the user rather than inventing or silently choosing a value.
- Keep shared names, dates, metrics, titles, technologies, and proficiency levels consistent. Localize wording between Portuguese and English without changing the underlying fact.
- Every resume change must be made in both Portuguese and English. Every LinkedIn change must be made in both the English primary profile and the Portuguese secondary profile, using equivalent localized wording and the same facts.
- For resume changes, update both language sources and run "npm run resume:build" so "public/resume/curriculo.pdf" and "public/resume/resume.pdf" stay synchronized.
- After rebuilding the resumes, update every corresponding resume PDF stored in LinkedIn Jobs preferences. Use "public/resume/resume.pdf" for the English resume and "public/resume/curriculo.pdf" for the Portuguese curriculum whenever that language version is stored there.
- For portfolio changes, update every relevant rendered data source, not only a hidden or commented example. Confirm that the changed content is part of the active render path.

## LinkedIn Publication

- LinkedIn edits are public external side effects. Before typing or saving a profile change in the browser, obtain explicit user confirmation for the exact change and destination.
- Uploading, replacing, or deleting a resume PDF in LinkedIn Jobs preferences is an external side effect. Obtain explicit user confirmation for the exact file and destination before making the change.
- After the user confirms, update the requested LinkedIn surfaces and verify the published profile, not only the unsaved editor state.
- Keep the English and Portuguese LinkedIn headline, About section, and relevant experience aligned with the current resume and portfolio. Do not update only the English profile when a Portuguese profile exists, or vice versa.
- When editing LinkedIn, verify both language profiles after saving. If one language editor, session, or integration is unavailable, report the limitation and do not claim full synchronization.
- After a confirmed LinkedIn Jobs resume update, verify that each intended language PDF is present in preferences and that the obsolete version is no longer selected or used for applications. If LinkedIn does not expose enough information to verify the stored file, report the limitation.

## Synchronization Verification

After a synchronization change:

- Search for stale versions of changed metrics, dates, titles, or proficiency levels across the relevant source files.
- Run focused TypeScript checks for portfolio changes.
- Rebuild and text-check both published PDFs after resume changes.
- After explicit user confirmation, replace the corresponding resume PDFs in LinkedIn Jobs preferences with the newly built files and verify the stored entries.
- Re-read both language versions of the LinkedIn profile after a confirmed update and verify the exact public values.
- Report any verification limitation clearly. Never claim synchronization is complete when one surface remains unverified.
