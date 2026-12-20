const projects = {
 "veyra": {
  "title": "Veyra",
  "tag": "AI / DISCORD",
  "intro": "An AI assistant for Discord with a web workspace for conversations, notes and tasks.",
  "overview": "I built Veyra to help run Discord communities and organise everyday work. The web app brings together conversations, tasks and notes. You can jump between them without leaving the keyboard.",
  "stack": [
   "TypeScript",
   "Discord",
   "Supabase",
   "Vercel"
  ],
  "features": [
   [
    "Quick navigation",
    "Press / outside a text field to search workspace pages. Use the arrow keys and Enter to open one."
   ],
   [
    "Local workspace",
    "Keep notes and a checklist in the browser, or open a text file to read it locally."
   ],
   [
    "Community tools",
    "Use Discord commands to coordinate onboarding and manage community roles."
   ]
  ],
  "status": "The website supports a guest workspace. Sign in for live AI.",
  "links": [
   [
    "Open Veyra",
    "https://veyra-interface.vercel.app/"
   ]
  ],
  "photos": [
   [
    "veyra",
    "Guest workspace"
   ],
   [
    "veyra-phone",
    "Phone overview"
   ],
   [
    "veyra-more",
    "Page switcher"
   ]
  ],
  "category": "Apps",
  "label": "Discord & web",
  "short": "Veyra"
 },
 "project-creation": {
  "title": "Project Creation",
  "tag": "FITNESS / DIGITAL PRODUCT",
  "intro": "A training log for workouts, nutrition and progress, built from the FITX prototype.",
  "overview": "Project Creation grew out of a daily fitness checklist. I brought workout logs and meal planning into one web app, with an account so people can return to their training history.",
  "stack": [
   "React",
   "Vite",
   "TypeScript",
   "Clerk",
   "Supabase",
   "Vercel"
  ],
  "features": [
   [
    "Training & progress",
    "Workout tracking, personal progression, avatar concepts and level-based engagement."
   ],
   [
    "Food & nutrition",
    "Food logging, meal planning and ingredient-driven recipe flows."
   ],
   [
    "Social systems",
    "Leaderboard, party and community interaction concepts."
   ],
   [
    "Cross-platform direction",
    "Installable web application, with Android and iOS ambitions."
   ],
   [
    "Authentication & data",
    "User account setup and saved training data infrastructure."
   ],
   [
    "Continued development",
    "Some integrations and mobile features are still being tested and refined."
   ]
  ],
  "status": "The screens here show installation and sign-in. A personal training log requires an account.",
  "links": [
   [
    "Open app",
    "https://project-creation-theta.vercel.app/"
   ]
  ],
  "photos": [
   [
    "train",
    "Desktop sign-in"
   ],
   [
    "train-phone",
    "Mobile sign-in"
   ],
   [
    "creation",
    "Installation guide"
   ]
  ],
  "category": "Apps",
  "label": "Fitness app",
  "short": "Project Creation"
 },
 "simply-management": {
  "title": "Simply Management",
  "tag": "COMMUNITY / SERVICES",
  "intro": "I help Astral’s team set up Discord servers, onboard members and build websites for creators.",
  "overview": "Astral founded Simply Management. I work on the server layouts, permissions, onboarding and web pages that help people choose a Discord setup for their community.",
  "stack": [
   "Discord",
   "Community management",
   "Onboarding",
   "Web design",
   "Client support"
  ],
  "features": [
   [
    "Server setup",
    "Channel architecture, permissions, role structures and onboarding concepts."
   ],
   [
    "Community operations",
    "Moderation workflows, tickets and scalable member journeys."
   ],
   [
    "Creative services",
    "Website design and brand-aligned digital experiences."
   ],
   [
    "Client packages",
    "Tiered options for different community sizes and requirements."
   ],
   [
    "Collaborative team",
    "Astral founded Simply Management. I contribute to Discord infrastructure and web design."
   ],
   [
    "Delivery process",
    "Intake, planning, implementation, review and handover."
   ]
  ],
  "status": "For server setup, revamps or website enquiries, contact Simply Management on Discord or by email.",
  "links": [
   [
    "Visit Simply",
    "https://simplymanagement-website.vercel.app/"
   ],
   [
    "Discord",
    "https://discord.gg/Gm4bXSzWyJ"
   ],
   [
    "Email",
    "mailto:support.simply.management@gmail.com"
   ]
  ],
  "photos": [
   [
    "simply",
    "Community services"
   ],
   [
    "simply-phone",
    "Mobile homepage"
   ],
   [
    "simply-more",
    "Service packages"
   ]
  ],
  "category": "Community",
  "label": "Discord services",
  "short": "Simply Management"
 },
 "streamdeck-web": {
  "title": "Web Deck",
  "tag": "Streaming tools",
  "intro": "Six controls for sending stream commands from a phone or a spare browser window.",
  "overview": "I built Web Deck so a browser can act as a second control panel. The buttons send events to a local Node server. A connected client can use those events for scene changes, clips and audio controls.",
  "stack": [
   "Web development",
   "Creator tools",
   "Streaming"
  ],
  "features": [
   [
    "Six keys",
    "Game, chat, clip, mute, break and marker controls."
   ],
   [
    "Live events",
    "Connected clients receive the pressed key through a server-sent event stream."
   ],
   [
    "Phone layout",
    "The same control surface fits a smaller screen."
   ]
  ],
  "status": "The screenshots come from a local run of the repository. Controlling an actual stream requires a connected client.",
  "links": [
   [
    "View repository",
    "https://github.com/YukiShinobi/streamdeck-web"
   ]
  ],
  "photos": [
   [
    "deck",
    "Local control panel"
   ],
   [
    "deck-phone",
    "Phone controls"
   ]
  ],
  "category": "Tools",
  "label": "Stream controls",
  "short": "Web Deck"
 },
 "secure-file-vault": {
  "title": "Secure File Vault",
  "tag": "SECURITY / EXPERIMENT",
  "intro": "A Node.js module for protecting file contents and issuing time-limited access tokens.",
  "overview": "A backend experiment in storing file data and defining who can retrieve it. The module provides functions for file processing and temporary access, with tests for the expected behaviour.",
  "stack": [
   "Security concepts",
   "Web development",
   "Data protection"
  ],
  "features": [
   [
    "File data",
    "The module works with buffers and returns the fields required to read them back."
   ],
   [
    "Access",
    "File and user identifiers travel with an expiry time."
   ],
   [
    "Tests",
    "The repository includes tests for the file and access functions."
   ]
  ],
  "status": "This is an unaudited prototype. Keep sensitive files out of it.",
  "links": [
   [
    "View repository",
    "https://github.com/YukiShinobi/secure-file-vault"
   ]
  ],
  "photos": [],
  "category": "Tools",
  "label": "Node.js library",
  "short": "Secure File Vault"
 },
 "collaborative-kanban": {
  "title": "Collaborative Kanban",
  "tag": "PRODUCTIVITY / EXPERIMENT",
  "intro": "A small board engine that tracks cards, moves and completion.",
  "overview": "I wrote the board logic separately from the interface. A move records where a card came from, where it went and which version of the board changed. Try a browser adaptation in the playground.",
  "stack": [
   "Workflows",
   "Collaboration",
   "Web UI"
  ],
  "features": [
   [
    "Columns",
    "Set up a board with custom columns and tasks."
   ],
   [
    "Changes",
    "Each move creates a new board version and adds an activity entry."
   ],
   [
    "Progress",
    "Count completed tasks and calculate the completion percentage."
   ]
  ],
  "status": "The playground uses example tasks and resets on refresh. The original module lives on GitHub.",
  "links": [
   [
    "Try the board",
    "index.html#playground"
   ],
   [
    "Source",
    "https://github.com/YukiShinobi/collaborative-kanban"
   ]
  ],
  "photos": [],
  "category": "Tools",
  "label": "Board engine",
  "short": "Collaborative Kanban"
 },
 "mc-tiers-ng": {
  "title": "MCRanks.NG",
  "tag": "Minecraft PvP",
  "intro": "A home for Nigerian Minecraft players to compare rankings, players and clans.",
  "overview": "MCRanks.NG brings the Nigerian Minecraft PvP community into one leaderboard. Players can switch from the season overview to individual profiles, clans and combat rankings.",
  "stack": [
   "Minecraft",
   "Server management",
   "Community systems",
   "Discord"
  ],
  "features": [
   [
    "Rankings",
    "See the current season and the top players."
   ],
   [
    "Players and clans",
    "Move between player profiles and clan standings."
   ],
   [
    "Combat",
    "Explore competitive modes from the main navigation."
   ]
  ],
  "status": "The public ranking site is live. The development repository is private.",
  "links": [
   [
    "Visit MCRanks",
    "https://mcranks-five.vercel.app/"
   ]
  ],
  "photos": [
   [
    "ranks",
    "PvP leaderboard homepage"
   ],
   [
    "ranks-phone",
    "Mobile season overview"
   ]
  ],
  "category": "Community",
  "label": "PvP rankings",
  "short": "MCRanks.NG"
 },
 "about": {
  "title": "Yuki Shinobi",
  "tag": "ABOUT / PROFILE",
  "intro": "I study computer science in the UK, build web apps and run gaming communities.",
  "overview": "I spend a lot of time on Discord and in Minecraft. Both shape what I build, from tools for server staff to projects that give people a reason to come back tomorrow.",
  "stack": [
   "Developer",
   "Minecraft server manager",
   "Lore",
   "Music",
   "Movies",
   "Content creation"
  ],
  "features": [
   [
    "Development",
    "Web applications, React interfaces, GitHub repositories and product experiments."
   ],
   [
    "Minecraft server management",
    "Organising server structures, player experiences and community workflows."
   ],
   [
    "Lore and worldbuilding",
    "Stories, fictional histories, character development and imaginative settings."
   ],
   [
    "Film",
    "Watching movies and appreciating visual storytelling."
   ],
   [
    "Music",
    "Listening to music as part of everyday life and creative work."
   ],
   [
    "Simply Management",
    "Contributing to Astral’s community and web services business."
   ]
  ],
  "status": "A personal overview. Technical projects and experiments are linked in the portfolio and their individual case studies.",
  "links": [
   [
    "GitHub",
    "https://github.com/YukiShinobi/"
   ],
   [
    "Contact",
    "mailto:support.simply.management@gmail.com"
   ]
  ],
  "photos": [],
  "category": "Tools",
  "label": "ABOUT / PROFILE",
  "short": "Yuki Shinobi"
 },
 "development": {
  "title": "Development",
  "tag": "SKILLS / SOFTWARE",
  "intro": "Web apps, developer tools and the services behind them.",
  "overview": "I use React, JavaScript and TypeScript to build interfaces, Node.js for services, and GitHub and Vercel to publish and test projects.",
  "stack": [
   "React",
   "JavaScript",
   "TypeScript",
   "Vite",
   "GitHub",
   "Vercel"
  ],
  "features": [
   [
    "Frontend engineering",
    "Responsive layouts and interactive user interfaces."
   ],
   [
    "Product development",
    "Developing prototypes, improving functionality and refining user experience."
   ],
   [
    "Deployment",
    "Connecting repositories to hosted applications and fixing build/deployment issues."
   ]
  ],
  "status": "See linked projects and GitHub repositories for specific implementation status.",
  "links": [
   [
    "GitHub",
    "https://github.com/YukiShinobi/"
   ]
  ],
  "photos": [],
  "category": "Tools",
  "label": "SKILLS / SOFTWARE",
  "short": "Development"
 },
 "minecraft": {
  "title": "Minecraft & lore",
  "tag": "GAMING / OPERATIONS",
  "intro": "Minecraft server management, multiplayer communities and fictional worlds.",
  "overview": "Running a server means thinking about what a new player sees, how staff handle problems and which stories connect the world. I work on all three.",
  "stack": [
   "Minecraft",
   "Server management",
   "Community systems",
   "Lore"
  ],
  "features": [
   [
    "Server operations",
    "Organising communities, staff workflows and server experiences."
   ],
   [
    "Multiplayer engagement",
    "Considering how players join, interact and keep coming back."
   ],
   [
    "Worldbuilding",
    "Imagining lore, backstories and connected narratives."
   ]
  ],
  "status": "My work covers server planning, staff workflows, lore and the experience of joining a new community.",
  "links": [
   [
    "View MC Tiers NG",
    "project.html?id=mc-tiers-ng"
   ]
  ],
  "photos": [],
  "category": "Tools",
  "label": "GAMING / OPERATIONS",
  "short": "Minecraft & lore"
 },
 "sorter": {
  "title": "SORTER",
  "tag": "Computer science",
  "intro": "Watch five sorting algorithms rearrange the same set of bars.",
  "overview": "I wanted to see where the work goes when an algorithm sorts a list. SORTER counts comparisons and writes as the bars move. Change the input or speed, then pause to inspect a step.",
  "stack": [
   "JavaScript",
   "Algorithms",
   "Data visualisation"
  ],
  "features": [
   [
    "Inputs",
    "Start with random, nearly sorted or reversed values."
   ],
   [
    "Playback",
    "Adjust the size and speed, or pause a run to follow a single change."
   ],
   [
    "Counters",
    "Compare operations and elapsed time across algorithms."
   ]
  ],
  "status": "The interactive version runs locally in your browser.",
  "links": [
   [
    "Run SORTER",
    "sorter/"
   ],
   [
    "Source",
    "https://github.com/YukiShinobi/SORTER"
   ]
  ],
  "photos": [
   [
    "sorter",
    "Bubble sort in progress"
   ],
   [
    "sorter-phone",
    "Mobile sorting controls"
   ]
  ],
  "category": "Tools",
  "label": "Visualiser",
  "short": "SORTER"
 },
 "fitx": {
  "title": "FITX",
  "tag": "Fitness prototype",
  "intro": "A daily checklist that turns training habits into a progress graph.",
  "overview": "FITX is the early experiment behind Project Creation. The idea was simple. Tick off a habit and see the effect immediately.",
  "stack": [
   "React",
   "JavaScript",
   "CSS"
  ],
  "features": [
   [
    "Checklist",
    "Log a workout, a cardio session, water or a meal."
   ],
   [
    "Feedback",
    "A points meter shows how much of the daily goal is complete."
   ],
   [
    "Trend",
    "The chart puts a day’s effort in context."
   ]
  ],
  "status": "This is the earlier prototype. Project Creation is the follow-up.",
  "links": [
   [
    "Try FITX",
    "https://fitx-app-psoe.vercel.app/"
   ],
   [
    "Project Creation",
    "project.html?id=project-creation"
   ]
  ],
  "photos": [
   [
    "fitx",
    "Habit tracker and progress chart"
   ],
   [
    "fitx-phone",
    "Mobile checklist"
   ]
  ],
  "category": "Apps",
  "label": "Fitness prototype",
  "short": "FITX"
 },
 "server-status": {
  "title": "Server Status Hub",
  "label": "Source code",
  "category": "Tools",
  "intro": "Latency, uptime history and TCP checks for a game server dashboard.",
  "repo": "https://github.com/YukiShinobi/server-status-hub",
  "photos": []
 },
 "rank-engine": {
  "title": "Rank Engine",
  "label": "Source code",
  "category": "Tools",
  "intro": "A rating engine for Elo, placements, ranked seasons and decay.",
  "repo": "https://github.com/YukiShinobi/rank-engine",
  "photos": []
 },
 "alr-sirr": {
  "title": "Alr-Sirr",
  "label": "Source code",
  "category": "Tools",
  "intro": "A Discord roleplay bot for quests, merit, codenames and lore.",
  "repo": "https://github.com/YukiShinobi/Alr-Sirr-3.0",
  "photos": []
 }
};

