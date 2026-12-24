# Workspace invoices

`POST /api/workspaces/:id/invoices` issues the monthly invoice of a workspace.

## Rules

1. Each workspace has one billing owner, chosen when the workspace is created.
2. An invoice shows the name and email of the billing owner.
3. The amount is the number of active members multiplied by the seat price of the workspace, minus the volume discount.
4. The volume discount is 10% for workspaces with 10 or more active members, and 20% for 50 or more.

## User accounts

- A workspace admin can deactivate any user account.
- A deactivated user cannot sign in and does not count as an active member.
