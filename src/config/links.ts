export const links = {
    GITHUB: {
        OWNER: "omilang",
        REPO: "omi",
        get URL() {
            return `https://github.com/${this.OWNER}/${this.REPO}`;
        },
    },
    GITHUB_REPOS_API: "https://api.github.com/repos",
    DOCS: "https://github.com/omilang/docs",
    QUALSU: "https://qual.su",
    EXTENSION: "https://github.com/omilang/vscode-extension/releases",
}
