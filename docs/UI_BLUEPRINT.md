# Layout blueprint

**Phase 4.5 owner decision.** Place industrial training between Projects and Skills. Preserve the original four skills categories, two equal desktop columns, icon-and-label lists and two Core badges. Use a left-aligned heading and accessible technology descriptions. Follow with About and a compact education record.

**Approved Phase 4.4 showcase.** The owner selected equal-width project cards with real application previews, retained feature lists and shared filter state across grid and chronological views. Two columns begin at 960 px. Narrower layouts stack in source order. This decision supersedes the asymmetric project spans, editorial layout and interactive explorer proposals. Use the approved hero's emerald accents, browser-frame details and restrained lighting.

The [approved Phase 4.3R reference](design/hero-reference.png) supersedes the boxed hero and monochrome palette in the earlier wireframes. In the shared container, place the greeting, two-line role, approved copy, actions and social links on the left (45–50%) and the editor, orbit and technology marks on the right (50–55%). Stack in reading order at narrow widths and suppress orbital detail where it would crowd the editor. The Projects heading sits below a quiet divider. Existing project cards carry forward into Phase 4.4.

These are proposed arrangements for the approved bento direction. Wireframes describe source order, relative widths and content, and carry no visual sign-off. The homepage follows the owner's proposed order. Projects follow the introduction so a recruiter can inspect evidence before reading background. Training sits ahead of skills to distinguish experience from a tool inventory. [Content reference](CONTENT.md) · [Geometry and type](DESIGN_SYSTEM.md)

## Homepage wireframes

Read rows left to right, then down. Each bracketed number is a column span. Rows grow with copy. Contact and footer are separate landmarks. The header is shared across routes.

### Desktop · 12 columns

~~~text
Wordmark          Section links                 Theme    Resume
[8 Name · role · introduction · actions · socials] [4 Core stack]
[12 Projects · view selector · technology filters              ]
[6 StudyHub] [6 ChatSpark]
[6 UrbanMart] [6 InventLab]
[6 ShopHub]
[12 Experience · IndyBytes, Mohali · industrial training       ]
[7 Frontend skills                   ] [5 Backend skills       ]
[5 Databases and data management] [7 Tools and platforms       ]
[12 GitHub activity · period · graph · dates/counts · profile  ]
[7 About                             ] [5 Education            ]
[8 Contact · email                   ] [4 Professional links   ]
Footer · compact links                                     Top ↑
~~~

### Tablet · 6 columns

~~~text
Wordmark                         Theme     Menu (resume inside)
[4 Introduction and actions                ] [2 Core stack     ]
[6 Projects · view selector and wrapping filters               ]
[StudyHub] then [ChatSpark], [UrbanMart], [InventLab], [ShopHub]
[6 Experience                                                  ]
[3 Frontend                       ] [3 Backend                 ]
[3 Data                           ] [3 Tools                   ]
[6 GitHub activity                                             ]
[3 About                          ] [3 Education               ]
[6 Contact with wrapping links                                 ]
Footer links                                               Top ↑
~~~

### Mobile · single column

~~~text
Wordmark                             Theme   Menu
Name, role, introduction
Projects / protected resume / contact / socials
Compact core stack
Projects heading → view → wrapping filters → result count
StudyHub → ChatSpark → UrbanMart → InventLab → ShopHub
Experience · training context and approximate duration
Frontend → Backend → Data → Tools
GitHub activity · period, recent weeks, full dates/counts
About → Education
Contact · email → social links
Footer links → Back to top
~~~

### Section and breakpoint schedule

All widths are CSS pixels before zoom. The smaller layout applies whenever content cannot fit at the current text size. Treat 1024px as desktop for content and compact for navigation.

| Section | 320 | 375 | 768 | 1024 | 1440 |
|---|---|---|---|---|---|
| Navigation | Brand, compact labeled theme selector, menu. Panel in flow | Same | Compact bar, resume inside disclosure | Compact through 1199 | Inline Projects, Experience, Skills, About, Contact, theme and desktop resume |
| Hero | One column, stack CTA links, role wraps | One column, actions wrap | 4+2, stack names wrap | 8+4 | 8+4 inside 1200px cap |
| Grid projects | One column | One column | One column | Two equal columns | Two equal columns |
| Filters and view | Selector above wrapping chips | Same | Selector beside heading if it fits | Same | Same |
| Timeline alternative | Single rail, year then article, reduced indent | Same | Single rail, year alongside group | Year occupies 2 columns, entries 10 | Same |
| Experience | Company, context, location and duration stacked | Same | Heading/metadata 2, body 4 if space | 4+8 within full-width entry | Same |
| Skills | Each group full width, labels wrap | Same | Four groups in two rows of 3+3 | Two equal columns | Same |
| Activity | Show recent 12 weeks and date range, full accessible list by month | Same | Full year if it fits, otherwise recent weeks | Full year | Full year |
| About and education | Narrative then education card | Same | 3+3 | 7+5 | Same |
| Contact and footer | One column, email wraps anywhere, top link in flow | Same | Contact full width, links wrap | 8+4, top control in reserved edge space if available | Same |
| Detail / diagram | Stack facts, prose, figure, text equivalent. Vertical nodes | Same | 4+2 intro, main prose 6, vertical diagram if needed | 8+4 intro, 8-column prose, full-width figures | Same, max 68ch prose |
| Gallery / lightbox | One thumbnail per row, dialog fits dynamic viewport with scrolling caption | Same | Two columns, dialog controls wrap | Two columns, contained original | Same |

