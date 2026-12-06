# Project architecture rules

- Public lead submissions use the validated server submission function; direct anonymous database insertion stays disabled because it bypasses validation.
- Keep database permission regression assertions in scripts/migrations and execute them within access-control migrations so failed assertions roll back the change.