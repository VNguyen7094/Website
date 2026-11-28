'use strict';
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const detailDialog = $('#detail-dialog');
const photoDialog = $('#photo-dialog');
const projects = {
 cooling: {
  "label": "CLIENT-SPONSORED SCHOOL PROJECT · CRITICAL DESIGN REVIEW · NOVEMBER 2026",
  "title": "Smart Water Cooling System",
  "subtitle": "Tropic · Iron Range Engineering · August 2026 to Present",
  "intro": "I’m a Student Engineer and Communication Lead on a five-person team evaluating compact water-cooling concepts for handheld bidet sprayers in Gulf Cooperation Council countries. Our Critical Design Review moves the comparison from background research to a shared design point, team modeling, and product benchmarks.",
  "sections": [
    [
      "The design problem",
      "Summer supply water can reach 50°C. We are comparing radiator, Peltier thermoelectric, and vapor-compression systems for a point-of-use unit beside a toilet. The client’s ideal mixed-water outlet is about 35°C for a 60-second use."
    ],
    [
      "Design direction",
      "The team is evaluating a 2-liter insulated cold-water store, chilled toward 13°C and mixed with the hot supply during use. The proposed design point uses about 1.3 GPM. These are design targets, not measured prototype performance. The package must fit within 35 × 25 × 14 cm."
    ],
    [
      "Progress documented in the CDR",
      [
        "Developed team energy-balance and MATLAB/Simscape models to compare the three cooling concepts. Modeling was led by another team member; these are team results.",
        "Benchmarked the concepts against eight existing products and prior project work.",
        "Defined eight evaluation criteria: electrical safety, thermal performance, flow and plumbing integration, size, noise, recovery, manufacturing cost, and energy use.",
        "Updated the weighted decision matrix and documented assumptions and information gaps that still affect the scores.",
        "Use a shared equation reference sheet to keep temperatures, flow rates, stored volumes, and variables consistent across the team’s analysis."
      ]
    ],
    [
      "What the team models indicate",
      "Under the report’s hot-summer assumptions, the tankless units that fit the size envelope do not provide enough cooling. Designs sized to meet the outlet target become too large, use too much power, or face start-up limitations. This supports investigating a stored-water approach that cools between uses. The 2-liter store-and-mix model still needs to be completed at the agreed design point."
    ],
    [
      "How we compare concepts",
      "The presentation uses a common comparison sequence: define the requirement, calculate or simulate performance, plan prototype checks, and compare the evidence. Prototype checks will examine cooling, flow, recovery, noise, and energy use under shared conditions; these checks are planned evaluation work."
    ],
    [
      "My contributions",
      [
        "Researched cooling concepts and key components and compared options against client requirements using Excel.",
        "Coordinate client and faculty-mentor meetings, prepare meeting agendas, and share requirements, feedback, and updates with the team.",
        "Contributed to the team’s presentation materials."
      ]
    ],
    [
      "My next task",
      "Confirm the design bathroom temperature, flow rate, and available electrical supply with Tropic. The report assigns this client clarification task to me for the final sprint."
    ],
    [
      "Remaining team work",
      [
        "Finish the stored-water model with confirmed operating conditions and compare it with benchmarks.",
        "Complete thermal mixing and log-mean temperature difference calculations to size a heat exchanger for the proposed package.",
        "Develop the packaging/CAD model; the report’s detailed packaging section identifies this as future work.",
        "Obtain stronger compressor and Peltier efficiency and noise data.",
        "Rescore the decision matrix, check ranking sensitivity, and prepare the final recommendation and handoff package."
      ]
    ]
  ],
  "note": "Sources: Team Tropic Critical Design Review report and draft presentation, November 2026. Figures show team simulations, not physical test results. A final cooling concept has not yet been selected, and safety compliance has not been established.",
  "figures": [
    [
      "tropic-outlet-temperature",
      "Team model: tankless outlet temperature",
      "The CDR compares modeled outlet temperatures as surrounding air temperature changes. The green band is the model’s 35–39°C comparison band. This tankless study is separate from the proposed 2-liter store-and-mix design."
    ],
    [
      "tropic-size-power",
      "Team model: size and electrical power",
      "The CDR compares the volume and electrical input needed for tankless designs to reach 37°C. The shaded box represents the report’s size and power limits. Values depend on the stated assumptions."
    ]
  ],
  "tags": [
    "Excel decision matrix",
    "Requirements review",
    "Concept evaluation",
    "Team thermal modeling",
    "Product benchmarking"
  ]
},
 arduino: {
  label: 'CIRCUIT PROJECT · MY CONTRIBUTION', title: 'Arduino Sensor and Control Circuits', subtitle: 'Collaborative Arduino circuit project',
  intro: 'I worked from a partner’s initial circuit and Arduino code. My contribution focused on reviewing the existing work, organizing wiring, and investigating signals.',
  sections: [
   ['What I contributed', ['Reviewed the initial Arduino code for possible simplification while working from the existing circuit design.', 'Adjusted the wire layout to reduce loose and crossed wires and improve wiring organization.', 'Used an oscilloscope, waveform generator, and Digilent WaveForms to analyze signals and investigate circuit behavior.']],
   ['What this work taught me', 'Improving an existing design starts with understanding how it works. I used code review, wiring changes, and signal analysis to investigate the circuit rather than treating each part separately.']
  ],
  note: 'My partner provided the first circuit and code draft. I did not independently design, build, or program the entire project. ',
  photos: [['servo-circuit','Servomotor circuit'],['sensor-detail','Sensor circuit detail'],['arduino-circuit','Arduino and breadboard']],
  tags: ['Arduino', 'Circuit analysis', 'Oscilloscope', 'Waveform generator', 'Digilent WaveForms']
 },
 planning: {
  "label": "DLA PROJECT · PROJECT MANAGEMENT COURSEWORK · FALL 2026",
  "title": "Northwoods Components Line Expansion Case",
  "subtitle": "Iron Range Engineering · Fictional coursework scenario",
  "intro": "For this DLA project in my project management class, I analyzed a manufacturing launch case and recommended how the team should respond to delays, safety concerns, budget pressure, and a late inspection request.",
  "sections": [
    [
      "Case conditions",
      "Over six weeks, a supplier fell one week behind, a guarding pinch point raised a safety concern, shift handoffs became inconsistent, and the project was about 8% over budget. Two weeks before the October 12 launch, Carla requested a new torque-check inspection step. These are facts from the fictional case."
    ],
    [
      "Schedule and resource planning",
      [
        "I recommended updating the schedule after the supplier delay and identifying affected tasks and the critical path.",
        "I identified validation as a dependency for final operator training and considered Marcus’s availability of about 10 hours per week when reviewing resource assignments.",
        "While waiting for equipment, I proposed preparing training materials, safety documents, quality procedures, and work instructions. Safety and validation should remain required before launch."
      ]
    ],
    [
      "Risk, quality, and shift communication",
      [
        "I recommended treating the supplier delay and guarding concern as active issues with assigned actions and owners.",
        "I proposed correcting the guarding issue before normal equipment use and completing validation against TerraLine requirements, including dimensional records, weld quality, and packaging protection.",
        "I recommended one approved handoff checklist or shared update for all shifts so operators receive consistent instructions."
      ]
    ],
    [
      "My torque-check recommendation",
      "I recommended modifying and conditionally accepting the request after reviewing its impact on scope, schedule, cost, quality, risk, equipment, and training. If existing equipment and a simple validated process could support the check, I proposed adding it before launch. If the permanent process required major equipment or would delay launch, I proposed a controlled temporary inspection for the first shipment and permanent implementation afterward."
    ],
    [
      "Monitoring and trade-offs",
      "I proposed reviewing schedule and safety daily and budget status twice per week, while tracking milestones, validation results, budget variance, and major risks. The trade-offs included time spent reviewing changes, possible temporary-inspection costs, and quality risk if the permanent check was delayed. I did not recommend skipping safety, validation, or training to meet the deadline."
    ],
    [
      "Connection to quality engineering",
      "I connected the torque-check request to preventing defective parts from reaching the customer. I recommended first defining the quality problem and testing the proposed inspection on a small number of parts, then reviewing cost, schedule, training, and quality impacts through change control."
    ]
  ],
  "note": "This is my analysis and recommendations for a fictional coursework case. I did not manage the launch, correct equipment guarding, validate the process, implement the torque check, or measure a resulting improvement.",
  "tags": [
    "Schedule and resource planning",
    "Critical path",
    "Risk and issue review",
    "Change control",
    "Quality requirements",
    "Shift communication"
  ]
}
};
projects.setup = {
 label: 'PROCESS IMPROVEMENT · STUDENT LEADERSHIP', title: 'A smoother weekly setup', subtitle: 'ASWCC Senator · Whatcom Community College · September 2025 to June 2026',
 intro: 'Coffee with Student Leaders was a recurring event. I used an Excel task spreadsheet to organize the weekly setup so the work was easier to follow.',
 sections: [['The starting point','Setup took about 5 minutes. Because the event repeated each week, organizing the tasks created an opportunity to save time.'],['My contribution','I organized the setup tasks in an Excel spreadsheet. This gave the recurring work a clear structure.'],['The result','Setup time decreased by 1 to 2 minutes from the 5-minute baseline.'],['What I take into engineering','A useful improvement can start with a small recurring task. I want to bring this habit of observing work and organizing the steps into manufacturing.']],
 note: 'This improvement took place in student senate event setup.', tags: ['Excel task spreadsheet','Process organization','Continuous improvement']
};
const skills = {
  "improvement": {
    "rows": [
      [
        "Lean operations",
        "Continuing to learn"
      ],
      [
        "Six Sigma",
        "White Belt certified"
      ],
      [
        "Plan-Do-Check-Act (PDCA)",
        "Knowledge"
      ],
      [
        "Define-Measure-Analyze-Improve-Control (DMAIC)",
        "Knowledge"
      ],
      [
        "Suppliers-Inputs-Process-Outputs-Customers (SIPOC)",
        "Knowledge"
      ],
      [
        "Fishbone diagrams",
        "Knowledge"
      ],
      [
        "5 Whys",
        "Knowledge"
      ],
      [
        "Standard work",
        "Knowledge"
      ],
      [
        "5S",
        "Knowledge"
      ]
    ],
    "proof": "Knowledge of continuous improvement methods, problem-solving tools, and workplace organization. I’m continuing to learn how these methods are used in manufacturing.",
    "project": null
  },
  "design": {
    "rows": [
      [
        "SolidWorks",
        "Currently learning"
      ],
      [
        "MATLAB",
        "Currently learning"
      ],
      [
        "Onshape",
        "3D CAD"
      ],
      [
        "Engineering statics",
        "Structural force calculations"
      ]
    ],
    "proof": "Our cooling project uses team thermal models and concept comparisons to evaluate client requirements. I’m learning MATLAB and SolidWorks; the packaging model remains planned work.",
    "project": "cooling"
  },
  "test": {
    "rows": [
      [
        "Oscilloscope & waveform generator",
        "Circuit signal analysis"
      ],
      [
        "Digilent WaveForms",
        "Circuit investigation"
      ],
      [
        "Thermocouples & decibel meters",
        "Ongoing project testing"
      ],
      [
        "Multimeter & calipers",
        "Class labs and projects"
      ],
      [
        "Tape measure, ruler & scale",
        "Hands-on measurement"
      ]
    ],
    "proof": "On the Arduino project, I used an oscilloscope, waveform generator, and Digilent WaveForms to investigate circuit behavior.",
    "project": "arduino"
  },
  "data": {
    "rows": [
      [
        "Microsoft Excel",
        "Decision matrices & task organization"
      ],
      [
        "Microsoft Word",
        "Documentation"
      ],
      [
        "Microsoft PowerPoint",
        "Presentations"
      ],
      [
        "Statistics",
        "Knowledge"
      ],
      [
        "Standard deviation",
        "Knowledge"
      ],
      [
        "Histograms",
        "Knowledge"
      ],
      [
        "Bar charts",
        "Knowledge"
      ]
    ],
    "proof": "I compared three cooling concepts with an Excel decision matrix. In student senate work, my Excel task spreadsheet helped cut weekly setup time by 1 to 2 minutes from a 5-minute baseline. My statistical knowledge includes standard deviation, histograms, and bar charts.",
    "project": "cooling"
  },
  "methods": {
    "rows": [
      [
        "Requirements review",
        "Cooling concept comparison"
      ],
      [
        "Life cycle cost analysis",
        "Ongoing project work"
      ],
      [
        "Scope, schedule & cost analysis",
        "Coursework"
      ],
      [
        "Quality & risk analysis",
        "Coursework"
      ],
      [
        "Change control",
        "Coursework"
      ],
      [
        "Critical path method",
        "Coursework"
      ],
      [
        "Risk and issue review",
        "Coursework"
      ],
      [
        "Resource planning",
        "Coursework"
      ]
    ],
    "proof": "In my Northwoods DLA project, I analyzed a supplier delay, safety issue, budget overrun, and late torque-check request. I recommended schedule updates, consistent shift handoffs, and conditional acceptance through change control.",
    "project": "planning"
  }
};