// Browser adaptation of Collaborative Kanban

function createBoard(title, columns = ['Backlog', 'In Progress', 'Review', 'Done']) {
  return {
    id: crypto.randomUUID(),
    title,
    version: 1,
    columns: columns.map((name, index) => ({ id: `col-${index + 1}`, name, cards: [] })),
    activity: []
  };
}

function addCard(board, columnId, input, actor = 'system') {
  const next = structuredClone(board);
  const column = next.columns.find(item => item.id === columnId);
  if (!column) throw new Error('Unknown column');
  const card = { id: crypto.randomUUID(), title: input.title, description: input.description ?? '', assignees: input.assignees ?? [], labels: input.labels ?? [] };
  column.cards.push(card);
  next.version += 1;
  next.activity.unshift({ type: 'card.created', actor, cardId: card.id, columnId, at: new Date().toISOString() });
  return next;
}

function moveCard(board, cardId, targetColumnId, targetIndex = 0, expectedVersion = board.version, actor = 'system') {
  if (board.version !== expectedVersion) throw new Error('Version conflict');
  const next = structuredClone(board);
  let card;
  let fromColumnId;
  for (const column of next.columns) {
    const index = column.cards.findIndex(item => item.id === cardId);
    if (index !== -1) {
      [card] = column.cards.splice(index, 1);
      fromColumnId = column.id;
      break;
    }
  }
  if (!card) throw new Error('Card not found');
  const target = next.columns.find(item => item.id === targetColumnId);
  if (!target) throw new Error('Target column not found');
  const safeIndex = Math.max(0, Math.min(targetIndex, target.cards.length));
  target.cards.splice(safeIndex, 0, card);
  next.version += 1;
  next.activity.unshift({ type: 'card.moved', actor, cardId, fromColumnId, toColumnId: targetColumnId, at: new Date().toISOString() });
  return next;
}

