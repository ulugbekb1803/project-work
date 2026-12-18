# GitHub Actions CI practice

A minimal Node.js project for practicing a green → red → green CI pipeline.

## Run locally

```bash
npm install
npm test
```

## GitHub workflow

The workflow is stored at `.github/workflows/ci.yml`. It runs on every push to
`main` and on pull requests targeting `main`.

## Required three runs

1. **Green:** push the project as-is. Both tests should pass.
2. **Red:** temporarily change the expected result in the second test from
   `-5` to `-6`, then commit and push. The Actions run should fail.
3. **Green:** change the expected result back from `-6` to `-5`, then commit
   and push. The Actions run should pass again.

Open the repository's **Actions** tab and save the links to all three runs.
The red run's log should show the failing test named
`add() works with negative numbers`.
