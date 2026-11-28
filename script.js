// ===== COMMENT MODIFIER CE SITE =====
// Les listes plus bas (maquettes, insertion, partenaires, métiers,
// départements, enseignements) contiennent les textes affichés.
// Pour changer un texte, modifie-le entre les guillemets "".
// Ne supprime ni les virgules, ni les crochets [ ].

(function(){
  var views=[].slice.call(document.querySelectorAll("#views > section"));
  var tabs=document.getElementById("tabs");
  views.forEach(function(s){
    var li=document.createElement("li"),b=document.createElement("button"),c="var(--c"+(views.indexOf(s)%7+1)+")";s.style.setProperty("--c",c);b.style.setProperty("--c",c);
    b.type="button";b.textContent=s.dataset.title;b.setAttribute("role","tab");b.dataset.id=s.id;
    b.addEventListener("click",function(){show(s.id,true)});
    li.appendChild(b);tabs.appendChild(li);
  });
  function show(id,push){
    if(!views.some(function(s){return s.id===id}))id="accueil";
    views.forEach(function(s){s.hidden=s.id!==id});
    [].forEach.call(tabs.querySelectorAll("button"),function(b){
      var on=b.dataset.id===id;b.setAttribute("aria-selected",on);
      if(on&&b.scrollIntoView)b.scrollIntoView({inline:"center",block:"nearest"});
    });
    if(push&&location.hash!=="#"+id)location.hash=id;
    window.scrollTo(0,0);
  }
  window.addEventListener("hashchange",function(){show(location.hash.slice(1),false)});

  // MAQUETTES : les matières (UE) et les heures de chaque année
  var M={
    "DUT 1":[["Communication et management","60 h"],["Sciences de base","210 h"],["Informatique et électronique","420 h"],["Télécommunications et réseaux","210 h"]],
    "DUT 2":[["Communication et management","150 h"],["Sciences de l’ingénieur","90 h"],["Informatique et électronique","150 h"],["Télécommunications et réseaux","210 h"],["Projet et stage","300 h"]],
    "Ingénieur 1":[["Communication et management","120 h"],["Sciences de l’ingénieur","105 h"],["Génie électrique","75 h"],["Électronique","135 h"],["Informatique et télécommunications","75 h"]],
    "Ingénieur 2":[["Communication et management","60 h"],["Sciences de l’ingénieur","180 h"],["Génie électrique","150 h"],["Électronique","90 h"],["Informatique et télécommunications","300 h"]],
    "Ingénieur 3":[["Communication et management","150 h"],["Génie électrique","90 h"],["Électronique","60 h"],["Réseaux et télécommunications","240 h"],["Projet et stage","300 h"]]
  };
  var seg=document.getElementById("seg"),wrap=document.getElementById("tableWrap");
  function table(k){
    var rows=M[k].map(function(r,i){return "<tr><td>UE"+(i+1)+" · "+r[0]+"</td><td>"+r[1]+"</td></tr>"}).join("");
    wrap.innerHTML="<table><thead><tr><th>Unité d’enseignement</th><th>Volume</th></tr></thead><tbody>"+rows+
      "<tr class='total'><td>Total</td><td>900 h · 60 crédits</td></tr></tbody></table>";
    [].forEach.call(seg.children,function(b){b.setAttribute("aria-pressed",b.textContent===k)});
  }
  Object.keys(M).forEach(function(k){
    var b=document.createElement("button");b.type="button";b.textContent=k;
    b.addEventListener("click",function(){table(k)});seg.appendChild(b);
  });
  table("DUT 1");

  // INSERTION : le texte et le pourcentage de chaque barre
  var I=[["3 mois après",10],["6 mois après",25],["9 mois après",18],["1 an après",25],["Poursuite d’études",22]];
  document.getElementById("bars").innerHTML=I.map(function(r){
    return "<div class='bar'><span>"+r[0]+"</span><i style='width:"+r[1]*3+"%'></i><b>"+r[1]+" %</b></div>";
  }).join("");

  // PARTENAIRES : les noms affichés (tu peux en ajouter ou en enlever)
  var P=["Gabon Telecom","Total Gabon","Comilog","Moov Africa","SEEG","Sogara","Perenco","Schlumberger","Halliburton","Addax Petroleum"];
  document.getElementById("logos").innerHTML=P.map(function(p){return "<div>"+p+"</div>"}).join("");

  // MÉTIERS : nom du métier, description, niveau
  var J=[
    ["Administrateur réseaux","Installe, configure et surveille les réseaux pour qu’ils restent disponibles et sécurisés.","DUT ou Ingénieur"],
    ["Développeur d’applications","Conçoit et programme des applications mobiles et des sites web.","DUT ou Ingénieur"],
    ["Informaticien industriel","Programme et maintient les systèmes informatiques qui pilotent les machines et les usines.","DUT ou Ingénieur"],
    ["Technicien de maintenance informatique","Dépanne, répare et entretient les ordinateurs et les équipements du parc informatique.","Niveau DUT"],
    ["Technicien réseaux et télécoms","Installe et dépanne les équipements et les liaisons des réseaux.","Niveau DUT"],
    ["Chef de projet réseaux et télécommunications","Planifie, coordonne et suit les projets de déploiement de réseaux, de l’équipe au budget.","Niveau Ingénieur"],
    ["Ingénieur architecte réseaux et télécoms","Définit l’architecture globale d’un réseau : choix des technologies, sécurité, évolution.","Niveau Ingénieur"],
    ["Ingénieur concepteur réalisateur de réseau télécoms","Dimensionne et conçoit un réseau, puis supervise sa réalisation jusqu’à la mise en service.","Niveau Ingénieur"]
  ];
  document.getElementById("jobs").innerHTML=J.map(function(j,i){
    return "<div class='job' style='--jc:var(--c"+(i%7+1)+")'><h3>"+j[0]+"</h3><p>"+j[1]+"</p><span>"+j[2]+"</span></div>";
  }).join("");

  // DÉPARTEMENTS de l’école : nom, description, lien (vide = pas de lien)
  var D=[
    ["Sciences générales de l’ingénieur (SGI)","Classes préparatoires intégrées : une transition entre le lycée et les cycles ingénieurs, avec initiation aux travaux pratiques, à l’informatique et à la gestion de projet.",""],
    ["Génie mécanique (GM)","Forme des ingénieurs capables de concevoir, développer et optimiser des systèmes mécaniques innovants, entre théorie, pratique et recherche appliquée.",""],
    ["Génie électrique (GE)","Forme des techniciens supérieurs, des ingénieurs de conception et des chercheurs en électrotechnique, automatisme et informatique industrielle.",""],
    ["Génie informatique et télécommunications (GIT)","Parcours DUT et Ingénieur en génie réseaux et télécommunications.","#departement"],
    ["Génie civil (GC)","Forme des ingénieurs à concevoir, construire et entretenir les infrastructures, face à l’urbanisation et au développement durable. Cycles DUT, licence professionnelle et ingénieur de conception.",""]
  ];
  document.getElementById("deps").innerHTML=D.map(function(d,i){
    var c="--jc:var(--c"+(i+1)+")";
    return d[2]?"<a class='dep' href='"+d[2]+"' style='"+c+"'><h3>"+d[0]+"</h3><p>"+d[1]+"</p></a>"
      :"<div class='dep"+(d[1]?"":" empty")+"' style='"+c+"'><h3>"+d[0]+"</h3><p>"+(d[1]||"Informations à venir.")+"</p></div>";
  }).join("");

  // ENSEIGNEMENTS : nom de la discipline, description, étiquette
  var T=[
    ["Réseaux et protocoles","Conception, mise en œuvre et gestion des réseaux informatiques et des protocoles de communication : architectures fiables, performances et sécurité des données.","Discipline"],
    ["Sécurité informatique et réseaux","Protection des systèmes et des réseaux contre les attaques : cryptographie, détection d’intrusion et gestion des risques, pour garantir l’intégrité, la confidentialité et la disponibilité des informations.","Discipline"],
    ["Traitement du signal et des données","Analyse et interprétation des signaux et des données numériques : statistiques, apprentissage automatique, reconnaissance de formes, compression et vision par ordinateur.","Discipline"]
  ];
  document.getElementById("teach").innerHTML=T.map(function(j,i){
    return "<div class='job' style='--jc:var(--c"+(i+1)+")'><h3>"+j[0]+"</h3><p>"+j[1]+"</p><span>"+j[2]+"</span></div>";
  }).join("");

  show(location.hash.slice(1)||"accueil",false);
})();