function boardStats(board) {
  const total = board.columns.reduce((sum, col) => sum + col.cards.length, 0);
  const done = board.columns.find(col => /done/i.test(col.name))?.cards.length ?? 0;
  return { total, done, completionPercent: total ? Number(((done / total) * 100).toFixed(1)) : 0 };
}

(() => {
 const $=id=>document.getElementById(id), all=selector=>[...document.querySelectorAll(selector)];
 const motion=window.YukiMotion.mount();
 const ease='cubic-bezier(.16,.86,.23,1)';
 const icon=cls=>document.querySelector('svg.'+cls).cloneNode(true);
 function make(holder,tag,text,cls) {
   const node=document.createElement(tag);
   if(text)node.textContent=text;
   if(cls)node.className=cls;
   holder.append(node);
   return node;
 }
 const menu=$('menu'),mast=document.querySelector('.mast');
 function toggle(v){mast.classList.toggle('open',v);menu.setAttribute('aria-expanded',String(v))}
 menu.onclick=()=>toggle(!mast.classList.contains('open'));
 document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)});
 document.addEventListener('keydown',e=>{
   if(e.key==='Escape'&&mast.classList.contains('open')){toggle(false);menu.focus()}
 });
 document.addEventListener('focusin',e=>{if(!mast.contains(e.target))toggle(false)});
 matchMedia('(max-width:900px)').addEventListener('change',()=>toggle(false));
 $('year').textContent=new Date().getFullYear();
 const fmt=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/London',hour:'2-digit',minute:'2-digit',timeZoneName:'short'});
 function clock(){$('uk').textContent=fmt.format(new Date())}
 clock();setInterval(clock,30000);

 // Full-size captures with pan, zoom, swipe and keyboard controls.
 const viewer=$('viewer'),pane=viewer.querySelector('.pane'),full=$('full');
 let current,photo=0,large=false,gesture=null;
 function zoom(v,point){
   large=v;
   const box=pane.getBoundingClientRect();
   const factor=Math.min(box.width/full.naturalWidth,box.height/full.naturalHeight)||1;
   pane.style.setProperty('--zw',Math.round(full.naturalWidth*factor*2.25)+'px');
   pane.style.setProperty('--zh',Math.round(full.naturalHeight*factor*2.25)+'px');
   pane.classList.toggle('enlarged',v);
   $('zoom').textContent=v?'Zoom out':'Zoom in';
   const x=point?(point.clientX-box.left)/box.width:.5;
   const y=point?(point.clientY-box.top)/box.height:.5;
   pane.scrollLeft=(pane.scrollWidth-pane.clientWidth)*x;
   pane.scrollTop=(pane.scrollHeight-pane.clientHeight)*y;
 }
 function show(idx){
   const list=current.photos;
   photo=(idx+list.length)%list.length;
   const [file,alt]=list[photo];
   zoom(false);
   full.src='photos/'+file+'.webp';
   full.alt=current.title+' — '+alt;
   $('vname').textContent=current.title;
   $('caption').textContent=(photo+1)+' / '+list.length+'   ·   '+alt;
   motion.tween(full,[{opacity:.45,scale:.98},{opacity:1,scale:1}],{duration:250,easing:ease});
 }
 function openShot(key,idx=0){
   current=projects[key];
   viewer.showModal();
   show(idx);$('close').focus();
 }
 $('zoom').onclick=()=>zoom(!large);
 $('close').onclick=()=>viewer.close();
 $('prev').onclick=()=>show(photo-1);
 $('next').onclick=()=>show(photo+1);
 viewer.addEventListener('keydown',e=>{
   if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();show(photo+(e.key==='ArrowLeft'?-1:1))}
   if(e.key==='+'||e.key==='=')zoom(true);
   if(e.key==='-')zoom(false);
 });
 pane.onpointerdown=e=>{
   if(!e.isPrimary||e.button!==0)return;
   gesture={x:e.clientX,y:e.clientY,l:pane.scrollLeft,t:pane.scrollTop};
   pane.setPointerCapture(e.pointerId);
 };
 pane.onpointermove=e=>{
   if(!gesture||!large||!e.isPrimary)return;
   pane.scrollLeft=gesture.l+gesture.x-e.clientX;
   pane.scrollTop=gesture.t+gesture.y-e.clientY;
 };
 pane.onpointerup=e=>{
   if(!gesture||!e.isPrimary)return;
   const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;
   if(Math.hypot(dx,dy)<6)zoom(!large,e);
   else if(!large&&Math.abs(dx)>42&&Math.abs(dx)>Math.abs(dy))show(photo+(dx<0?1:-1));
   gesture=null;
 };
 pane.onpointercancel=viewer.onclose=()=>{gesture=null};
 pane.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();zoom(!large)}};
 addEventListener('resize',()=>{if(viewer.open)zoom(false)});
 all('[data-open]').forEach(b=>b.onclick=()=>openShot(b.dataset.open));
 if(document.body.classList.contains('case')){
   const id=new URLSearchParams(location.search).get('id');
   const k=Object.hasOwn(projects,id)&&projects[id]?.features?id:'about';
   const d=projects[k];
   document.title=d.title+' — Yuki Shinobi';
   for(const s of ['title','intro','overview','status'])$(s).textContent=d[s];
   $('type').textContent=d.tag;
   $('stack').textContent=d.stack.join('  /  ');
   d.links.forEach(([caption,url],i)=>{
     const a=make($('links'),'a',caption,i?'out':'solid');a.href=url;a.append(icon('diagonal'));
   });
   d.photos.forEach(([name,alt],i)=>{
     $('gallery').hidden=false;
     const a=make($('gallery'),'button','','capture'),img=make(a,'img');
     img.src='photos/'+name+'.webp';img.alt=alt;
     make(a,'span','0'+(i+1)+' / '+alt).append(icon('diagonal'));
     a.onclick=()=>openShot(k,i);
   });
   for(const [name,text] of d.features) {
     const div=make($('features'),'div');make(div,'h3',name);make(div,'p',text);
   }
   const keys=Object.keys(projects).filter(p=>projects[p].features);
   for(let i=1;i<=3;i++){
     const id=keys[(keys.indexOf(k)+i)%keys.length];
     const a=make($('other'),'a',projects[id].title);a.href='project.html?id='+id;a.append(icon('diagonal'));
   }
   return;
 }

 const nav=all('nav a');
 function section(){
   let active;
   for(const a of nav) if($(a.hash.slice(1)).getBoundingClientRect().top<innerHeight*.36)active=a;
   if($('contact').getBoundingClientRect().top<innerHeight*.55)active=null;
   nav.forEach(a=>a===active?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
 }
 addEventListener('scroll',section,{passive:true});section();

 // The top print follows the pointer. On release, change the stack order
 // immediately, then animate from the previous visual transform.
 const deck=$('deck'),prints=all('.print'),thumbs=all('.thumbs button'),count=prints.length;
 let index=0,drag=null;
 function setPrint(n,dir=1){
   const previous=index;
   const old=prints.map(p=>getComputedStyle(p).transform);
   index=(n+count)%count;
   deck.removeAttribute('style');
   deck.classList.remove('dragging');
   prints.forEach((p,i)=>{
     const slot=(i-index+count)%count;
     p.getAnimations().forEach(a=>a.cancel());
     p.dataset.pos=String(slot);
     thumbs[i].setAttribute('aria-pressed',String(i===index));
     if(slot>2)return;
     const start=old[i]==='none'?'translateX('+dir*16+'%) rotate(12deg) scale(.9)':old[i];
     const dest=getComputedStyle(p).transform;
     motion.tween(p,[{transform:start},{transform:dest}],{duration:previous===index?320:525,easing:ease});
   });
   const p=projects[prints[index].dataset.id];
   $('current').textContent=p.title+' '+(index+1)+' of '+count;
   deck.setAttribute('aria-label','View '+p.title+' screenshots. Drag or use arrow keys to change project.');
 }
 function activeShot(){openShot(prints[index].dataset.id,0)}
 $('earlier').onclick=()=>setPrint(index-1,-1);
 $('later').onclick=()=>setPrint(index+1);
 thumbs.forEach((b,i)=>b.onclick=()=>setPrint(i,i<index?-1:1));
 const stamp=document.querySelector('.stamp');
 stamp.onclick=()=>{
   setPrint(index+1+Math.floor(Math.random()*(count-1)));
   motion.tween(stamp,[{rotate:'0deg'},{rotate:'360deg'}],{duration:620,easing:ease});
 };
 deck.onkeydown=e=>{
   if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();const dir=e.key==='ArrowRight'?1:-1;setPrint(index+dir,dir)}
   if(e.key==='Enter'||e.key===' '){e.preventDefault();activeShot()}
 };
 deck.onpointerdown=e=>{
   if(!e.isPrimary||e.button!==0)return;
   prints[index].getAnimations().forEach(a=>a.cancel());
   drag={x:e.clientX,y:e.clientY,seal:e.currentTarget.id==="flip"};deck.classList.add('dragging');deck.setPointerCapture(e.pointerId);
 };
 deck.onpointermove=e=>{
   if(!drag||!e.isPrimary)return;
   const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
   deck.style.setProperty('--x',dx*.85+'px');
   deck.style.setProperty('--y',dy*.64+'px');
   deck.style.setProperty('--twist',dx*.042+'deg');
 };
 deck.onpointerup=e=>{
   if(!drag||!e.isPrimary)return;
   const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
   const seal=drag.seal;
   drag=null;
   const step=Math.abs(dx)>Math.min(64,deck.offsetWidth*.14)?(dx<0?1:-1):0;
   setPrint(index+step,step||1);
   if(Math.hypot(dx,dy)<6){if(seal)setPrint(index+1);else activeShot()}
 };
 $('flip').onpointerdown=deck.onpointerdown;
 $('flip').onclick=e=>{if(e.detail===0)setPrint(index+1)};
 deck.onpointercancel=()=>{drag=null;setPrint(index)};
 deck.onclick=e=>{if(e.detail===0&&!viewer.open)activeShot()};


 const entries=all('.entry'),search=document.querySelector('.search input');
 let category='All';
 function filter(){
   const q=search.value.toLowerCase().trim();
   let n=0;
   for(const d of entries) {
     const text=(d.textContent+' '+d.dataset.text+' '+d.dataset.key).toLowerCase();
     const show=(category==='All'||category===d.dataset.category)&&text.includes(q);
     const hidden=d.hidden;
     d.hidden=!show;
     if(!show)d.open=false;
     else {
       if(hidden)motion.tween(d,[{opacity:0,translate:'0 12px'},{opacity:1,translate:'0 0'}],{duration:360,delay:n*27,easing:ease});
       n++;
     }
   }
   $('matches').textContent=!n?'No matches. Try another word or category.':q?n+(n===1?' project':' projects'):'';
 }
 all('[data-filter]').forEach(button=>button.onclick=()=>{
   category=button.dataset.filter;
   all('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));filter();
 });
 search.oninput=filter;
 filter();
 if(location.hash==='#interests'||location.hash==='#minecraft')$(location.hash.slice(1)).scrollIntoView();

 // Keep each demo independent. Only load SORTER when it is selected.
 const modes=all('[data-mode]');
 function mode(name){
   if(name==='sorting'&&!$('sorter').hasAttribute('src'))$('sorter').src='sorter/index.html';
   if(name!=='sorting')$('sorter').removeAttribute('src');
   modes.forEach(b=>{
     const is=b.dataset.mode===name;
     $(b.dataset.mode).hidden=!is;b.setAttribute('aria-pressed',String(is));
   });
 }
 modes.forEach(b=>b.onclick=()=>mode(b.dataset.mode));
 if(location.hash==='#sorting'||location.hash==='#game'){mode(location.hash.slice(1));$('playground').scrollIntoView()}

 let board,grab;
 function initBoard(){
   board=createBoard('Project studio',['To do','In progress','Done']);
   for(const [i,title] of [[0,'Test the menu'],[0,'Check the phone layout'],[1,'Capture Veyra'],[2,'Pick a typeface']]){
     board=addCard(board,board.columns[i].id,{title});
   }
   renderBoard();
 }
 function renderBoard(focus){
   $('lanes').replaceChildren();
   board.columns.forEach((column,i)=>{
     const lane=make($('lanes'),'div','','lane');
     lane.dataset.col=column.id;
     make(lane,'h3',column.name+' / '+column.cards.length);
     column.cards.forEach(card=>{
       const b=make(lane,'button',card.title,'task');
       b.dataset.card=card.id;
       const next=board.columns[(i+1)%3];
       b.setAttribute('aria-label',card.title+'. Move to '+next.name);
       make(b,'span',i===2?'↶':'→').setAttribute('aria-hidden','true');
       b.onpointerdown=ev=>{
         if(!ev.isPrimary||ev.button!==0)return;
         const r=b.getBoundingClientRect();
         grab={b,card,x:ev.clientX,y:ev.clientY,r};
         b.setPointerCapture(ev.pointerId);
       };
       b.onpointermove=ev=>{
         if(!grab||!ev.isPrimary)return;
         const dx=ev.clientX-grab.x,dy=ev.clientY-grab.y;
         if(!grab.ghost && Math.hypot(dx,dy)<7)return;
         if(!grab.ghost){
           const ghost=grab.ghost=b.cloneNode(true);
           ghost.classList.add('ghost');ghost.tabIndex=-1;ghost.setAttribute('aria-hidden','true');
           ghost.style.width=grab.r.width+'px';document.body.append(ghost);b.classList.add('dragged');
         }
         grab.ghost.style.left=grab.r.left+dx+'px';grab.ghost.style.top=grab.r.top+dy+'px';
         const hover=document.elementFromPoint(ev.clientX,ev.clientY)?.closest('.lane');
         all('.lane').forEach(l=>l.classList.toggle('over',l===hover));
       };
       b.onpointerup=ev=>{
         if(!grab||!ev.isPrimary)return;
         const dragged=!!grab.ghost;
         cleanup();
         if(!dragged)return;
         b.onclick=null;
         const drop=document.elementFromPoint(ev.clientX,ev.clientY)?.closest('.lane');
         if(drop)board=moveCard(board,card.id,drop.dataset.col);
         renderBoard();
       };
       b.onpointercancel=cleanup;
       b.onclick=ev=>{
         board=moveCard(board,card.id,next.id);
         renderBoard(ev.detail===0?card.id:null);
       };
       if(card.id===focus)b.focus({preventScroll:true});
     });
   });
   const s=boardStats(board);
   $('done').textContent=s.done+' / '+s.total+' done';
 }
 function cleanup(){
   grab?.ghost?.remove();grab?.b.classList.remove('dragged');grab=null;
   all('.over').forEach(l=>l.classList.remove('over'));
 }
 $('reset').onclick=initBoard;
 initBoard();

 const star=$('target'),field=$('field'),start=$('start');
 let points=0,finish=0,interval;
 function place(){
   star.style.left=Math.random()*(field.clientWidth-star.offsetWidth)+'px';
   star.style.top=Math.random()*(field.clientHeight-star.offsetHeight)+'px';
 }
 function clockGame(){
   const t=Math.max(0,Math.ceil((finish-Date.now())/1000));
   $('timer').textContent=t+'s';
   if(t)return;
   clearInterval(interval);
   star.disabled=true;star.style.left=star.style.top='';
   start.disabled=false;start.textContent='Play again';
   $('result').textContent='You caught '+points+(points===1?' star.':' stars.');
 }
 start.onclick=()=>{
   points=0;finish=Date.now()+30000;
   $('score').textContent='Score 0';$('result').textContent='';
   star.disabled=false;start.disabled=true;
   place();star.focus({preventScroll:true});clockGame();interval=setInterval(clockGame,200);
 };
 star.onclick=()=>{
   if(Date.now()>=finish)return clockGame();
   $('score').textContent='Score '+(++points);
   place();
 };
 addEventListener('resize',()=>{if(!star.disabled&&!$('game').hidden)place()});
 if('IntersectionObserver' in window){
   const watch=new IntersectionObserver(([e])=>{
     if(!e.isIntersecting)return; watch.disconnect();
     fetch('https://api.github.com/users/YukiShinobi').then(r=>r.ok?r.json():null).then(p=>{
       if(p)$('metrics').textContent=p.public_repos+' public repos  /  '+p.followers+' followers  /  '+p.following+' following  /  '+p.public_gists+' public gists';
     }).catch(()=>{});
   });
   watch.observe($('github'));
 }
})();
