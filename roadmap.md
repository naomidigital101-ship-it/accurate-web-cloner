# Selected security fixes

- [x] Protect the unused asset backup table with default-deny row security.
- [x] Remove unrestricted direct lead insertion while preserving validated server submissions and staff access.
- [ ] Storage read policy: blocked on user approval to restrict downloads to uploaders and administrators, removing intentionally public downloads and other staff access.
- [x] Verify the fixed findings with migration assertions and a fresh security scan.
- [x] Run both anonymous access regression checks successfully and record the two resolved findings using the finding management tool.