const photos = [
 {src:'mi-quang',title:'Mì Quảng',caption:'A specialty from Đà Nẵng, my hometown.',alt:'Mì Quảng with wide yellow noodles and toppings'},
 {src:'sticky-rice',title:'A Vietnamese breakfast',caption:'Sticky rice with pâté, shredded pork, fried garlic, Chinese sausage, pork loaf, and egg.',alt:'Sticky rice with a fried egg and Vietnamese savory toppings'},
 {src:'birthday-cake',title:'Birthday cake',caption:'A birthday cake I made.',alt:'Homemade birthday cake in a glass baking dish'},
 {src:'banh-canh',title:'Bánh canh cua',caption:'Vietnamese seafood noodle soup.',alt:'A bowl of bánh canh cua with herbs and side dishes'},
 {src:'concert',title:'At a concert',caption:'A photo of me at a concert.',alt:'Viet Trinh Nguyen at an indoor concert venue'}
];
let lastTrigger = null;
function openDialog(dialog, trigger) {
 lastTrigger = trigger || document.activeElement;
 dialog.showModal();
 $('.dialog-close',dialog).focus();
}
function showProject(key,trigger) {
 const p=projects[key]; if(!p) return;
 $('#dialog-content').innerHTML=`<div class="dialog-body"><p class="eyebrow">${p.label}</p><h2 id="dialog-title">${p.title}</h2><div class="dialog-subtitle">${p.subtitle}</div><p>${p.intro}</p>${p.sections.map(([title,body])=>`<h3>${title}</h3>${Array.isArray(body)?`<ul>${body.map(x=>`<li>${x}</li>`).join('')}</ul>`:`<p>${body}</p>`}`).join('')}${p.figures?`<div class="project-figures">${p.figures.map(([src,title,caption])=>`<figure><h3>${title}</h3><img src="assets/${src}.webp" alt="${title}" loading="lazy"><figcaption>${caption}</figcaption></figure>`).join('')}</div>`:''}${p.photos?`<div class="dialog-photos">${p.photos.map(([src,caption])=>`<figure><img src="assets/${src}.webp" alt="${caption}" loading="lazy"><figcaption>${caption}</figcaption></figure>`).join('')}</div>`:''}<div class="callout">${p.note}</div><div class="tags">${p.tags.map(x=>`<span>${x}</span>`).join('')}</div></div>`;
 openDialog(detailDialog,trigger);
 detailDialog.scrollTop=0;
}
$$('[data-project]').forEach(b=>b.addEventListener('click',()=>showProject(b.dataset.project,b)));
$('[data-overview]').addEventListener('click',event=>{
 $('#dialog-content').innerHTML=`<div class="dialog-body"><p class="eyebrow">QUICK INTRODUCTION</p><h2 id="dialog-title">Viet Trinh Nguyen</h2><p>I’m an industrial engineering student at Iron Range Engineering, Minnesota State University, Mankato. I’m interested in continuous improvement and interested in reducing wasted time, preventing mistakes, and making processes easier to follow.</p><div class="summary-points"><div><strong>What I study</strong><p>B.S. in Engineering, expected December 2028. Current GPA: 3.85. My ABET-accredited program combines mechanical and electrical studies, manufacturing processes, design, analysis, and industry-sponsored project work.</p></div><div><strong>What I’m working on</strong><p>A team cooling system study comparing three concepts using requirements, team thermal models, product benchmarks, and a weighted decision matrix. Packaging and the final recommendation are still in progress.</p></div><div><strong>Skills</strong><p>Excel decision matrices, circuit investigation, organized client communication, and reviewing and improving existing work.</p></div><div><strong>Availability</strong><p>An industrial or manufacturing engineering internship or co-op. I’m available full-time or part-time for internships and co-ops through my graduation in December 2028. I can work during the day for professional credit while taking technical classes at night on Zoom.</p></div></div><p>Away from engineering, I enjoy cooking Vietnamese food, making birthday cakes, and going to concerts.</p><a class="button gold" href="mailto:trinh.nguyen@ire.minnstate.edu">Email me ↗</a></div>`;
 openDialog(detailDialog,event.currentTarget);detailDialog.scrollTop=0;
});
$$('dialog').forEach(dialog=>{
 $('.dialog-close',dialog).addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom) dialog.close();}});
 dialog.addEventListener('close',()=>{if(lastTrigger?.isConnected)lastTrigger.focus({preventScroll:true});});
});
$$('[data-project-filter]').forEach(button=>button.addEventListener('click',()=>{
 const filter=button.dataset.projectFilter;
 $$('[data-project-filter]').forEach(b=>{const selected=b===button;b.classList.toggle('active',selected);b.setAttribute('aria-pressed',selected);});
 let count=0;$$('.project').forEach(p=>{p.hidden=filter!=='all'&&p.dataset.category!==filter;if(!p.hidden)count++;});
 $('#project-count').textContent=`Showing ${count} ${count===1?'project':'projects'}`;
}));
function setJourney(key){
 $$('[data-tab]').forEach(b=>{const selected=b.dataset.tab===key;b.setAttribute('aria-selected',selected);b.tabIndex=selected?0:-1;});
 $('#education-panel').hidden=key!=='education';$('#experience-panel').hidden=key!=='experience';
}
$$('[data-tab]').forEach(b=>b.addEventListener('click',()=>setJourney(b.dataset.tab)));
function setSkill(key){
 const skill=skills[key];
 $$('[data-skill]').forEach(b=>{const selected=b.dataset.skill===key;b.setAttribute('aria-selected',selected);b.tabIndex=selected?0:-1;});
 $('#skill-panel').setAttribute('aria-labelledby',`skill-${key}`);
 $('#skill-panel').innerHTML=skill.rows.map(([title,level])=>`<div class="skill-row"><span>${title}</span><small>${level}</small></div>`).join('')+`<div class="skill-proof"><span>${skill.project?'IN PRACTICE':'CONTINUOUS IMPROVEMENT KNOWLEDGE'}</span><p>${skill.proof}</p>${skill.project?'<button id="skill-project-link">View related project ↗</button>':''}</div>`;
 if(skill.project) $('#skill-project-link').addEventListener('click',e=>showProject(skill.project,e.currentTarget));
}
$$('[data-skill]').forEach(b=>b.addEventListener('click',()=>setSkill(b.dataset.skill)));
setSkill('improvement');
$$('[role=tablist]').forEach(list=>list.addEventListener('keydown',e=>{
 const tabs=$$('[role=tab]',list);const current=tabs.indexOf(document.activeElement);if(current<0)return;
 const vertical=list.getAttribute('aria-orientation')==='vertical';let next=current;
 if(e.key===(vertical?'ArrowDown':'ArrowRight'))next=(current+1)%tabs.length;
 else if(e.key===(vertical?'ArrowUp':'ArrowLeft'))next=(current-1+tabs.length)%tabs.length;
 else if(e.key==='Home')next=0;else if(e.key==='End')next=tabs.length-1;else return;
 e.preventDefault();tabs[next].click();tabs[next].focus();
}));
let activePhoto=0;
let visiblePhotos=photos.map((_,i)=>i);
function renderPhoto(){
 const p=photos[activePhoto];$('#lightbox-image').src=`assets/${p.src}.webp`;$('#lightbox-image').alt=p.alt;$('#photo-title').textContent=p.title;$('#photo-caption').textContent=p.caption;$('#photo-position').textContent=`${visiblePhotos.indexOf(activePhoto)+1} / ${visiblePhotos.length}`;
 $('#photo-prev').disabled=visiblePhotos.length<2;$('#photo-next').disabled=visiblePhotos.length<2;
}
function stepPhoto(direction){activePhoto=visiblePhotos[(visiblePhotos.indexOf(activePhoto)+direction+visiblePhotos.length)%visiblePhotos.length];renderPhoto();}
$$('[data-photo]').forEach(b=>b.addEventListener('click',()=>{activePhoto=Number(b.dataset.photo);renderPhoto();openDialog(photoDialog,b);}));
$('#photo-prev').addEventListener('click',()=>stepPhoto(-1));$('#photo-next').addEventListener('click',()=>stepPhoto(1));
photoDialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();stepPhoto(-1);}if(e.key==='ArrowRight'){e.preventDefault();stepPhoto(1);}});
$$('[data-gallery-filter]').forEach(b=>b.addEventListener('click',()=>{
 $$('[data-gallery-filter]').forEach(x=>{const selected=x===b;x.classList.toggle('active',selected);x.setAttribute('aria-pressed',selected);});
 visiblePhotos=[];$$('[data-photo]').forEach(x=>{x.hidden=b.dataset.galleryFilter!=='all'&&x.dataset.kind!==b.dataset.galleryFilter;if(!x.hidden)visiblePhotos.push(Number(x.dataset.photo));});
 $('#gallery-count').textContent=`Showing ${visiblePhotos.length} ${visiblePhotos.length===1?'photo':'photos'}`;
}));
const menu=$('.menu-toggle');menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',open);$('#nav').classList.toggle('open',open);});
$$('#nav a').forEach(a=>a.addEventListener('click',()=>{menu.setAttribute('aria-expanded','false');$('#nav').classList.remove('open');}));
menu.addEventListener('keydown',e=>{if(e.key==='Escape'){menu.setAttribute('aria-expanded','false');$('#nav').classList.remove('open');}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#nav').classList.contains('open')){menu.setAttribute('aria-expanded','false');$('#nav').classList.remove('open');menu.focus();}});
if('IntersectionObserver' in window){
 const navObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){$$('#nav a').forEach(a=>{const active=a.hash===`#${entry.target.id}`;a.classList.toggle('current',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});}}),{rootMargin:'-20% 0px -60% 0px'});
 $$('main section[id]').forEach(section=>navObserver.observe(section));
}
$('#copy-email').addEventListener('click',async()=>{
 try{await navigator.clipboard.writeText('trinh.nguyen@ire.minnstate.edu');$('#copy-status').textContent='Email copied to clipboard.';}catch{$('#copy-status').textContent='Select and copy: trinh.nguyen@ire.minnstate.edu';}
});

