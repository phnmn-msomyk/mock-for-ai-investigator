# Workspace invoices

`POST /api/workspaces/:id/invoices` issues the monthly invoice of a workspace.

## Rules

1. Each workspace has one billing owner, chosen when the workspace is created.
2. An invoice shows the name and email of the billing owner.
3. The amount is the number of active members multiplied by the seat price of the workspace, minus the volume discount.
4. The volume discount is 10% for workspaces with 10 or more active members, and 20% for 50 or more.
5. An invoice shows the tax of the workspace's country as a separate amount: Germany (`DE`) 19%, France (`FR`) 20%, Poland (`PL`) 23%, Spain (`ES`) 21%.

## Late fees

- A workspace with overdue invoices pays a late fee of 1.5% of the overdue amount on its next invoice.
- The fee is rounded up to a whole cent.

## Service credits

- After downtime, support can give a workspace a credit of 1% to 25% of its previous invoice. It is taken off the next invoice, once.
- A credit is rounded down to a whole cent.

## Workspace country

- Every workspace has a country, entered by the admin who creates the workspace. Only the countries of rule 5 are accepted.
- The country is a two-letter code. It is kept as the admin typed it: `PL` and `pl` are the same country.

## User accounts

- A workspace admin can deactivate any user account.
- A deactivated user cannot sign in and does not count as an active member.
