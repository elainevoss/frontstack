frontstack
==========

React component library (2016). Started as the shared
UI for our dashboard: Button, Modal, Tabs, Table.
No CSS-in-JS (2016: plain CSS with token classes),
no required dependencies.

Principles
----------
* theme via CSS custom properties (2018: before that,
  tokens in JS)
* every component renders a boring DOM
* zero runtime deps for the core; framer-motion only
  in `frontstack/motion`
