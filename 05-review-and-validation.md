# Review and Validation

Run the local visual check:

```sh
node "<skill>/scripts/look.mjs" index.html --kind <kind>
```

Use trusted local HTML or loopback only.

- Add `--full` for complete sites.
- Inspect `.taste-skill/look/`.
- Regroup scattered text at quarter size.
- Check type, crops and wording at full size.
- Compare the weakest view to a peer and fix it.

Test the main action and keyboard return.

For trusted offline HTML:

- Try `--task steps.json --motion task`.
- Skip submissions, external links and downloads.
- Report results and gaps.
