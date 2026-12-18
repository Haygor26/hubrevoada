// Inscrição pro core da Season Eclipse — config compartilhada por /inscricao e /inscritos.
// Respostas vão pro Google Form (planilha vinculada). Só aparece em /inscritos quem tiver
// a caixa "Aprovado" marcada na planilha.
var INSCRICAO = {
  // ID do Google Form: docs.google.com/forms/d/e/<FORM_ID>/viewform
  FORM_ID: '',
  // entry.<número> de cada pergunta do form (resposta curta)
  ENTRY: { nome: '', reino: '', classe: '', spec: '' },
  // ID da planilha de respostas: docs.google.com/spreadsheets/d/<SHEET_ID>/edit
  SHEET_ID: '',
  // gid da aba de respostas (número depois de #gid= na URL da planilha)
  SHEET_GID: '0',
  // colunas da aba (A = carimbo de data/hora): B nome, C reino, D classe, E spec, F aprovado
  COL: { nome: 1, reino: 2, classe: 3, spec: 4, aprovado: 5 }
};
INSCRICAO.ready = function () {
  var e = INSCRICAO.ENTRY;
  return !!(INSCRICAO.FORM_ID && e.nome && e.reino && e.classe && e.spec);
};
INSCRICAO.listReady = function () { return !!INSCRICAO.SHEET_ID; };

// classes e specs (Midnight) — role: t = tank, h = healer, d = dps
var CLASSES = [
  { key: 'dk',     nome: 'Death Knight', cor: '#C41E3A', specs: [['Blood','t'],['Frost','d'],['Unholy','d']] },
  { key: 'dh',     nome: 'Demon Hunter', cor: '#A330C9', specs: [['Havoc','d'],['Vengeance','t'],['Devourer','d']] },
  { key: 'druid',  nome: 'Druid',        cor: '#FF7C0A', specs: [['Balance','d'],['Feral','d'],['Guardian','t'],['Restoration','h']] },
  { key: 'evoker', nome: 'Evoker',       cor: '#33937F', specs: [['Devastation','d'],['Preservation','h'],['Augmentation','d']] },
  { key: 'hunter', nome: 'Hunter',       cor: '#AAD372', specs: [['Beast Mastery','d'],['Marksmanship','d'],['Survival','d']] },
  { key: 'mage',   nome: 'Mage',         cor: '#3FC7EB', specs: [['Arcane','d'],['Fire','d'],['Frost','d']] },
  { key: 'monk',   nome: 'Monk',         cor: '#00FF98', specs: [['Brewmaster','t'],['Mistweaver','h'],['Windwalker','d']] },
  { key: 'pala',   nome: 'Paladin',      cor: '#F48CBA', specs: [['Holy','h'],['Protection','t'],['Retribution','d']] },
  { key: 'priest', nome: 'Priest',       cor: '#E0E0E0', specs: [['Discipline','h'],['Holy','h'],['Shadow','d']] },
  { key: 'rogue',  nome: 'Rogue',        cor: '#FFF468', specs: [['Assassination','d'],['Outlaw','d'],['Subtlety','d']] },
  { key: 'shaman', nome: 'Shaman',       cor: '#0070DD', specs: [['Elemental','d'],['Enhancement','d'],['Restoration','h']] },
  { key: 'lock',   nome: 'Warlock',      cor: '#8788EE', specs: [['Affliction','d'],['Demonology','d'],['Destruction','d']] },
  { key: 'warr',   nome: 'Warrior',      cor: '#C69B6D', specs: [['Arms','d'],['Fury','d'],['Protection','t']] }
];
var REINOS = ['Azralon', 'Gallywix', 'Goldrinn', 'Nemesis', 'Tol Barad', 'Stormrage', 'Tichondrius', 'Area 52', 'Illidan', "Quel'Thalas", 'Ragnaros'];
function classePorNome(n) {
  n = String(n || '').trim().toLowerCase();
  for (var i = 0; i < CLASSES.length; i++) if (CLASSES[i].nome.toLowerCase() === n) return CLASSES[i];
  return null;
}
function roleDe(classe, spec) {
  var c = classePorNome(classe); if (!c) return 'd';
  for (var i = 0; i < c.specs.length; i++) if (c.specs[i][0].toLowerCase() === String(spec || '').trim().toLowerCase()) return c.specs[i][1];
  return 'd';
}
function reinoSlug(r) {
  return String(r || '').trim().toLowerCase().replace(/'/g, '').replace(/\s+/g, '-');
}
