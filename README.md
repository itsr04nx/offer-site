# The $0 Firm: Offer Site

Public landing page for Rohan's zero-licence internal platform offer.
Live at https://offer.rohan.run.place

## Deploy
The live copy is served by authelia-nginx from
`Workspace/authelia/nginx/portal/offer/index.html` (public vhost in
`authelia/nginx/default.conf`, wildcard cert, no SSO).
To deploy a change: copy `index.html` from this repo to that path,
commit both repos as the acting identity, verify
`curl -sk https://offer.rohan.run.place/` returns 200.

## Rules
- No em dashes anywhere on the site.
- No terminal-style status sections.
- Pricing and claims must match the real Firm. No invented testimonials.
- Clients bring their own AI keys. Never promise resold free tokens.