const sectionToggle = $('#section-toggle');
const sectionLinks = $('#section-links');
function closeSections(){sectionLinks.hidden=true;sectionToggle.setAttribute('aria-expanded','false');}
sectionToggle.addEventListener('click',()=>{const open=sectionLinks.hidden;sectionLinks.hidden=!open;sectionToggle.setAttribute('aria-expanded',String(open));});
$$('#section-links a').forEach(a=>a.addEventListener('click',closeSections));
document.addEventListener('click',e=>{if(!e.target.closest('.section-dock'))closeSections();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!sectionLinks.hidden){closeSections();sectionToggle.focus();}});
const sectionNames={home:'Home',about:'About',projects:'Projects',resume:'Resume',approach:'My approach',journey:'Experience',skills:'Skills',beyond:'Outside engineering',contact:'Contact'};
let scrollPending=false;
function updateReading(){const sections=$$('main section[id]').filter(s=>sectionNames[s.id]);let current=sections[0];for(const s of sections){if(s.getBoundingClientRect().top<=innerHeight*.38)current=s;}$('#current-section').textContent=sectionNames[current.id];$$('#section-links a').forEach(a=>{if(a.hash==='#'+current.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});const max=document.documentElement.scrollHeight-innerHeight;$('#reading-progress').style.width=(max>0?Math.min(100,scrollY/max*100):0)+'%';scrollPending=false;}
addEventListener('scroll',()=>{if(!scrollPending){scrollPending=true;requestAnimationFrame(updateReading);}},{passive:true});updateReading();