Keep the featured order in the DOM in grid mode. At 1024px a narrow secondary card can stack its actions and tags vertically. When filtered, lay out the matching entries in their original order using up to two equal columns on tablet and desktop. A single result stays readable at a max two-thirds desktop width. Do not reserve blank spots for missing projects.

### Photography and screenshots

Use the first row's screenshot to identify the product. Candidate source paths from `src/data/projects.js` are listed below. Review crops and visible personal information before showing these on the homepage. Each preview links to the existing case study. Preserve original filenames and casing.

| Project | Original | Framing |
|---|---|---|
| StudyHub | `/Projects/studyhub/dashboard.PNG` | Dashboard overview, 16:9 |
| ChatSpark | `/Projects/chatspark/chat-window.png` | Conversation UI, 16:9 |
| UrbanMart | `/Projects/urbanmart/homepage.png` | Storefront, 16:9 |
| InventLab | `/Projects/inventlabs/dashboard.PNG` | Inventory dashboard, compact 16:9 |
| ShopHub | `/Projects/shophub/home.PNG` | Storefront, compact 16:9 |

Keep previews at 16:9 across breakpoints, cropping only expendable chrome. Prefer contain with a neutral matte when cropping hides the named feature. Show the original aspect ratio and full frame in the lightbox. Cards have no prescribed height. In both themes keep screenshots true to their original colors with a thin neutral edge.

## Project detail wireframes · all five slugs

~~~text
Desktop
Shared header  /  Back to projects
[8 Project title, introduction, live/source] [4 Verified role/stack]
[12 Overview · lead screenshot and caption · gallery                ]
[8 Problem, then solution                   ] [4 Key features       ]
[8 Technology stack                                                ]
[12 Architecture figure and equivalent text                        ]
[8 Decisions and trade-offs · challenges and solutions · outcomes  ]
[12 Live demo / source                                              ]
[6 Previous project                         ] [6 Next project       ]
Footer

Tablet
Shared header / return link
[4 Title + actions] [2 Facts] → [6 Overview and gallery]
[6 Problem → Solution → Features → Stack → Architecture + text]
[6 Decisions → Challenges → Outcomes → Live/source] → [3 Prev][3 Next]

Mobile
Header → Return → Title → Actions → Facts → Overview → Screenshots
Problem → Solution → Features → Stack → Vertical architecture + text
Decisions → Challenges → Outcomes → Live/source → Previous → Next → Footer
~~~

Project-specific h1 and one h2 per major section. Use a single reading column for evidence, trade-offs and outcomes. The overview and supporting technical figures may span the full grid. Keep verified responsibilities and learnings with the relevant prose. Omit an empty optional section until verified material exists. At either end of the project list render the available neighbor with its full name. The shared 404 uses the same header, compact explanation and links to home and projects.

## Proposed component hierarchy

~~~text
Root layout
  Skip link · Navigation (disclosure, theme selector, protected resume)
  Main
    Home → Hero → Projects browser → Experience → Skills → GitHub activity
         → About with education → Contact
    Project → Project introduction → Overview / Gallery → Editorial sections
            → Architecture figure and equivalent text → Links → Adjacent projects
    Missing route → 404 recovery
  Footer · Back to top
~~~

Theme changes swap tokens only. Component order, screenshot content, focus order and intrinsic heights are identical across themes. Use region headings and spacing to establish hierarchy even when shadows and backgrounds are unavailable.

## Phase 4.7 detail layout as built

Return link → introduction and lead screenshot → project facts → overview, problem and solution → features → architecture figure and equivalent prose → engineering decisions and expandable development notes → technology links → screenshot gallery → adjacent projects and homepage exits.

The introduction and feature columns expand at 52rem. At 40rem, the gallery, architecture explanation and adjacent links can use two columns. Smaller screens follow document order. The diagram keeps its vertical reading direction across widths.
