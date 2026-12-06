/* Las elecciones en Alaejos.
   Resultados de Alaejos en todas las votaciones de las que hay datos por municipio desde 1977,
   dibujados en gráficos SVG y tablas. Sin dependencias ni descargas: los datos van aquí mismo.

   Cada votación es una línea de ELECCIONES:
     t: congreso | senado | municipales | autonomicas | europeas | referendum
     f: fecha; censo, vot (votantes), bl (en blanco), nu (nulos)
     r: [siglas, denominación, votos (, concejales en las municipales)], de más a menos votos
     fu: fuente (clave de FUENTES); prov: 1 si es el escrutinio provisional
     electos: concejales elegidos por lista; cand: candidatos al Senado [nombre, siglas, votos, elegido]
   Para añadir una elección basta con una línea nueva, en su lugar por fecha. Si la candidatura
   es heredera de otra (PP de AP, por ejemplo), se añade su sigla a FAMILIA. */
(function () {
  "use strict";
  var raiz = document.getElementById("elecciones");
  if (!raiz) return;
  var BASE = raiz.getAttribute("data-base") || "../../";
  var NS = "http://www.w3.org/2000/svg";

  // ================================================================ DATOS
  var ELECCIONES = [
    {"t":"congreso","f":"1977-06-15","censo":1468,"vot":1164,"bl":0,"nu":15,"fu":"interior","r":[["UCD","Union de Centro Democratico",519],["PSOE","Partido Socialista Obrero Español",356],["AP","Federacion de Partidos de Alianza Popular",153],["PCE","Partido Comunista de España",77],["AN18","Alianza Nacional 18 de Julio",16],["FDC-EDC","Coalicion Elect. Equipo de la Democracia Cristiana",10],["PSP-US","Partido Socialista Popular - Unidad Socialista",6],["FDI","Frente Democratico de Izquierdas",4],["AET","Agrupacion Electoral de Trabajadores",3],["FUT","Frente Unidad de los Trabajadores",3],["ADC","Agrupacion de Electores Carlistas",1],["FJONSA","Falange Española de las JONS Autentica",1]]},
    {"t":"congreso","f":"1979-03-01","censo":1627,"vot":1134,"bl":0,"nu":0,"fu":"interior","r":[["PSOE","Partido Socialista Obrero Español",527],["UCD","Union de Centro Democratico",386],["UN","Partido Union Nacional",93],["PCE","Partido Comunista de España",52],["CD","Coalicion Democratica",38],["PRE","Partido Ruralista Español",14],["PANCAL","Partido Nacionalista de Castilla y Leon",8],["PSOE-H","Part. Socialista Obrero Español(Sector Historico)",6],["PTE","Partido del Trabajo de España",3],["MC-OIC","Movimiento Comunista-Organiz.izquierda Comunista",2],["FJONSA","Falange Española de las JONS Autentica",1],["LCR","Liga Comunista Revolucionaria",1],["OCE-BR","Organizacion Comunista de España Bandera Roja",1],["ORT","Organizacion Revolucionaria de los Trabajadores",1],["PLIB","Partido Liberal",1]]},
    {"t":"municipales","f":"1979-04-03","censo":1630,"vot":1289,"bl":0,"nu":13,"fu":"interior","r":[["PSOE","Partido Socialista Obrero Español",640,6],["UCD","Unión de Centro Democrático",636,5]],"conc":11},
    {"t":"congreso","f":"1982-10-28","censo":1585,"vot":1234,"bl":6,"nu":25,"fu":"interior","r":[["PSOE","Partido Socialista Obrero Español",621],["AP-PDP","Alianza Popular - Partido Democrata Popular",286],["UCD","Union de Centro Democratico",231],["PCE","Partido Comunista de España",26],["FN","Asociacion Politica Fuerza Nueva",23],["CDS","Centro Democratico y Social",10],["PST","Partido Socialista de los Trabajadores",4],["UCE","Unificacion Comunista de España",2]]},
    {"t":"municipales","f":"1983-05-08","censo":1585,"vot":1234,"bl":0,"nu":0,"fu":"interior","r":[["PSOE","Partido Socialista Obrero Español",671,6],["AP-PDP-UL","Alianza Popular-Partido Demócrata Popular-Unión Li",563,5]],"conc":11},
    {"t":"referendum","f":"1986-03-12","censo":1613,"vot":933,"bl":111,"nu":31,"fu":"interior","r":[["Sí","Sí",529],["No","No",262]]},
    {"t":"congreso","f":"1986-06-22","censo":1621,"vot":1269,"bl":6,"nu":11,"fu":"interior","r":[["PSOE","Partido Socialista Obrero Español",606],["AP-PDP-PL","Coalicion Popular",498],["CDS","Centro Democratico y Social",78],["MUC","Mesa para la Unidad de los Comunistas",31],["IU","Coalicion Izquierda Unida",24],["PST","Partido Socialista de los Trabajadores",5],["FE-JONS","Falange Española de las JONS",4],["PRD","Partido Reformista Democratico",4],["PANCAL","Partido Nacionalista de Castilla y Leon",1],["UCE","Unificacion Comunista de España",1]]},
    {"t":"senado","f":"1986-06-22","censo":1621,"vot":1257,"bl":12,"nu":50,"fu":"interior","r":[["PSOE","Partido Socialista Obrero Español",1759],["AP-PDP-PL","Coalicion Popular",1342],["CDS","Centro Democratico y Social",186],["MUC","Mesa para la Unidad de los Comunistas",87],["IU","Coalicion Izquierda Unida",67],["PRD","Partido Reformista Democratico",13],["FE-JONS","Falange Española de las JONS",12],["PANCAL","Partido Nacionalista de Castilla y Leon",12]],"cand":[["Juan Antonio Arévalo Santiago","PSOE",589,1],["Alfonso Maroto San Sebastián","PSOE",585,1],["José Constantino Nalda García","PSOE",585,1],["José Luis Sainz García","AP-PDP-PL",484,0],["José Luis de los Mozos de los Mozos","AP-PDP-PL",448,1],["Federico Sáez de Vera","AP-PDP-PL",410,0],["Juan Bartolome Duran Suarez","CDS",63,0],["Juan Antonio López Sastre","CDS",62,0],["Jorge Vladimiro Poliz Laguna","CDS",61,0],["Alfredo Allue Buiza","MUC",29,0],["Ángel Nieto Rodero","MUC",29,0],["Carmen Villafañe Pedrosa","MUC",29,0],["Abel Manuel García Gutiérrez","IU",23,0],["Luis Vicente García Merino","IU",22,0],["Mario Pérez Antolin","IU",22,0],["María Begoña Abuja Valles","PANCAL",12,0],["José María Calvo de Coca","PRD",6,0],["María de la Paloma Gutiérrez Manuel","FE-JONS",6,0],["Beatriz Hernández Dancausa","PRD",5,0],["Leopoldo Juan García","FE-JONS",4,0],["José Ignacio Peral Martinez","PRD",2,0],["Mariano Babon Velasco","FE-JONS",2,0],["Rosa Hernández García","POSI",0,0]]},
    {"t":"municipales","f":"1987-06-10","censo":1611,"vot":1278,"bl":17,"nu":14,"fu":"interior","r":[["AP","Federacion de Partidos de Alianza Popular",626,6],["PSOE","Partido Socialista Obrero Español",454,4],["GIA","Grupo Independiente de Alaejos",167,1]],"conc":11},
    {"t":"europeas","f":"1987-06-10","censo":1611,"vot":1264,"bl":11,"nu":16,"fu":"interior","r":[["PSOE","Partido Socialista Obrero Español",548],["AP","Federacion de Partidos de Alianza Popular",452],["FN","Frente Nacional",94],["CDS","Centro Democratico y Social",63],["IU","Coalicion Izquierda Unida",40],["PTE-UC","P. Trabajadores de España-Unidad Comunista",9],["PDP","Partido Democrata Popular",7],["CV","Confederacion de los Verdes",5],["PORE","Part.de los Obreros Revolucionarios de España",4],["HB","Herri Batasuna",3],["LV","Los Verdes",3],["PH","Plataforma Humanista",3],["PST","Partido Socialista de los Trabajadores",2],["ANEMYA","Asamblea Nac.estudiant.de Medicina y Asociados",2],["FE-JONS","Falange Española de las JONS",1],["PANCAL","Partido Nacionalista de Castilla y Leon",1]]},
    {"t":"europeas","f":"1989-06-15","censo":1553,"vot":1062,"bl":13,"nu":5,"fu":"interior","r":[["PSOE","Partido Socialista Obrero Español",536],["PP","Partido Popular",378],["CDS","Centro Democratico y Social",48],["FN","Frente Nacional",22],["IU","Izquierda Unida",20],["RUIZ-MATEOS","Agrupacion de Electores Jose Maria Ruiz Mateos",11],["PTE-UC","P. de los Trabajadores de España-Unidad Comunista",10],["LV","Lista Verde (Adherida a los Verdes Europeos)",6],["PH","Partido Humanista",4],["HB","Herri Batasuna",2],["VERDE","Partido Verde (Vertice Esp. Reiv. Desr. Ecologico)",2],["PANCAL","(Cn)-Partido Nacionalista de Castilla y Leon",2],["LVE","Los Verdes Ecologistas",1],["CSD","Coalicion Socialdemocrata",1],["P.CAR.","Partido Carlista",1]]},
    {"t":"congreso","f":"1989-10-29","censo":1552,"vot":1244,"bl":6,"nu":8,"fu":"publico","r":[["PSOE","Partido Socialista Obrero Español",636],["PP","Partido Popular",477],["CDS","Centro Democrático y Social",69],["IU","Izquierda Unida",34],["LVE","Los Verdes Ecologistas",4],["Ruiz-Mateos","Agrupación Ruiz-Mateos",2],["PTE-UC","Partido de los Trabajadores de España-Unidad Comunista",2],["PH","Partido Humanista",2],["PST","Partido Socialista de los Trabajadores",1],["PCPE","Partido Comunista de los Pueblos de España",1],["FE-JONS","Falange Española de las JONS",1],["PANCAL","Partido Nacionalista de Castilla y León",1]]},
    {"t":"senado","f":"1989-10-29","censo":1552,"vot":1246,"bl":4,"nu":32,"fu":"interior","r":[["PSOE","Partido Socialista Obrero Español",1850],["PP","Partido Popular",1242],["CDS","Centro Democratico y Social",189],["IU","Izquierda Unida",92],["PTE-UC","Partido Trabajadores de España-Unidad Comunista",20],["PANCAL","Partido Nacionalista de Castilla y Leon",12],["FE-JONS","Falange Española de las J.O.N.S.",9],["PST","Partido Socialista de los Trabajadores",5],["PREPAL","Partido Regionalista del Pais Leones",2]],"cand":[["Juan Antonio Arévalo Santiago","PSOE",624,1],["María del Carmen Delgado Morais","PSOE",614,0],["José Constantino Nalda García","PSOE",612,0],["José Antonio González Caviedes","PP",467,1],["María del Carmen Marcos Serrano","PP",392,1],["Juan José Unceta Antón","PP",383,1],["Ovidio Fernández Carnero","CDS",71,0],["María de los Reyes Rodríguez Sanz","CDS",60,0],["Ángel Tesedo Fernández","CDS",58,0],["María Jesús Cabezas Pérez","IU",38,0],["Abel García Gutiérrez","IU",27,0],["Pedro López Alonso","IU",27,0],["Mercedes Ruiz Gama","PANCAL",12,0],["Ángel García Moro","PTE-UC",8,0],["María Isabel González Guardo","PTE-UC",6,0],["Ángel Nieto Rodero","PTE-UC",6,0],["Aitor Reinares Azkue","PST",5,0],["Josefina Pérez Moreno","FE-JONS",4,0],["Francisco Gutiérrez del Castillo","FE-JONS",3,0],["Jesús Fernández Villar","PREPAL",2,0],["Anastasio Rodríguez Martín","FE-JONS",2,0],["Benito Cea Zarzosa","CS",0,0]]},
    {"t":"municipales","f":"1991-05-26","censo":1554,"vot":1269,"bl":20,"nu":18,"fu":"interior","r":[["PSOE","Partido Socialista Obrero Español",618,5],["PP","Partido Popular",570,4],["CDS","Centro Democratico y Social",43,0]],"conc":9},
    {"t":"congreso","f":"1993-06-06","censo":1467,"vot":1269,"bl":4,"nu":4,"fu":"publico","r":[["PSOE","Partido Socialista Obrero Español",664],["PP","Partido Popular",503],["IU","Izquierda Unida",57],["CDS","Centro Democrático y Social",30],["URCL","Unidad Regionalista de Castilla y León",2],["UC","Unión Centrista",2],["LE","Los Ecologistas",1],["ARM-ADE","ARM-ADE",1],["NPS","NPS",1]]},
    {"t":"senado","f":"1993-06-06","censo":1467,"vot":1270,"bl":7,"nu":23,"fu":"interior","r":[["PSOE","Partido Socialista Obrero Español",1948],["PP","Partido Popular",1465],["IU","Izquierda Unida de Castilla y Leon",137],["CDS","Centro Democratico y Social",89],["URCL","Unidad Regionalista de Castilla y Leon",11],["VERDES","Los Verdes",6],["TC-PNC","Tierra Comunera-Partido Nacionalista Castellano",4],["FE-JONS","Falange Española de las J.O.N.S.",4],["LE","Los Ecologistas",2]],"cand":[["Juan Antonio Arévalo Santiago","PSOE",655,1],["Francisco Javier Paniagua Iñigue","PSOE",648,0],["María del Pilar Vicente Muñoz","PSOE",645,0],["José Antonio González Caviedes","PP",490,1],["Ramiro Felipe Ruiz Medrano","PP",489,1],["Juan José Unceta Antón","PP",486,1],["Clara Calvo Salamanca","IU",48,0],["José Ignacio Carrascosa Madariaga","IU",47,0],["José María López Casado","IU",42,0],["Pedro Luis Antona del Val","CDS",31,0],["Juan Bartolome Duran Suarez","CDS",29,0],["Antonio Garrosa Resina","CDS",29,0],["Antonio Carlos Nogueira Pérez","VERDES",6,0],["José Luis Álvarez Gilsanz","URCL",6,0],["Vicente Sanz Ferrero","TC-PNC",4,0],["Miguel Francia Urbon","URCL",3,0],["Francisco García del Pozo","URCL",2,0],["Ángela Rey Caballero","LE",2,0],["Agustín Aguado Vidal","FE-JONS",2,0],["Josefina Pérez Moreno","FE-JONS",1,0],["José Antonio Pérez Pérez","FE-JONS",1,0],["Ana Magdalena Cubelis Ibañez","UV",0,0],["José Espinosa Losa","NPS",0,0],["José González Luengo","PREPAL",0,0],["María del Carmen Soto Manzano","UPL",0,0]]},
    {"t":"europeas","f":"1994-06-12","censo":1448,"vot":1123,"bl":5,"nu":2,"fu":"interior","r":[["PSOE","Partido Socialista Obrero Español",572],["PP","Partido Popular",465],["IU","Izquierda Unida",63],["CPNT","Caza, Pesca, Naturaleza y Tradiciones",7],["FORO Y CDS","Coalicion Foro y CDS",4],["TC-PNC","Tierra Comunera-Part.nacionalista Castellano (Pep)",2],["GV","Grupo Verde",1],["RUIZ-MATEOS","Agrupacion de Electores Jose Maria Ruiz-Mateos",1],["JYB","Partido Justicia y Bienestar",1]]},
    {"t":"municipales","f":"1995-05-28","censo":1473,"vot":1296,"bl":6,"nu":4,"fu":"interior","r":[["PSOE","Partido Socialista Obrero Español",618,4],["PP","Partido Popular",536,4],["IU","Izquierda Unida de Castilla y Leon",132,1]],"conc":9},
    {"t":"congreso","f":"1996-03-03","censo":1459,"vot":1263,"bl":5,"nu":9,"fu":"interior","r":[["PSOE","Partido Socialista Obrero Español",659],["PP","Partido Popular",523],["IU","Izquierda Unida de Castilla y Leon",61],["UC","Union Centrista",3],["PH","Partido Humanista",2],["URCL","Unidad Regionalista de Castilla y Leon",1]]},
    {"t":"senado","f":"1996-03-03","censo":1459,"vot":1264,"bl":14,"nu":29,"fu":"interior","r":[["PSOE","Partido Socialista Obrero Español",1943],["PP","Partido Popular",1502],["IU","Izquierda Unida de Castilla y Leon",157],["UC","Union Centrista",10],["URCL","Unidad Regionalista de Castilla y Leon",6],["FEI","Falange Española Independiente",4],["PH","Partido Humanista",3],["LVE","Los Verdes Europeos-Los Verdes de Castilla y Leon",3],["AUN","Alianza por la Unidad Nacional",2],["CR","Coalicion Republicana",2],["PCPE","Partido Comunista de los Pueblos de España",1],["CIV","Candidatura Independiente de Valladolid",1]],"cand":[["Juan Antonio Arévalo Santiago","PSOE",652,1],["María Victoria de Diego Rivas","PSOE",649,0],["Juan Antonio García Calvo","PSOE",642,0],["José Antonio González Caviedes","PP",502,1],["Juan José Unceta Antón","PP",502,1],["Emilio Zapatero Villalonga","PP",498,1],["Clara Isabel Calvo Salamanca","IU",57,0],["José Ignacio Carrascosa Madariaga","IU",51,0],["María del Villar Sandoval Nieto","IU",49,0],["Alfonso Blanco Ojeda","UC",4,0],["Luis Cocho de la Riva","UC",3,0],["Juan Saulo Iglesias Hurtado","UC",3,0],["Ángel Cantador Caballero","PH",3,0],["Benito Cea Zarzosa","LVE",3,0],["María Eugenia Jiménez Rego","AUN",2,0],["Fermín Sánchez Martín","CR",2,0],["Manuel González Magariño","FEI",2,0],["Marcelino Gonzalo Piedrahita","URCL",2,0],["Crescencio López Cermeño","URCL",2,0],["Emiliano Reca Sotillo","URCL",2,0],["Marina García Benito","PCPE",1,0],["Pedro Jesús Arias Fraile","CIV",1,0],["Ignacio de la Arada Escudero","FEI",1,0],["María Diana Gimeno Álvarez","FEI",1,0],["Pablo Gimon Aranda","PCPE",0,0],["José Alberto Cebrian Velasco","CIV",0,0],["Miguel Ángel García Barrero","CIV",0,0],["Julio Justo de la Rosa","TC-PNC",0,0],["María Isabel Ramos Sahagun","TC-PNC",0,0],["Juan Carlos Bocos Rueda","TC-PNC",0,0],["Pilar Girbes Ferragut","UV",0,0],["Eduardo Ramos Hernández","PREPAL",0,0],["José María Pérez de Castro","FEA",0,0]]},
    {"t":"municipales","f":"1999-06-13","censo":1426,"vot":1209,"bl":20,"nu":32,"fu":"interior","r":[["PSOE","Partido Socialista Obrero Español",596,5],["PP","Partido Popular",523,4],["IU","Izquierda Unida de Castilla y Leon",38,0]],"conc":9},
    {"t":"europeas","f":"1999-06-13","censo":1426,"vot":1202,"bl":14,"nu":21,"fu":"interior","r":[["PSOE","Partido Socialista Obrero Español - Progresistas",572],["PP","Partido Popular",533],["IU","Izquierda Unida de Castilla y Leon",51],["PAE-I","Part. Autonomos de España y Ags. Inds. Españolas",2],["DM","C. por la Derogacion del Tratado de Maastrich",2],["LV (VERDES)","Los Verdes (C.e. Lv-Las Izquierdas de los Pueblos)",1],["TC-PNC","Tierra Comunera - Partido Nacionalista Castellano",1],["FEI","Falange Española Independiente",1],["URCL","Unidad Regionalista de Castilla y Leon",1],["PLN","Partido de la Ley Natural",1],["LV-GV","Los Verdes - Grupo Verde",1],["PCPE","Partido Comunista de los Pueblos de España",1]]},
    {"t":"congreso","f":"2000-03-12","censo":1411,"vot":1184,"bl":9,"nu":11,"fu":"interior","r":[["PSOE","Partido Socialista Obrero Español - Progresistas",573],["PP","Partido Popular",551],["IU","Izquierda Unida",28],["PCL","Candidatura Indep. Partido de Castilla y Leon",4],["TC-PNC","Tierra Comunera-Partido Nacionalista Castellano",4],["PLN","Partido de la Ley Natural",2],["FE","La Falange",1],["FEI-FE 2000","Falange Española Independiente-Falange 2000",1]]},
    {"t":"senado","f":"2000-03-12","censo":1411,"vot":1184,"bl":30,"nu":41,"fu":"interior","r":[["PP","Partido Popular",1547],["PSOE","Partido Socialista Obrero Español - Progresistas",1138],["IU","Izquierda Unida",535],["TC-PNC","Tierra Comunera-Partido Nacionalista Castellano",6],["PH","Partido Humanista",5],["IZCA","Izquierda Castellana",4],["UC-CDS","Union Centrista-Centro Democratico y Social",3],["FE","La Falange",3],["CTC","Comunion Tradicionalista Carlista",2],["FEI-FE 2000","Falange Española Independiente-Falange 2000",2],["PCL","Candidatura Indep. Partido de Castilla y Leon",1],["PC","Partido Carlista",1]],"cand":[["María Cristina Agudo Cadarso","PSOE",572,1],["Carmelo Casado Hernández","PSOE",566,0],["Antonio Herreros Herreros","IU",535,0],["María Mercedes Coloma Pesquera","PP",520,1],["José Ferrandez Otaño","PP",514,1],["Emilio Zapatero Villalonga","PP",513,1],["Doris María Benegas Haddad","IZCA",4,0],["José Luis González Montes","FE",3,0],["Andrés Hermosa Gacho","CTC",2,0],["Santiago Rodríguez Andrés","TC-PNC",2,0],["Juan Carlos Rad Moradillo","TC-PNC",2,0],["María Blanca Pajares de Mena","TC-PNC",2,0],["Arturo Camarero Fernández","FEI-FE 2000",2,0],["Rafael Collantes Núñez","PH",2,0],["Jesús García García","PH",2,0],["José María Benito Cruz","UC-CDS",1,0],["José María Martín Rodríguez","UC-CDS",1,0],["Manuel Gutiérrez Santana","UC-CDS",1,0],["María Inmaculada Florez Sánchez","PCL",1,0],["Miguel Ángel Jiménez Martinez","PC",1,0],["Marta Sánchez de la Fuente","PH",1,0],["José Jaime Gómez Aranega","PADE",0,0],["Josefa González García","PADE",0,0],["María Ángeles García Riquelme","PADE",0,0],["Ángel Semovilla Muñoz","PCL",0,0],["Elvira Toribio Catalina","PCL",0,0],["Julio César Caballero Lobejon","PCPE",0,0],["Constancio Marcos Domínguez","PCPE",0,0],["Juan Carlos Blanca Gómez","PCPE",0,0],["Miguel Peris Casades","UV",0,0],["Crescencio López Cermeño","URCL",0,0],["Adolfo Luis Sánchez Martín","URCL",0,0],["José Manuel Scardino Martín","URCL",0,0]]},
    {"t":"municipales","f":"2003-05-25","censo":1410,"vot":1231,"bl":14,"nu":14,"fu":"interior","r":[["PSOE","Partido Socialista Obrero Español",580,5],["PP","Partido Popular",530,4],["IU","Izquierda Unida de Castilla y Leon",48,0],["C.I.","Candidatura Indep. el Partido de Castilla y Leon",45,0]],"conc":9,"electos":{"PP":["Jesús Muñoz Lucas","Rafael Santana García","Fermín Berdote Pérez","Rocío Mangas Hernández"],"PSOE":["María Cristina Aguado Lucas","Carlos Mangas Nieto","Encarnación Coma González","Roberto Aguado Berdote","Ángel Castillo Iglesias"]}},
    {"t":"congreso","f":"2004-03-14","censo":1385,"vot":1227,"bl":15,"nu":8,"fu":"interior","r":[["PSOE","Partido Socialista Obrero Español",608],["PP","Partido Popular",562],["IU","Izquierda Unida",26],["CDS","Centro Democratico y Social",2],["CI","Cand. Independiente-El Partido de Castilla y Leon",2],["P. Cannabis","Part. Cannabis por la Legalizacion y Normalizacion",2],["PH","Partido Humanista",1],["TC-PNC","Tierra Comunera-Partido Nacionalista Castellano",1]]},
    {"t":"senado","f":"2004-03-14","censo":1385,"vot":1227,"bl":20,"nu":38,"fu":"interior","r":[["PSOE","Partido Socialista Obrero Español",1769],["PP","Partido Popular",1596],["IU","Izquierda Unida",55],["P. Cannabis","Part. Cannabis por la Legalizacion y Normalizacion",11],["TC-PNC","Tierra Comunera-Partido Nacionalista Castellano",7],["CI","Cand. Independiente-El Partido de Castilla y Leon",6],["PREPAL","Salamanca, Zamora, Leon PREPAL",6],["CDS","Centro Democratico y Social",6],["POSI","Partido Obrero Socialista Internacionalista",2],["PFYV","Partido Familia y Vida",1],["FE DE LAS J","Falange Española de las JONS",1],["OTRADEM","Otra Democracia Es Posible",1]],"cand":[["Tomás Manuel Rodríguez Bolaños","PSOE",597,1],["María Ángeles de la Rosa Maroto","PSOE",587,0],["Antonio Torres González","PSOE",585,0],["Adolfo Abejon Ortega","PP",536,1],["María Mercedes Coloma Pesquera","PP",531,1],["José Ferrandez Otaño","PP",529,1],["Pompeyo Velasco Fraile","IU",25,0],["Enrique Vidal Vegas Vergara","IU",19,0],["Clara Isabel Calvo Salamanca","IU",11,0],["José Antonio Mata López","P. Cannabis",5,0],["José María Bragado Moro","P. Cannabis",3,0],["David Roman Sausa","P. Cannabis",3,0],["Santiago Rodríguez Andrés","TC-PNC",3,0],["Rosa María Dacal Calle","CI",2,0],["Pedro Vallejo de la Cruz","CI",2,0],["Mercedes Villar Ferrero","CI",2,0],["Miguel Ángel Diego Núñez","PREPAL",2,0],["Olvido García Bartolome","PREPAL",2,0],["Araceli Royo Vaquero","PREPAL",2,0],["Pedro Sanz Bartolomesanz","TC-PNC",2,0],["Ángel Bezos García","TC-PNC",2,0],["María de los Ángeles Antolin Herreros","CDS",2,0],["José María Martín Rodríguez","CDS",2,0],["Luis Cocho de la Riva","CDS",2,0],["Encarnación Cerda Martín","POSI",1,0],["Francisco Cepeda Paniagua","POSI",1,0],["Manuel de Echanove Ravello","PFYV",1,0],["Anastasio Rodríguez Martín","FE DE LAS J",1,0],["Alberto de la Rosa Gimeno","OTRADEM",1,0],["Eva María Diaz Benavente","FE",0,0],["Rafael Collantes Núñez","PH",0,0],["Luis Miguel Cuesta Santos","PH",0,0],["Rosa María Gorgojo Gimeno","PH",0,0],["María Antonia Gomis Escribano","FA",0,0],["Miguel Ángel Arranz Morales","ESPAÑA 2000",0,0],["Juan Carlos Arnau Prats","ESPAÑA 2000",0,0],["Luis Vilar Rovira","ESPAÑA 2000",0,0],["Constancio Marcos Domínguez","PCPC-PCPE",0,0],["Julio Redondo Casado","PC",0,0],["Félix Vicente Gordon González","IR-PASOC",0,0],["Pablo Cano Mata","PACMA",0,0],["Jesús Montero Santirso","PADE",0,0],["José Romero Ferrer","CTC",0,0],["José María Belmonte Rodríguez","CTC",0,0],["Miguel Ángel Bernaldez Gutiérrez","CTC",0,0],["Carolina Eugenia Gutiérrez Sánchez","OTRADEM",0,0],["Alberto Pérez Martín","OTRADEM",0,0],["Enrique Pérez Martín","OTRADEM",0,0]]},
    {"t":"europeas","f":"2004-06-13","censo":1380,"vot":962,"bl":3,"nu":5,"fu":"interior","r":[["PSOE","Partido Socialista Obrero Español",480],["PP","Partido Popular",455],["IU","Izquierda Unida",17],["N.I.V.","Nueva Izquierda Verde",1],["PUM+J","Por Un Mundo Mas Justo",1]]},
    {"t":"referendum","f":"2005-02-20","censo":1354,"vot":783,"bl":53,"nu":16,"fu":"interior","r":[["Sí","Sí",649],["No","No",65]]},
    {"t":"municipales","f":"2007-05-27","censo":1383,"vot":1193,"bl":16,"nu":43,"fu":"interior","r":[["PSOE","Partido Socialista Obrero Español",569,5],["PP","Partido Popular",565,4]],"conc":9,"electos":{"PP":["Jesús Muñoz Lucas","Darío Rodríguez Barajas","Pablo Adolfo Santana Martín","Isabel Lucas Pérez"],"PSOE":["Carlos Mangas Nieto","Sandra Bilbao Vadillo","María Ángeles Frutos Santana","Félix Santana Santos","Juan Luis Parejo Calderón"]}},
    {"t":"congreso","f":"2008-03-09","censo":1303,"vot":1133,"bl":7,"nu":6,"fu":"interior","r":[["PSOE","Partido Socialista Obrero Español",579],["PP","Partido Popular",508],["IU","Izquierda Unida-Alternativa",16],["UPyD","Union Progreso y Democracia",9],["Cs","Ciudadanos-Partido de la Ciudadania",3],["PACMA","Partido Antitaurino contra el Maltrato Animal",2],["TC","Tierra Comunera",2],["FE de las JONS","Falange Española de las JONS",1]]},
    {"t":"senado","f":"2008-03-09","censo":1303,"vot":1131,"bl":12,"nu":23,"fu":"interior","r":[["PSOE","Partido Socialista Obrero Español",1675],["PP","Partido Popular",1478],["IU","Izquierda Unida-Alternativa",40],["SAIn","Solidaridad y Autogestion Internacionalista",22],["UPyD","Union Progreso y Democracia",21],["TC","Tierra Comunera",6],["PH","Partido Humanista",3],["PACMA","Partido Antitaurino contra el Maltrato Animal",2],["PSD","Partido Social Democrata",2],["PUM+J","Por Un Mundo Mas Justo",1],["Cs","Ciudadanos-Partido de la Ciudadania",1],["FE de las JONS","Falange Española de las JONS",1],["COMUNER@S","Comuner@s",1]],"cand":[["Mario Bedera Bravo","PSOE",563,1],["Alfonso Espinosa de los Monteros Bernal","PSOE",557,0],["María Marta Olmedo Palencia","PSOE",555,0],["Adolfo Abejón Ortega","PP",496,1],["José Ferrández Otaño","PP",491,1],["María Arenales Serrano Argüello","PP",491,1],["Eva Díez Sánchez","IU",15,0],["Nunilo Gato Pérez","IU",13,0],["María Eugenia Velasco De las Heras","IU",12,0],["María Jesús Herrero García","SAIn",8,0],["Diego Velicia Miranda","SAIn",7,0],["Ana María Sánchez Velasco","SAIn",7,0],["Rodrigo Alzaga Marín","UPyD",7,0],["María Del Mar Cabrero García","UPyD",7,0],["Rubén Domínguez Casado","UPyD",7,0],["María Jesús Bocos Bocos","PACMA",2,0],["Modesto Cortadas Palomares","PSD",2,0],["Julián Hernangomez Cantalapiedra","TC",2,0],["Juan Carlos Bocos Rueda","TC",2,0],["Beatriz Yuguero Jiménez","TC",2,0],["Carlos Colino Llamas","PUM+J",1,0],["Pablo Yañez González","Cs",1,0],["Anastasio Rodríguez Martín","FE de las JONS",1,0],["Doris María Benegas Haddad","COMUNER@S",1,0],["Jesús García García","PH",1,0],["María Mercedes Díaz Temprano","PH",1,0],["Francisco Alberto Morago García","PH",1,0],["Jesús Salamanca Alonso","U.R.C.L.",0,0],["Lorena Moratinos Delgado","U.R.C.L.",0,0],["José Luis Sanz Ferrero","U.R.C.L.",0,0],["Flavio García González","DN",0,0],["Elena Barrigón Gómez","LVE",0,0],["Pedro Antonio Marcos Flores","LVE",0,0],["Rosa María Pintado Alonso","LVE",0,0],["Asunción Silvia Fernández-Pacheco López-Pelaez","AES",0,0],["Constancio Marcos Domingo","PCPE",0,0],["Melquisedec García Cob","VERDES",0,0],["José Antonio Rueda Amado","AuN",0,0],["Juan Carlos García de Polavieja Piñerua","C.T.C.",0,0],["Juan José Cabello Roncero","POSI",0,0]]},
    {"t":"europeas","f":"2009-06-07","censo":1303,"vot":866,"bl":7,"nu":5,"fu":"interior","r":[["PSOE","Partido Socialista Obrero Español",428],["PP","Partido Popular",401],["UPyD","Unión Progreso y Democracia",12],["IU","Izquierda Unida: la Izquierda",8],["AES","Alternativa Española",2],["IZAN-RG","Izquierda Anticapitalista-Revolta Global",1],["LV-GVE","Los Verdes-Grupo Verde Europeo",1],["II","Iniciativa Internacionalista - la Solidaridad Entre los Pueblos",1]]},
    {"t":"municipales","f":"2011-05-22","censo":1306,"vot":1153,"bl":31,"nu":37,"fu":"interior","r":[["PSOE","Partido Socialista Obrero Español",625,5],["PP","Partido Popular",460,4]],"conc":9,"electos":{"PP":["Jesús Muñoz Lucas","Ramón Mangas Santana","Álvaro Jorge Martín Martín","José Manuel Santana de Miguel"],"PSOE":["Carlos Mangas Nieto","Sandra Bilbao Vadillo","María Ángeles Frutos Santana","Félix Santana Santos","Ángel del Castillo Aguado"]}},
    {"t":"autonomicas","f":"2011-05-22","censo":1273,"vot":1125,"bl":21,"nu":21,"fu":"publico","r":[["PP","Partido Popular",527],["PSOE","Partido Socialista Obrero Español",495],["IU","Izquierda Unida de Castilla y León",23],["PCAL-CI","PCAL-CI",17],["UPyD","Unión Progreso y Democracia",16],["PH","Partido Humanista",2],["PCAL","PCAL",1],["PACMA","PACMA",1],["PCPE","Partido Comunista de los Pueblos de España",1]]},
    {"t":"congreso","f":"2011-11-20","censo":1261,"vot":1047,"bl":11,"nu":16,"fu":"interior","r":[["PP","Partido Popular",527],["PSOE","Partido Socialista Obrero Español",445],["IU","Izquierda Unida de Castilla y León: la Izquierda Plural",24],["UPyD","Unión Progreso y Democracia",19],["FE de las JONS","Falange Española de las J.O.N.S.",3],["SAIn","Solidaridad y Autogestion Internacionalista",2]]},
    {"t":"senado","f":"2011-11-20","censo":1261,"vot":1045,"bl":25,"nu":37,"fu":"interior","r":[["PP","Partido Popular",1506],["PSOE","Partido Socialista Obrero Espa?ol",1281],["IU","Izquierda Unida de Castilla y Leon: la Izquierda Plural",53],["FE de las JONS","Falange Espa?ola de las J.O.N.S.",16],["UPyD","Union Progreso y Democracia",13],["P.C.P.E.","Partido Comunista de los Pueblos de Espa?a",3],["CCD","Ciudadanos de Centro Democratico",2],["SAIn","Solidaridad y Autogestion Internacionalista",1],["EQUO","EQUO",1],["PACMA","Partido Animalista contra el Maltrato Animal",1]],"cand":[["Alberto Gutiérrez Alberca","PP",508,1],["Santiago López Valdivielso","PP",499,1],["Ana María Torme Pardo","PP",499,1],["Emilio Álvarez Villazan","PSOE",432,1],["Pilar Fernández Pastor","PSOE",425,0],["María Jesús Fromesta Ruiz","PSOE",424,0],["María Teresa Martín Villoria","IU",19,0],["Pompeyo Velasco Fraile","IU",18,0],["Eva Díez Sánchez","IU",16,0],["César Toquero Acebes","UPyD",13,0],["Anastasio Rodríguez Martín","FE de las JONS",10,0],["María Cristina Lorenzo Pau","FE de las JONS",6,0],["Federico José Saiz Sandoval","P.C.P.E.",3,0],["Ingrid Zahara González Martín","CCD",2,0],["Diego Velicia Miranda","SAIn",1,0],["Martín Alonso Elia","EQUO",1,0],["María Jesús Bocos Bocos","PACMA",1,0],["José Ignacio Moratinos Delgado","U.R.C.L.",0,0],["María Lourdes García Cela","U.R.C.L.",0,0],["Marcelino Gonzalo Piedrahita","U.R.C.L.",0,0],["Ana María Sánchez Velasco","SAIn",0,0],["María Jesús Herrero García","SAIn",0,0],["Jezabel Redondo Rodríguez","D.N.",0,0],["Pedro Pérez Chico","U.C.E.",0,0],["María Jesús De la Fuente Guitart","PUM+J",0,0],["José Luis Arranz Arranz","D.N.",0,0],["Marcos Malaga Alonso","D.N.",0,0]]},
    {"t":"europeas","f":"2014-05-25","censo":1232,"vot":646,"bl":10,"nu":23,"fu":"interior","r":[["PSOE","Partido Socialista Obrero Español",277],["PP","Partido Popular",221],["UPyD","Unión Progreso y Democracia",35],["Podemos","Podemos",25],["IU","Izquierda Unida de Castilla y León: la Izquierda Plural",25],["Vox","Vox",16],["PARTIDO X","Partido X, Partido del Futuro",5],["FE de las JONS","Falange Española de las J.O.N.S.",2],["F.A.C.","Foro de Ciudadanos",1],["PREPAL","Salamanca-Zamora-León PREPAL",1],["PT","Partido Da Terra",1],["Cs","Ciudadanos-Partido de la Ciudadanía",1],["ACNV-BAR-PRAO-R.E.P.O-UNIO","Proyecto Europa",1],["D.N.","Democracia Nacional",1],["ALTER","Alternativa Republicana",1]]},
    {"t":"municipales","f":"2015-05-24","censo":1208,"vot":1017,"bl":26,"nu":25,"fu":"interior","r":[["PSOE","Partido Socialista Obrero Español",591,6],["PP","Partido Popular",375,3]],"conc":9,"electos":{"PP":["Faustino López Carracedo","Marta Alonso Mangas","Alberto Salamanques Baraja"],"PSOE":["Carlos Mangas Nieto","Sandra Bilbao Vadillo","Amalio Ramos Matilla","María Ángeles Frutos Santana","Ángel del Castillo Aguado","Vicente Buitrón Antón"]}},
    {"t":"autonomicas","f":"2015-05-24","censo":1201,"vot":1008,"bl":29,"nu":21,"fu":"publico","r":[["PSOE","Partido Socialista Obrero Español",456],["PP","Partido Popular",365],["Podemos","Podemos",43],["Cs","Ciudadanos",33],["CI-CCD","CI-CCD",24],["IU-Equo","IU-Equo",17],["UPyD","Unión Progreso y Democracia",7],["Vox","Vox",7],["FE de las JONS","Falange Española de las JONS",3],["ADEIZA","ADEIZA",2],["PACMA","PACMA",1]]},
    {"t":"congreso","f":"2015-12-20","censo":1199,"vot":946,"bl":11,"nu":8,"fu":"interior","r":[["PSOE","Partido Socialista Obrero Español",382],["PP","Partido Popular",367],["Cs","Ciudadanos-Partido de la Ciudadanía",95],["Podemos","Podemos",53],["UPeC-IU-IZC","Unidad Popular: Izquierda Unida, Unidad Popular en",16],["CCD","Ciudadanos de Centro Democrático",9],["UPyD","Unión Progreso y Democracia",3],["PCPE","Partido Comunista de los Pueblos de España",2],["PACMA","Partido Animalista contra el Maltrato Animal",1],["FE de las JONS","Falange Española de las JONS",1],["Vox","Vox",1]]},
    {"t":"senado","f":"2015-12-20","censo":1199,"vot":939,"bl":43,"nu":35,"fu":"interior","r":[["PSOE","Partido Socialista Obrero Español",1117],["PP","Partido Popular",1049],["Cs","Ciudadanos-Partido de la Ciudadanía",164],["Podemos","Podemos",122],["UPeC-IU-IZC","Unidad Popular: Izquierda Unida, Unidad Popular en",44],["UPyD","Unión Progreso y Democracia",13],["Vox","Vox",8],["FE de las JONS","Falange Española de las JONS",7],["PACMA","Partido Animalista contra el Maltrato Animal",4],["CCD","Ciudadanos de Centro Democrático",4],["PCPE","Partido Comunista de los Pueblos de España",3]],"cand":[["Emilio Álvarez Villazán","PSOE",380,1],["Emiliana Centeno Escudero","PSOE",371,0],["Juan de Dios José Tomás-Biosca Pérez","PSOE",366,0],["Migue Ángel Cortés Martín","PP",354,1],["Alberto Gutiérrez Alberca","PP",348,1],["María Arenales Serrano Argüello","PP",347,1],["Jesús Agustín San José Sancho","Cs",60,0],["Andrés Meneses Cartón","Cs",54,0],["Mónica Martín García","Cs",50,0],["Andrés Iván Dueñas Castrillo","Podemos",45,0],["Pilar Abad Carbajo","Podemos",40,0],["Polivio Armando Cuichan Cuichan","Podemos",37,0],["Doris María Benegas Haddad","UPeC-IU-IZC",16,0],["David González Sanz","UPeC-IU-IZC",14,0],["Ana Olivar Sigüenza","UPeC-IU-IZC",14,0],["Carolina Martín Palacín","UPyD",5,0],["Juan Antonio Espeso González","UPyD",4,0],["Rodrigo Alzaga Marín","UPyD",4,0],["Iván García Vázquez","FE de las JONS",4,0],["Roberto González Zarzuelo","CCD",4,0],["María Macarena Carazo Lefort","FE de las JONS",3,0],["Iván Hernández del Valle","PCPE",3,0],["Víctor Miguel Menéndez Quintana","Vox",3,0],["Luis Manuel Santos Martín","Vox",3,0],["Silvia Ruíz Villar","PACMA",2,0],["María Esther Bastardo Castaño","Vox",2,0],["Pablo Díez Rodríguez","PACMA",1,0],["Cristina Lorenzo Gallego","PACMA",1,0],["José Luis Arranz Arranz","DN",0,0],["María Yolanda Rodríguez Pérez","DN",0,0],["Oliver Nistal Calzon","DN",0,0],["María Jesús Herrero García","SAIn",0,0],["Diego Velicia Miranda","SAIn",0,0],["Ángela Vega Escudero","Recortes Cero",0,0]]},
    {"t":"congreso","f":"2016-06-26","censo":1181,"vot":939,"bl":7,"nu":9,"fu":"interior","r":[["PP","Partido Popular",396],["PSOE","Partido Socialista Obrero Español",348],["Cs","Ciudadanos-Partido de la Ciudadanía",101],["Unidos Podemos","Unidos Podemos",70],["CCD-CI","Ciudadanos de Centro Democrático-Candidatura Indep",2],["FE de las JONS","Falange Española de las JONS",2],["UPyD","Unión Progreso y Democracia",2],["ALCD","Alianza de Centro Democrático",1],["Vox","Vox",1]]},
    {"t":"senado","f":"2016-06-26","censo":1181,"vot":928,"bl":30,"nu":31,"fu":"interior","r":[["PP","Partido Popular",1155],["PSOE","Partido Socialista Obrero Español",1033],["Cs","Ciudadanos-Partido de la Ciudadanía",180],["Unidas Podemos","Unidos Podemos",162],["Vox","Vox",18],["UPyD","Unión Progreso y Democracia",12],["FE de las JONS","Falange Española de las JONS",12],["CCD-CI","Ciudadanos de Centro Democrático-Candidatura Indep",3]],"cand":[["Miguel Ángel Cortés Martín","PP",387,1],["María Arenales Serrano Argüello","PP",387,1],["Alberto Gutiérrez Alberca","PP",381,1],["Emilio Álvarez Villazán","PSOE",350,1],["Emiliana Centeno Escudero","PSOE",342,0],["Juan de Dios José Tomás-Biosca Pérez","PSOE",341,0],["Jesús Agustín San José Sancho","Cs",65,0],["Miguel Ángel Parra Parra","Cs",58,0],["Nuria Duque Estaire","Cs",57,0],["Andrés Iván Dueñas Castrillo","Unidas Podemos",55,0],["Carmen Duce Diáz","Unidas Podemos",54,0],["Carlos Sánchez-Reyes de Palacio","Unidas Podemos",53,0],["Víctor Miguel Menéndez Quintana","Vox",7,0],["José Ignacio García-Conde del Castillo","Vox",6,0],["Amelia Dolores Sanz Chapado","Vox",5,0],["Iván García Vázquez","FE de las JONS",5,0],["Cesáreo Hernández Iglesias","UPyD",4,0],["Carlos Velázquez Callado","UPyD",4,0],["Ana María Cabero Pérez","UPyD",4,0],["María Macarena Carazo Lefort","FE de las JONS",4,0],["Francisco Javier del Campo Velasco","FE de las JONS",3,0],["Félix Antonio Calleja Bolado","CCD-CI",1,0],["María Córcoles Gutiérrez","CCD-CI",1,0],["Mario Fernández Rodríguez","CCD-CI",1,0],["Vanesa García Sáez","PACMA",0,0],["Jesús García Marciel","PACMA",0,0],["Laura Vicente Cenamor","PACMA",0,0],["Miguel Ángel Martínez Sevilla","Recortes Cero",0,0],["María Jesús Herrero García","SAIn",0,0],["Diego Velicia Miranda","SAIn",0,0],["Ana María Sánchez Velasco","SAIn",0,0],["Iván Hernández del Valle","PCPE",0,0],["José Ignacio Moratinos Delgado","ALCD",0,0],["José Luis García Torrego","P-LIB",0,0]]},
    {"t":"congreso","f":"2019-04-28","censo":1136,"vot":950,"bl":5,"nu":11,"fu":"interior","r":[["PSOE","Partido Socialista Obrero Español",400],["PP","Partido Popular",188],["Vox","Vox",177],["Cs","Ciudadanos-Partido de la Ciudadanía",127],["Unidas Podemos","Unidas Podemos",38],["PUM+J","Por Un Mundo Más Justo",2],["PCTE","Partido Comunista de los Trabajadores de España",1],["Recortes Cero","Recortes Cero-Grupo Verde-Partido Castellano-Tierr",1]]},
    {"t":"senado","f":"2019-04-28","censo":1136,"vot":946,"bl":13,"nu":30,"fu":"interior","r":[["PSOE","Partido Socialista Obrero Español",1173],["PP","Partido Popular",628],["Cs","Ciudadanos-Partido de la Ciudadanía",403],["Vox","Vox",365],["Unidas Podemos","Unidas Podemos",97],["UNIÓN REGIO","Unión Regionalista de Castilla y León",3],["PACMA","Partido Animalista contra el Maltrato Animal",2],["Recortes Cero","Recortes Cero-Grupo Verde-Partido Castellano-Tierr",1],["PCPE","Partido Comunista de los Pueblos de España",1],["PUM+J","Por Un Mundo Más Justo",1]],"cand":[["Manuel Escarda Escarda","PSOE",394,1],["Sara María Galván Lobato","PSOE",392,1],["Marcial Barba González","PSOE",387,1],["José Ángel Alonso Pérez","PP",243,1],["María Arenales Serrano Argüello","PP",193,0],["Miguel Ángel Cortés Martín","PP",192,0],["Mónica Martín García","Cs",169,0],["Pedro María Fernández Barbadillo","Vox",157,0],["Jesús Agustín San José Sancho","Cs",120,0],["Pablo Pombo Díez","Cs",114,0],["María Otero Garay","Vox",107,0],["Alfonso González Rodríguez-Vilariño","Vox",101,0],["Soraya Brezo Sutil Álvarez","Unidas Podemos",36,0],["Lara Gago Blanco","Unidas Podemos",31,0],["Julio Martín Ruíz","Unidas Podemos",30,0],["José Ignacio Moratinos Delgado","UNIÓN REGIO",3,0],["Irene Patricia García Hernando","PACMA",2,0],["Jerónimo Fernández García","Recortes Cero",1,0],["Fernando García García","PCPE",1,0],["Jesús Alberto Fernández Gómez","PUM+J",1,0],["Joel Brangwin Masso","PACMA",0,0],["Francisco Javier Sanz Méndez","FE de las JONS",0,0],["María Cristina Lorenzo Pau","FE de las JONS",0,0]]},
    {"t":"municipales","f":"2019-05-26","censo":1150,"vot":978,"bl":23,"nu":28,"fu":"interior","r":[["PSOE","Partido Socialista Obrero Español",612,6],["PP","Partido Popular",315,3]],"conc":9,"electos":{"PSOE":["Carlos Mangas Nieto","Sandra Bilbao Vadillo","Amalio Ramos Matilla","María Ángeles Frutos Santana","Cristina Sandonis Hernández","Ángel del Castillo Aguado"],"PP":["Darío Rodríguez Barajas","Raquel Lourdes Alonso Hernández","María de los Ángeles Aguado Lucas"]}},
    {"t":"autonomicas","f":"2019-05-26","censo":1138,"vot":966,"bl":11,"nu":8,"fu":"publico","r":[["PSOE","Partido Socialista Obrero Español",471],["PP","Partido Popular",306],["Cs","Ciudadanos",82],["Vox","Vox",58],["IU","IU-Anticapitalistas-PCAS/TC-Alternativa",17],["Podemos","Podemos-Equo",8],["Contigo","Contigo",2],["UR","Unión Regionalista",1],["FE de las JONS","Falange Española de las JONS",1],["PCPE","Partido Comunista de los Pueblos de España",1]]},
    {"t":"europeas","f":"2019-05-26","censo":1148,"vot":958,"bl":13,"nu":12,"fu":"interior","r":[["PSOE","Partido Socialista Obrero Español",457],["PP","Partido Popular",275],["Cs","Ciudadanos-Partido de la Ciudadanía",81],["Vox","Vox",81],["Unidas Podemos","Unidas Podemos Cambiar Europa",30],["PACMA","Partido Animalista contra el Maltrato Animal",2],["I.Fem","Iniciativa Feminista",1],["AHORA REPÚBLICAS","Ahora Repúblicas",1],["FAC","Foro de Ciudadanos",1],["CPE","Compromís Per Europa /Compromiso por Europa",1],["MCR","Movimiento Corriente Roja",1],["VOLT","Volt Europa",1],["PCPE-PCPC-PCPA","Pcpe-Partido Comunista de los Pueblos de España",1]]},
    {"t":"congreso","f":"2019-11-10","censo":1135,"vot":878,"bl":5,"nu":6,"fu":"interior","r":[["PSOE","Partido Socialista Obrero Español",369],["PP","Partido Popular",220],["Vox","Vox",198],["Cs","Ciudadanos-Partido de la Ciudadanía",47],["Unidas Podemos","Unidas Podemos",31],["PCPE","Partido Comunista de los Pueblos de España",2]]},
    {"t":"senado","f":"2019-11-10","censo":1135,"vot":869,"bl":13,"nu":17,"fu":"interior","r":[["PSOE","Partido Socialista Obrero Español",1105],["PP","Partido Popular",834],["Cs","Ciudadanos-Partido de la Ciudadanía",164],["Vox","Vox",140],["Unidas Podemos","Unidas Podemos",78],["UNIÓN REGIO","Unión Regionalista de Castilla y León",2],["RECORTES CERO-GV-PCAS-TC","Recortes Cero-Grupo Verde-Partido Castellano-Tierra Comunera",1],["PUM+J","Por Un Mundo Más Justo",1]],"cand":[["Manuel Escarda Escarda","PSOE",374,1],["Sara María Galván Lobato","PSOE",367,1],["Marcial Barba González","PSOE",364,0],["María de las Mercedes Cantalapiedra Álvarez","PP",292,1],["Luis Alberto Plaza Martín","PP",288,1],["Mª Arenales Serrano Argüello","PP",254,0],["Pedro María Fernández Barbadillo","Vox",140,0],["Mónica Martín García","Cs",62,0],["José María Sarmentero Busnadiego","Cs",53,0],["María Eugenia Hernández Peribañez","Cs",49,0],["Soraya Brezo Sutil Álvarez","Unidas Podemos",28,0],["Julio Martín Ruíz","Unidas Podemos",26,0],["Lara Gago Blanco","Unidas Podemos",24,0],["José Ramón Luna de María","RECORTES CERO-GV-PCAS-TC",1,0],["José Ignacio Moratinos Delgado","UNIÓN REGIO",1,0],["Virginia Román Puras","UNIÓN REGIO",1,0],["Ángela María Sánchez Nagy","PUM+J",1,0],["Cristina Muñoz García","PACMA",0,0],["David Aguado Robledo","PACMA",0,0],["Fernando García García","PCPE",0,0],["Francisco Javier Sanz Méndez","FE de las JONS",0,0],["María Cristina Lorenzo Pau","FE de las JONS",0,0]]},
    {"t":"autonomicas","f":"2022-02-13","censo":1124,"vot":798,"bl":8,"nu":8,"fu":"publico","r":[["PSOE","Partido Socialista Obrero Español",336],["PP","Partido Popular",230],["Vox","Vox",168],["Podemos-IU","Podemos-IU-Alianza Verde",22],["Cs","Ciudadanos",18],["España Vaciada","España Vaciada",6],["PACMA","PACMA",1],["PUM+J","Por un Mundo más Justo",1]]},
    {"t":"municipales","f":"2023-05-28","censo":1113,"vot":908,"bl":19,"nu":43,"fu":"uh","r":[["PSOE","Partido Socialista Obrero Español",632,7],["PP","Partido Popular",214,2]],"conc":9},
    {"t":"congreso","f":"2023-07-23","censo":1099,"vot":897,"bl":5,"nu":11,"fu":"uh","r":[["PSOE","Partido Socialista Obrero Español",362],["PP","Partido Popular",325],["Vox","Vox",156],["Sumar","Sumar",31],["España Vaciada","España Vaciada",4],["Ud.Ca","Unidad Castellana",2],["FO","Frente Obrero",1]]},
    {"t":"senado","f":"2023-07-23","censo":1099,"vot":891,"bl":10,"nu":23,"fu":"uh","r":[["PSOE","Partido Socialista Obrero Español",1103],["PP","Partido Popular",1013],["Vox","Vox",329],["Sumar","Sumar",64],["España Vaciada","España Vaciada",15],["Escaños en Blanco","Escaños en Blanco",9],["Ud.Ca","Unidad Castellana",8],["FE de las JONS","Falange Española de las JONS",4],["PCTE","Partido Comunista de los Trabajadores de España",1]]},
    {"t":"europeas","f":"2024-06-09","censo":1115,"vot":690,"bl":2,"nu":6,"fu":"publico","r":[["PSOE","Partido Socialista Obrero Español",298],["PP","Partido Popular",262],["Vox","Vox",89],["SALF","Se Acabó la Fiesta",13],["Sumar","Sumar",9],["PREPAL","Partido Regionalista del País Leonés",2],["Cs","Ciudadanos",2],["Podemos","Podemos",1],["Ahora Repúblicas","Ahora Repúblicas",1],["PFAC","PFAC",1],["Escaños en Blanco","Escaños en Blanco",1],["PCTE","Partido Comunista de los Trabajadores de España",1],["PCPE","Partido Comunista de los Pueblos de España",1],["FO","Frente Obrero",1]]},
    {"t":"autonomicas","f":"2026-03-15","censo":1070,"vot":761,"bl":6,"nu":20,"fu":"publico","r":[["PSOE","Partido Socialista Obrero Español",303],["PP","Partido Popular",240],["Vox","Vox",171],["IU-MS-VQ","IU-Movimiento Sumar-Verdes Equo",7],["SALF","Se Acabó la Fiesta",4],["PANCAL-URCI","Partido Nacionalista de Castilla y León-Unión Reformista Ciudadana",3],["PCTE","Partido Comunista de los Trabajadores de España",3],["Cs","Ciudadanos",1],["Escaños en Blanco","Escaños en Blanco",1],["NuevECyL","NuevECyL",1],["MEV","MEV",1]]},
    {"t":"congreso","f":"2026-11-29","censo":1052,"vot":887,"bl":8,"nu":11,"fu":"uh","r":[["PSOE","Partido Socialista Obrero Español",351],["PP","Partido Popular",321],["Vox","Vox",182],["SALF","Se Acabó la Fiesta",5],["FA","Frente Amplio",3],["PANCAL-URCI","Partido Nacionalista de Castilla y León-Unión Reformista Ciudadana",2],["FO","Frente Obrero",1],["Escaños en Blanco","Escaños en Blanco",1],["PCTE","Partido Comunista de los Trabajadores de España",1],["Podemos","Podemos",1]],"prov":1},
    {"t":"senado","f":"2026-11-29","censo":1052,"vot":886,"bl":12,"nu":11,"fu":"uh","r":[["PSOE-IU-MS","Senado de Progreso (PSOE-IU-MS)",1053],["PP","Partido Popular",991],["Vox","Vox",496],["Escaños en Blanco","Escaños en Blanco",6],["FE de las JONS","Falange Española de las JONS",4],["Podemos","Podemos",3],["PANCAL-URCI","Partido Nacionalista de Castilla y León-Unión Reformista Ciudadana",2],["PCTE","Partido Comunista de los Trabajadores de España",2]],"prov":1}
  ];
  var FAMILIA = {"PSOE": "psoe", "PSOE-IU-MS": "psoe", "PP": "pp", "AP": "pp", "AP-PDP": "pp", "AP-PDP-UL": "pp", "AP-PDP-PL": "pp", "CD": "pp", "UCD": "centro", "CDS": "centro", "Vox": "vox", "Cs": "cs", "PCE": "izq", "IU": "izq", "MUC": "izq", "Podemos": "izq", "Unidas Podemos": "izq", "Unidos Podemos": "izq", "Sumar": "izq", "UPeC-IU-IZC": "izq", "Podemos-IU": "izq", "IU-MS-VQ": "izq", "IU-Equo": "izq", "UC-CDS": "centro", "FORO Y CDS": "centro", "PODEMOS-IU": "izq"};
  // Alcaldes desde 1979 según la lista de Antonio Lucas Varela (año en que empezó cada uno); 2023, registro de entidades locales
  var ALCALDES = { 1979: "Adelio Castaño Casquero", 1983: "Emilio Frutos Monsalvo", 1987: "Armando Caballero Morante",
    1991: "Emilio Frutos Monsalvo", 1995: "Javier Pérez Barba", 1999: "Cristina Aguado Lucas", 2007: "Carlos Mangas Nieto" };
  var ALCALDES_HASTA = 2023; // 2023: toma de posesión del 17-6-2023 (registro de entidades locales, vía ayuntamiento.es)

  var TIPOS = {
    congreso: { n: "Generales (Congreso)", c: "Generales", l: "Elecciones generales al Congreso" },
    senado: { n: "Generales (Senado)", c: "Senado", l: "Elecciones generales al Senado" },
    municipales: { n: "Municipales", c: "Municipales", l: "Elecciones municipales" },
    autonomicas: { n: "Autonómicas", c: "Autonómicas", l: "Elecciones a las Cortes de Castilla y León" },
    europeas: { n: "Europeas", c: "Europeas", l: "Elecciones al Parlamento Europeo" },
    referendum: { n: "Referéndum", c: "Referendos", l: "Referéndum" }
  };
  var REFERENDOS = { "1986-03-12": "Referéndum sobre la permanencia en la OTAN", "2005-02-20": "Referéndum sobre la Constitución europea" };
  var FAMILIAS = [
    { k: "psoe", n: "PSOE", c: "PSOE" },
    { k: "pp", n: "AP y PP", c: "AP-PP" },
    { k: "centro", n: "UCD y CDS", c: "UCD-CDS" },
    { k: "izq", n: "PCE, IU, Podemos y Sumar", c: "IU-Pod." },
    { k: "cs", n: "Ciudadanos", c: "Cs" },
    { k: "vox", n: "Vox", c: "Vox" },
    { k: "otras", n: "Otras candidaturas", c: "Otras" }
  ];
  function familia(s) { return FAMILIA[s] || "otras"; }

  var INTERIOR = "https://infoelectoral.interior.gob.es/es/elecciones-celebradas/area-de-descargas/";
  function fuente(e) {
    var a = e.f.slice(0, 4);
    if (e.fu === "interior") return { t: "Ministerio del Interior, resultados por municipio (Infoelectoral)", u: INTERIOR };
    if (e.fu === "publico") {
      var tp = e.t === "congreso" ? "generales" : e.t;
      return { t: "Público, resultados de Alaejos", u: "https://www.publico.es/resultados-elecciones/" + tp + "/" + a + "/castilla-y-leon/valladolid/alaejos" };
    }
    if (e.t === "municipales") return { t: "Majorca Daily Bulletin, resultados de Alaejos (datos del Ministerio del Interior)", u: "https://www.majorcadailybulletin.com/elecciones/28m/municipales-2023/alaejos.html" };
    var cam = e.f === "2023-07-23" ? "23j/" : "2026/29n/";
    return { t: "Última Hora, resultados de Alaejos (datos del Ministerio del Interior)", u: "https://www.ultimahora.es/elecciones/" + cam + (e.t === "senado" ? "senado" : "congreso") + "/alaejos.html" };
  }

  // ================================================================ PREPARACIÓN
  ELECCIONES.forEach(function (e, i) {
    e.i = i;
    var d = new Date(e.f + "T12:00:00");
    e.a = +e.f.slice(0, 4);
    e.x = e.a + (d - new Date(e.a + "-01-01T12:00:00")) / 864e5 / 365.25;
    e.validos = e.vot - e.nu;
    e.part = e.vot / e.censo * 100;
    e.fam = {};
    e.r.forEach(function (r) { var k = familia(r[0]); e.fam[k] = (e.fam[k] || 0) + r[2]; });
  });
  var ORDEN = ELECCIONES.slice().sort(function (p, q) { return p.f < q.f ? 1 : p.f > q.f ? -1 : p.i - q.i; }); // de la más reciente a la más antigua
  function deTipo(t) { return ELECCIONES.filter(function (e) { return e.t === t; }); }
  function anterior(e) { var l = deTipo(e.t), k = l.indexOf(e); return k > 0 ? l[k - 1] : null; }
  function pct(e, v) { return e.validos ? v / e.validos * 100 : 0; }

  // ================================================================ FORMATO
  var nf0 = new Intl.NumberFormat("es-ES", { maximumFractionDigits: 0 });
  var nf1 = new Intl.NumberFormat("es-ES", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  var fFecha = new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "long", year: "numeric" });
  var fCorta = new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "short", year: "numeric" });
  function f0(v) { var s = nf0.format(Math.round(Math.abs(v))); if (Math.abs(v) >= 1000 && s.indexOf(".") < 0) s = s.slice(0, -3) + "." + s.slice(-3); return (v < -0.5 ? "−" : "") + s; }
  function f1(v) { return nf1.format(v).replace("-", "−"); }
  function signo1(v) { return (v > 0.05 ? "+" : v < -0.05 ? "−" : "±") + nf1.format(Math.abs(v)); }
  function fecha(e) { return fFecha.format(new Date(e.f + "T12:00:00")); }
  function corta(e) { return fCorta.format(new Date(e.f + "T12:00:00")).replace(".", ""); }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function $(id) { return document.getElementById(id); }
  function titulo(e) { return e.t === "referendum" ? REFERENDOS[e.f] || "Referéndum" : TIPOS[e.t].l; }

  // ================================================================ SVG
  var graficos = [];
  function S_(tag, at, padre) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) if (at[k] != null) e.setAttribute(k, at[k]);
    if (padre) padre.appendChild(e);
    return e;
  }
  function registrar(el, dibujar) {
    for (var i = 0; i < graficos.length; i++) if (graficos[i].el === el) graficos.splice(i, 1);
    var g = { el: el, dibujar: dibujar, ancho: 0 };
    graficos.push(g); pintar(g);
  }
  function pintar(g) { var w = g.el.clientWidth; if (!w) return; g.ancho = w; g.dibujar(Math.floor(w)); }
  var espera;
  window.addEventListener("resize", function () {
    clearTimeout(espera);
    espera = setTimeout(function () { graficos.forEach(function (g) { if (g.el.clientWidth !== g.ancho) pintar(g); }); }, 150);
  });
  function bonita(min, max, n) {
    if (min === max) { min -= 1; max += 1; }
    var paso = Math.pow(10, Math.floor(Math.log10((max - min) / n))), err = (max - min) / n / paso;
    paso *= err >= 7.5 ? 10 : err >= 3.5 ? 5 : err >= 1.5 ? 2 : 1;
    var a = Math.floor(min / paso) * paso, b = Math.ceil(max / paso) * paso, t = [];
    for (var v = a; v <= b + paso / 2; v += paso) t.push(Math.round(v * 1e6) / 1e6);
    return { min: a, max: b, ticks: t };
  }
  function lienzo(el, w, o) {
    el.innerHTML = "";
    var m = { t: o.arriba || 12, r: o.der || 12, b: 24, l: o.izq || 44 }, h = o.alto;
    var iw = w - m.l - m.r, ih = h - m.t - m.b;
    var svg = S_("svg", { width: w, height: h, viewBox: "0 0 " + w + " " + h, role: "img", "aria-label": o.aria });
    var x0 = o.x[0], x1 = o.x[1], y0 = o.y.min, y1 = o.y.max;
    var L = {
      svg: svg, m: m, w: w, h: h, iw: iw, ih: ih,
      sx: function (v) { return m.l + (v - x0) / (x1 - x0) * iw; },
      sy: function (v) { return m.t + (1 - (v - y0) / (y1 - y0)) * ih; },
      ix: function (px) { return x0 + (px - m.l) / iw * (x1 - x0); }
    };
    var ejes = S_("g", {}, svg);
    o.y.ticks.forEach(function (v) {
      var y = L.sy(v);
      S_("line", { x1: m.l, x2: w - m.r, y1: y, y2: y, "class": v === o.y.min ? "po-base" : "po-rejilla" }, ejes);
      S_("text", { x: m.l - 6, y: y + 4, "text-anchor": "end", "class": "po-eje" }, ejes).textContent = (o.fmtY || f0)(v);
    });
    var span = x1 - x0, objetivo = Math.max(3, Math.floor(iw / 60)), pasos = [1, 2, 5, 10, 20], paso = 20;
    for (var i = 0; i < pasos.length; i++) if (span / pasos[i] <= objetivo) { paso = pasos[i]; break; }
    for (var a = Math.ceil(x0 / paso) * paso; a <= x1; a += paso)
      S_("text", { x: L.sx(a), y: h - 6, "text-anchor": "middle", "class": "po-eje" }, ejes).textContent = String(a);
    L.capa = S_("g", {}, svg);
    el.appendChild(svg);
    return L;
  }
  // Cruz y ficha al pasar el dedo o el ratón. xs: posiciones ordenadas; tip(i) → html o null
  function interaccion(L, el, xs, tip) {
    var cruz = S_("line", { y1: L.m.t, y2: L.h - L.m.b, "class": "po-cruz", visibility: "hidden" }, L.svg);
    var zona = S_("rect", { x: L.m.l, y: 0, width: L.iw, height: L.h, fill: "transparent" }, L.svg);
    var caja = document.createElement("div");
    caja.className = "po-tip"; caja.hidden = true; el.appendChild(caja);
    function ocultar() { cruz.setAttribute("visibility", "hidden"); caja.hidden = true; }
    function mover(ev) {
      if (!xs.length) return;
      var r = L.svg.getBoundingClientRect(), v = L.ix(ev.clientX - r.left);
      var lo = 0, hi = xs.length - 1;
      while (hi - lo > 1) { var mid = (lo + hi) >> 1; if (xs[mid] < v) lo = mid; else hi = mid; }
      var i = Math.abs(xs[lo] - v) <= Math.abs(xs[hi] - v) ? lo : hi, html = tip(i);
      if (html == null) { ocultar(); return; }
      var x = L.sx(xs[i]);
      cruz.setAttribute("x1", x); cruz.setAttribute("x2", x); cruz.setAttribute("visibility", "visible");
      caja.innerHTML = html; caja.hidden = false;
      var cw = caja.offsetWidth, izq = x + 14;
      if (izq + cw > L.w) izq = x - cw - 14;
      caja.style.left = Math.max(0, izq) + "px";
    }
    zona.addEventListener("pointermove", mover);
    zona.addEventListener("pointerdown", mover);
    zona.addEventListener("pointerleave", ocultar);
  }
  function leyenda(el, items) {
    var prev = el.previousElementSibling;
    if (prev && prev.classList.contains("po-leyenda")) prev.remove();
    var ul = document.createElement("ul");
    ul.className = "po-leyenda";
    ul.innerHTML = items.map(function (it) { return '<li><i class="po-m ' + it[0] + '"></i>' + esc(it[1]) + "</li>"; }).join("");
    el.parentNode.insertBefore(ul, el);
  }
  function fila(et, val, marca) { return '<span class="po-tf">' + (marca ? '<i class="po-m ' + marca + '"></i>' : "") + esc(et) + ": <b>" + esc(val) + "</b></span>"; }
  function marca(L, t, x, y, r) {
    if (t === "municipales") return S_("rect", { x: x - r, y: y - r, width: 2 * r, height: 2 * r, "class": "el-p el-p-" + t }, L.capa);
    if (t === "referendum") return S_("path", { d: "M" + x + " " + (y - r - 1) + "l" + (r + 1) + " " + (r + 1) + "l-" + (r + 1) + " " + (r + 1) + "l-" + (r + 1) + "-" + (r + 1) + "z", "class": "el-p el-p-" + t }, L.capa);
    return S_("circle", { cx: x, cy: y, r: r, "class": "el-p el-p-" + t }, L.capa);
  }

  // ================================================================ FICHAS
  function fichas() {
    var ult = ORDEN[0], prim = ELECCIONES[0];
    var sinSen = ELECCIONES.filter(function (e) { return e.t !== "senado"; });
    var max = sinSen.reduce(function (a, b) { return b.part > a.part ? b : a; });
    var min = sinSen.reduce(function (a, b) { return b.part < a.part ? b : a; });
    var gen = deTipo("congreso"), gana = {};
    gen.forEach(function (e) { var s = e.r[0][0]; gana[s] = (gana[s] || 0) + 1; });
    var top = Object.keys(gana).sort(function (p, q) { return gana[q] - gana[p]; })[0];
    var F = [
      ["Votaciones", f0(ELECCIONES.length), "con datos de Alaejos, desde el " + fecha(prim)],
      ["La última", f1(ult.part) + " %", "de participación en las " + TIPOS[ult.t].c.toLowerCase() + " del " + fecha(ult)],
      ["Participación más alta", f1(max.part) + " %", TIPOS[max.t].c + " de " + max.a],
      ["Participación más baja", f1(min.part) + " %", TIPOS[min.t].c + " de " + min.a],
      ["Electores", f0(ult.censo), "en el censo de " + ult.a + "; " + f0(deTipo("congreso")[1].censo) + " en 1979"],
      ["Más votada en las generales", top, gana[top] + " de " + gen.length + " veces"]
    ];
    $("el-fichas").innerHTML = F.map(function (f) {
      return '<div class="po-ficha"><span class="po-fe">' + esc(f[0]) + '</span><span class="po-fv">' + esc(f[1]) + '</span><span class="po-fd">' + esc(f[2]) + "</span></div>";
    }).join("");
  }

  // ================================================================ PARTICIPACIÓN Y CENSO
  var SERIES = ["congreso", "municipales", "autonomicas", "europeas", "referendum"];
  var verSerie = { congreso: true, municipales: true, autonomicas: true, europeas: true, referendum: true };
  function controlesSeries() {
    var c = $("el-part-series");
    c.innerHTML = SERIES.map(function (t) {
      return '<label><input type="checkbox" data-serie="' + t + '" checked> <i class="po-m el-m-' + t + '"></i>' + esc(TIPOS[t].c) + "</label>";
    }).join("");
    c.addEventListener("change", function (ev) {
      var t = ev.target.getAttribute("data-serie"); if (!t) return;
      verSerie[t] = ev.target.checked; graficoTipos("g-participacion", "part"); graficoTipos("g-censo", "censo");
    });
  }
  function graficoTipos(id, campo) {
    var el = $(id);
    registrar(el, function (w) {
      var es = ELECCIONES.filter(function (e) { return e.t !== "senado" && verSerie[e.t]; });
      var vals = es.map(function (e) { return e[campo]; });
      var y = campo === "part" ? bonita(40, 100, 6) : bonita(Math.min.apply(null, vals.concat([1000])) - 50, Math.max.apply(null, vals.concat([1700])), 5);
      var L = lienzo(el, w, { alto: w < 520 ? 260 : 320, x: [1976, 2027.5], y: y, izq: campo === "part" ? 40 : 48,
        fmtY: campo === "part" ? function (v) { return v + " %"; } : f0,
        aria: campo === "part" ? "Participación en cada votación en Alaejos, 1977-2026" : "Electores del censo en cada votación, 1977-2026" });
      SERIES.forEach(function (t) {
        if (!verSerie[t]) return;
        var p = es.filter(function (e) { return e.t === t; });
        if (t !== "referendum" && p.length > 1)
          S_("path", { d: p.map(function (e, k) { return (k ? "L" : "M") + L.sx(e.x).toFixed(1) + " " + L.sy(e[campo]).toFixed(1); }).join(""), "class": "po-linea el-l-" + t, fill: "none" }, L.capa);
      });
      var r = w < 520 ? 3.5 : 4.5;
      es.forEach(function (e) { marca(L, e.t, L.sx(e.x), L.sy(e[campo]), r); });
      var xs = [], grupos = [];
      es.forEach(function (e) { var k = xs.indexOf(e.x); if (k < 0) { xs.push(e.x); grupos.push([e]); } else grupos[k].push(e); });
      interaccion(L, el, xs, function (i) {
        var g = grupos[i];
        return "<strong>" + esc(fecha(g[0])) + "</strong>" + g.map(function (e) {
          return fila(TIPOS[e.t].c, campo === "part" ? f1(e.part) + " % (" + f0(e.vot) + " de " + f0(e.censo) + ")" : f0(e.censo) + " electores", "el-m-" + e.t);
        }).join("");
      });
    });
  }

  // ================================================================ EVOLUCIÓN DEL VOTO
  var tipoEvol = "congreso";
  function graficoEvolucion() {
    var el = $("g-evolucion");
    var es = deTipo(tipoEvol);
    var fams = FAMILIAS.filter(function (f) { return es.some(function (e) { return e.fam[f.k]; }); });
    leyenda(el, fams.map(function (f) { return ["el-b-" + f.k, f.n]; }));
    registrar(el, function (w) {
      var maxV = 0;
      es.forEach(function (e) { fams.forEach(function (f) { var v = pct(e, e.fam[f.k] || 0); if (v > maxV) maxV = v; }); });
      var x0 = es[0].x, x1 = es[es.length - 1].x, pad = Math.max(1, (x1 - x0) * 0.03);
      var L = lienzo(el, w, { alto: w < 520 ? 300 : 380, x: [x0 - pad, x1 + pad], y: bonita(0, Math.max(60, maxV), 6), izq: 40, der: 66,
        fmtY: function (v) { return v + " %"; }, aria: "Porcentaje de voto de cada partido en las " + TIPOS[tipoEvol].c.toLowerCase() + " en Alaejos" });
      var r = w < 520 ? 3.5 : 4;
      var etiquetas = [];
      fams.forEach(function (f) {
        var tramo = [];
        function cerrar() { if (tramo.length > 1) S_("path", { d: tramo.join(""), "class": "po-linea el-s-" + f.k, fill: "none" }, L.capa); tramo = []; }
        es.forEach(function (e) {
          var v = e.fam[f.k];
          if (!v) { cerrar(); return; }
          tramo.push((tramo.length ? "L" : "M") + L.sx(e.x).toFixed(1) + " " + L.sy(pct(e, v)).toFixed(1));
        });
        cerrar();
        es.forEach(function (e) { var v = e.fam[f.k]; if (v) S_("circle", { cx: L.sx(e.x), cy: L.sy(pct(e, v)), r: r, "class": "el-pt el-f-" + f.k }, L.capa); });
        var ult = es[es.length - 1];
        if (ult.fam[f.k]) etiquetas.push({ y: L.sy(pct(ult, ult.fam[f.k])), t: f.c });
      });
      etiquetas.sort(function (a, b) { return a.y - b.y; });
      for (var k = 1; k < etiquetas.length; k++) if (etiquetas[k].y - etiquetas[k - 1].y < 13) etiquetas[k].y = etiquetas[k - 1].y + 13;
      etiquetas.forEach(function (t) { S_("text", { x: L.w - L.m.r + 8, y: t.y + 4, "class": "po-etq" }, L.capa).textContent = t.t; });
      interaccion(L, el, es.map(function (e) { return e.x; }), function (i) {
        var e = es[i];
        var filas = fams.filter(function (f) { return e.fam[f.k]; }).sort(function (p, q) { return e.fam[q.k] - e.fam[p.k]; });
        return "<strong>" + esc(fecha(e)) + "</strong>" + filas.map(function (f) {
          var nombre = f.k === "otras" ? "Otras" : e.r.filter(function (r) { return familia(r[0]) === f.k; }).map(function (r) { return r[0]; }).join(", ");
          return fila(nombre, f1(pct(e, e.fam[f.k])) + " % (" + f0(e.fam[f.k]) + ")", "el-b-" + f.k);
        }).join("") + (e.prov ? '<span class="po-tn">Escrutinio provisional</span>' : "");
      });
    });
  }
  function botonesTipo() {
    var g = $("el-tipo");
    g.addEventListener("click", function (ev) {
      var b = ev.target.closest("button"); if (!b) return;
      tipoEvol = b.getAttribute("data-tipo");
      g.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      graficoEvolucion();
    });
  }

  // ================================================================ CONCEJALES
  function alcalde(a) {
    if (a > ALCALDES_HASTA) return null;
    var n = null;
    Object.keys(ALCALDES).forEach(function (k) { if (+k <= a) n = ALCALDES[k]; });
    return n ? { n: n, nuevo: !!ALCALDES[a] } : null;
  }
  function concejales() {
    var es = deTipo("municipales").slice().reverse();
    var fams = FAMILIAS.filter(function (f) { return es.some(function (e) { return e.r.some(function (r) { return r[3] && familia(r[0]) === f.k; }); }); });
    var html = '<ul class="po-leyenda">' + fams.map(function (f) { return '<li><i class="po-m el-b-' + f.k + '"></i>' + esc(f.k === "otras" ? "Grupo Independiente de Alaejos" : f.n) + "</li>"; }).join("") + "</ul>";
    html += '<ol class="el-conc">' + es.map(function (e) {
      var cuadros = "", partes = [];
      e.r.forEach(function (r) {
        if (!r[3]) return;
        partes.push(esc(r[0]) + " " + r[3]);
        for (var k = 0; k < r[3]; k++) cuadros += '<i class="el-sq el-b-' + familia(r[0]) + '" title="' + esc(r[0]) + '"></i>';
      });
      var al = alcalde(e.a);
      return '<li><span class="el-ca">' + e.a + '</span><span class="el-cs" role="img" aria-label="' + esc(partes.join(", ")) + '">' + cuadros + "</span>" +
        '<span class="el-cd">' + partes.join(" · ") + (al ? ' <span class="el-al">Alcalde' + (/a$/.test(al.n.split(" ")[0]) ? "sa" : "") + ": " + esc(al.n) + (al.nuevo ? "" : " (sigue)") + "</span>" : "") + "</span></li>";
    }).join("") + "</ol>";
    $("g-concejales").innerHTML = html;
  }

  // ================================================================ DETALLE
  function opciones() {
    var s = $("el-sel");
    s.innerHTML = ORDEN.map(function (e) {
      return '<option value="' + e.i + '">' + esc(corta(e) + " · " + (e.t === "referendum" ? REFERENDOS[e.f] : TIPOS[e.t].n)) + "</option>";
    }).join("");
    s.addEventListener("change", function () { detalle(ELECCIONES[+s.value]); });
    function mover(d) { var k = ORDEN.indexOf(ELECCIONES[+s.value]) + d; if (k >= 0 && k < ORDEN.length) { s.value = ORDEN[k].i; detalle(ORDEN[k]); } }
    $("el-ant").addEventListener("click", function () { mover(1); });
    $("el-sig").addEventListener("click", function () { mover(-1); });
  }
  function comparar(e, prev, r) {
    if (!prev || e.t === "senado" || e.t === "referendum") return null;
    var mismo = prev.r.filter(function (p) { return p[0] === r[0]; })[0];
    if (mismo) return pct(e, r[2]) - pct(prev, mismo[2]);
    var f = familia(r[0]);
    if (f !== "psoe" && f !== "pp" && f !== "centro") return undefined; // herederos claros; en la izquierda las siglas cambian demasiado
    var aqui = e.r.filter(function (x) { return familia(x[0]) === f; }), alli = prev.r.filter(function (x) { return familia(x[0]) === f; });
    if (aqui.length === 1 && alli.length === 1) return pct(e, r[2]) - pct(prev, alli[0][2]);
    return undefined;
  }
  function detalle(e) {
    var prev = anterior(e), fu = fuente(e), sen = e.t === "senado", mun = e.t === "municipales";
    var h = '<h3 class="el-dt">' + esc(titulo(e)) + ", " + esc(fecha(e)) + (e.prov ? ' <span class="el-prov">escrutinio provisional</span>' : "") + "</h3>";
    var F = [
      ["Censo", f0(e.censo), "electores"],
      ["Votantes", f0(e.vot), f1(e.part) + " % de participación" + (prev ? " (" + signo1(e.part - prev.part) + " puntos)" : "")],
      ["Abstención", f0(e.censo - e.vot), f1(100 - e.part) + " %"],
      ["En blanco", f0(e.bl), sen ? "papeletas" : f1(pct(e, e.bl)) + " % de los válidos"],
      ["Nulos", f0(e.nu), f1(e.nu / e.vot * 100) + " % de los votantes"]
    ];
    if (mun) F.push(["Concejales", e.conc, alcalde(e.a) ? "Alcalde" + (/a$/.test(alcalde(e.a).n.split(" ")[0]) ? "sa" : "") + ": " + alcalde(e.a).n : "Alcalde: en estudio"]);
    h += '<div class="po-fichas el-fichas">' + F.map(function (f) {
      return '<div class="po-ficha"><span class="po-fe">' + esc(f[0]) + '</span><span class="po-fv">' + esc(f[1]) + '</span><span class="po-fd">' + esc(f[2]) + "</span></div>";
    }).join("") + "</div>";
    // barras
    var maxV = e.r.length ? e.r[0][2] : 1;
    h += '<ul class="el-barras">' + e.r.slice(0, sen ? 6 : 8).map(function (r) {
      var v = sen ? r[2] / maxV * 100 : pct(e, r[2]);
      return '<li><span class="el-bn" title="' + esc(r[1]) + '">' + esc(r[0]) + '</span><span class="el-bb"><i class="el-b-' + (e.t === "referendum" ? (r[0] === "Sí" ? "si" : "no") : familia(r[0])) + '" style="width:' + Math.max(0.6, sen ? v : v).toFixed(2) + '%"></i></span><span class="el-bv">' +
        (sen ? f0(r[2]) : f1(pct(e, r[2])) + " %") + (mun && r[3] ? " · " + r[3] + " conc." : "") + "</span></li>";
    }).join("") + "</ul>";
    // tabla
    var dif = !!prev && !sen && e.t !== "referendum";
    h += '<div class="tabla-env"><table class="tabla el-tabla"><caption>' + (sen ? "Votos de cada candidatura (suma de los de sus candidatos)" : "Votos de cada candidatura") + (dif ? "; diferencia en puntos con las " + TIPOS[e.t].c.toLowerCase() + " de " + prev.a : "") + "</caption><thead><tr><th>Candidatura</th><th class=\"num\">Votos</th>" +
      (sen ? "" : "<th class=\"num\">%</th>") + (mun ? "<th class=\"num\">Concejales</th>" : "") + (dif ? "<th class=\"num\">Dif.</th>" : "") + "</tr></thead><tbody>" +
      e.r.map(function (r) {
        var d = dif ? comparar(e, prev, r) : null;
        return "<tr><td>" + esc(r[0]) + (r[1] && r[1] !== r[0] ? ' <span class="el-den">' + esc(r[1]) + "</span>" : "") + '</td><td class="num">' + f0(r[2]) + "</td>" +
          (sen ? "" : '<td class="num">' + f1(pct(e, r[2])) + "</td>") + (mun ? '<td class="num">' + (r[3] || 0) + "</td>" : "") +
          (dif ? '<td class="num">' + (d == null ? "nueva" : signo1(d)) + "</td>" : "") + "</tr>";
      }).join("") +
      '<tr class="el-tot"><td>En blanco</td><td class="num">' + f0(e.bl) + "</td>" + (sen ? "" : '<td class="num">' + f1(pct(e, e.bl)) + "</td>") + (mun ? "<td></td>" : "") + (dif ? "<td></td>" : "") + "</tr>" +
      "</tbody></table></div>";
    if (dif) h += '<p class="po-nota">«Nueva»: no se presentó en ' + prev.a + " con las mismas siglas, o no se puede comparar con una sola candidatura de entonces.</p>";
    if (e.electos) {
      h += '<h4 class="po-tit">Concejales elegidos</h4><ul class="el-electos">' + e.r.filter(function (r) { return e.electos[r[0]]; }).map(function (r) {
        return '<li><i class="po-m el-b-' + familia(r[0]) + '"></i><strong>' + esc(r[0]) + ":</strong> " + e.electos[r[0]].map(esc).join(", ") + "</li>";
      }).join("") + "</ul>";
    }
    if (e.cand) {
      h += '<details class="po-tabla"><summary>Votos de cada candidato al Senado en Alaejos</summary><div class="tabla-env"><table class="tabla el-tabla"><thead><tr><th>Candidato</th><th>Candidatura</th><th class=\"num\">Votos</th><th>Elegido senador</th></tr></thead><tbody>' +
        e.cand.map(function (c) { return "<tr><td>" + esc(c[0]) + "</td><td>" + esc(c[1]) + '</td><td class="num">' + f0(c[2]) + "</td><td>" + (c[3] ? "Sí" : "") + "</td></tr>"; }).join("") +
        "</tbody></table></div><p class=\"po-nota\">Elegido por la provincia de Valladolid, no por Alaejos.</p></details>";
    }
    h += '<p class="po-nota">Fuente: <a href="' + esc(fu.u) + '">' + esc(fu.t) + "</a>." + (sen ? " Cada elector puede votar hasta a tres candidatos." : "") + "</p>";
    $("el-detalle").innerHTML = h;
  }

  // ================================================================ TABLA Y CSV
  function tabla() {
    var h = '<table class="tabla el-tabla"><thead><tr><th>Fecha</th><th>Votación</th><th class="num">Censo</th><th class="num">Votantes</th><th class="num">Particip.</th><th>Primera</th><th>Segunda</th></tr></thead><tbody>' +
      ORDEN.map(function (e) {
        var sen = e.t === "senado";
        function c(r) { return r ? esc(r[0]) + (sen ? "" : " (" + f1(pct(e, r[2])) + " %)") : ""; }
        return '<tr><td><a href="#cada-eleccion-una-a-una" data-el="' + e.i + '">' + esc(corta(e)) + "</a></td><td>" + esc(e.t === "referendum" ? "Referéndum" : TIPOS[e.t].n) + '</td><td class="num">' + f0(e.censo) +
          '</td><td class="num">' + f0(e.vot) + '</td><td class="num">' + f1(e.part) + " %</td><td>" + c(e.r[0]) + "</td><td>" + c(e.r[1]) + "</td></tr>";
      }).join("") + "</tbody></table>";
    var t = $("t-elecciones");
    t.innerHTML = h;
    t.addEventListener("click", function (ev) {
      var a = ev.target.closest("a[data-el]"); if (!a) return;
      $("el-sel").value = a.getAttribute("data-el"); detalle(ELECCIONES[+a.getAttribute("data-el")]);
    });
    $("el-csv").addEventListener("click", function () {
      var filas = [["fecha", "tipo", "censo", "votantes", "en_blanco", "nulos", "candidatura", "denominacion", "votos", "concejales", "provisional", "fuente"]];
      ELECCIONES.forEach(function (e) {
        e.r.forEach(function (r) {
          filas.push([e.f, e.t, e.censo, e.vot, e.bl, e.nu, r[0], r[1], r[2], e.t === "municipales" ? r[3] || 0 : "", e.prov ? "sí" : "", fuente(e).u]);
        });
      });
      var csv = "﻿" + filas.map(function (f) { return f.map(function (v) { v = String(v); return /[",\n;]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }).join(","); }).join("\r\n");
      var a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
      a.download = "elecciones-alaejos.csv";
      document.body.appendChild(a); a.click(); a.remove();
    });
  }

  // ================================================================ ARRANQUE
  $("el-n").textContent = ELECCIONES.length;
  fichas();
  controlesSeries();
  graficoTipos("g-participacion", "part");
  graficoTipos("g-censo", "censo");
  botonesTipo();
  graficoEvolucion();
  concejales();
  opciones();
  detalle(ORDEN[0]);
  tabla();
  raiz.classList.add("po-listo");
})();
