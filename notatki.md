# Instalacje

node -v 
npm -v
git -v

vscode
chrome

# GIT

Ctrl+ Shift+P -> clone 
https://github.com/ev45ive/asseco-angular-1226.git

# Bash
Terminal -> [+]v] -> Default profile -> Git Bash 

# Angular CLI
npm install -g @angular/cli
ng version
ng help

Angular CLI       : 22.3.0

# new workspace

ng new asseco --directory "."  --inline-style --inline-template  --routing  --skip-tests  --ssr false  --standalone   --zoneless  

✔ Which stylesheet system would you like to use? Tailwind CSS    [ https://tailwindcss.com  ]
✔ Which AI tools should Angular integrate with? https://angular.dev/ai/develop-with-ai VSCode    [ `AGENTS.md` + Angular MCP server config ]


production project considetarion:   --inline-style false  --inline-template false  --skip-tests false   

# Node, npm, semver
https://semver.org/
https://semver.npmjs.com/

npm i  // package.json + updates
npm ci // packacage-lock.json // strict integrity check


## Local Hot-Reload Dev Server

git pull
npm install
  
ng serve
ng s --open
ng s -o  
npm start

# Angular Material + Theme / CDK (headless)
ng add @angular/material


## Design Tokens

https://m3.material.io/foundations/design-tokens/overview
https://v21.primeng.org/theming/styled#architecture


## FlexBox
https://css-tricks.com/snippets/css/a-guide-to-flexbox/

http://www.flexboxdefense.com/
https://flexboxfroggy.com/


# CSS GRID
https://css-tricks.com/complete-guide-css-grid-layout/
https://cssgridgarden.com/


# CSS Specifity
https://css-tricks.com/specifics-on-css-specificity/ 

# CSS Selectors
https://flukeout.github.io/

# CSS 2022 Selectors

https://css-tricks.com/what-css-do-you-absolutely-have-to-know-in-2022/

https://caniuse.com/?search=container

https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Container_queries

https://web-platform-dx.github.io/baseline/

https://tailwindcss.com/docs/responsive-design#container-queries

https://tailwindcss.com/docs/hover-focus-and-other-states#styling-based-on-parent-state


# Schematics - ng generate ...

ng g c features/deals/pages/deals-list-page  
ng g c features/deals/ui/deal-list  
ng g c features/deals/ui/deal-tasks-list  
ng g c features/deals/ui/deal-details  
ng g c features/deals/ui/deal-editor



## Persistent Data Structures // Immutability
https://en.wikipedia.org/wiki/Persistent_data_structure



## Server
cd ./server
npm i 

npm run dev

http://localhost:3000/api-docs/#/Auth/get_auth_me
mock-access-u1


# RxJS

https://rxjs.dev/guide/operators

http://rxmarbles.com/

https://www.learnrxjs.io/

https://rx-viz.vercel.app/









