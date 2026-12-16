# MCP integration contract

Implement a standards-based MCP server using the official TypeScript SDK. Keep credentials server-side and expose narrow, typed tools.

Initial read-only tools:
- jira_get_issue(issueKey)
- jira_search_issues(query, project)
- docs_search(query, application)
- github_search_code(owner, repo, query)
- github_read_file(owner, repo, path, ref)

Later write tools must use separate permissions and explicit approval references:
- github_create_branch(...)
- github_create_pull_request(...)
- playwright_run(...)

Validate every argument server-side, enforce repository/project allowlists, log correlation IDs and source references, and never return secrets to the model. Begin with read-only access.
