// MGC Pricing v21
// Data Model ---------------------------------------------------------------
const STORAGE_KEY = 'mgc_pricing_v21';
const DEFAULT_PROJECT = {
  name: 'My Project',
  expenses: { daily: 2500, transport: 5000, otherLump: 25000, teams: 1 },
  supplies: { lQty: 0, lPrice:150, rollerQty:0, rollerPrice:1100, brushQty:0, brushPrice:600 },
  prices: {
    board:2700, gi:265, gscrew:1600, rivet:1750, hilty:3.65, plug:1,
    putty:665, filler:7500, primer:0, paint:22000,
    lchan:150, roller:1100, brush:600
  },
  areas:[{name:'Area 1', type:'Slab', sqft:1000, sellPerSqft:460, margin:20, extra:0}],
  labour:{
    'Slab': { gyps:120, putty:40 },
    'Height Roof': { gyps:130, putty:40 },
    'Single Side': { gyps:120, putty:40 },
    'Double Side': { gyps:180, putty:40 },
    'Putty / Paint': { gyps:0, putty:40 },
  },
  // coeff per work type per item
  coeff:{
    'Slab':{
      'Gypsum Board (each)':{coeff:0.03125,waste:5,round:'pack',pack:2},
      'GI Channel (piece)':{coeff:0.25,waste:5,round:'pack',pack:20},
      'Putty Pack':{coeff:0.0125,waste:1,round:'pack',pack:1},
      'Wall Filler (20L)':{coeff:0.0004,waste:0,round:'up',pack:1},
      'Gypsum Screws (1000 pcs)':{coeff:0.001,waste:0,round:'up',pack:1},
      'Hilty Screw (piece)':{coeff:0.25,waste:0,round:'pack',pack:50},
      'Wall Plug (piece)':{coeff:0.25,waste:0,round:'pack',pack:50},
      'Rivet Screws (boxes)':{coeff:0.001,waste:0,round:'pack',pack:1},
      'Primer (20L)':{coeff:0,waste:0,round:'none',pack:0},
      'Finish Paint (20L)':{coeff:0,waste:0,round:'none',pack:0},
    },
    'Height Roof':{
      'Gypsum Board (each)':{coeff:0.03125,waste:5,round:'pack',pack:2},
      'GI Channel (piece)':{coeff:0.375,waste:5,round:'pack',pack:20},
      'Putty Pack':{coeff:0.0125,waste:1,round:'pack',pack:1},
      'Wall Filler (20L)':{coeff:0.0004,waste:0,round:'up',pack:1},
      'Gypsum Screws (1000 pcs)':{coeff:0.001,waste:0,round:'up',pack:1},
      'Hilty Screw (piece)':{coeff:0.375,waste:0,round:'pack',pack:50},
      'Wall Plug (piece)':{coeff:0.375,waste:0,round:'pack',pack:50},
      'Rivet Screws (boxes)':{coeff:0.002,waste:0,round:'pack',pack:1},
      'Primer (20L)':{coeff:0,waste:0,round:'none',pack:0},
      'Finish Paint (20L)':{coeff:0,waste:0,round:'none',pack:0},
    },
    'Single Side':{
      'Gypsum Board (each)':{coeff:0.03125,waste:5,round:'pack',pack:2},
      'GI Channel (piece)':{coeff:0.21875,waste:5,round:'pack',pack:20},
      'Putty Pack':{coeff:0.0125,waste:1,round:'pack',pack:1},
      'Wall Filler (20L)':{coeff:0.0004,waste:0,round:'up',pack:1},
      'Gypsum Screws (1000 pcs)':{coeff:0.001,waste:0,round:'up',pack:1},
      'Hilty Screw (piece)':{coeff:0.25,waste:0,round:'pack',pack:50},
      'Wall Plug (piece)':{coeff:0.25,waste:0,round:'pack',pack:50},
      'Rivet Screws (boxes)':{coeff:0.0007,waste:0,round:'pack',pack:1},
      'Primer (20L)':{coeff:0,waste:0,round:'none',pack:0},
      'Finish Paint (20L)':{coeff:0,waste:0,round:'none',pack:0},
    },
    'Double Side':{
      'Gypsum Board (each)':{coeff:0.0625,waste:5,round:'pack',pack:2},
      'GI Channel (piece)':{coeff:0.21875,waste:5,round:'pack',pack:20},
      'Putty Pack':{coeff:0.025,waste:1,round:'pack',pack:1},
      'Wall Filler (20L)':{coeff:0.0008,waste:0,round:'up',pack:1},
      'Gypsum Screws (1000 pcs)':{coeff:0.002,waste:0,round:'up',pack:1},
      'Hilty Screw (piece)':{coeff:0.35,waste:0,round:'pack',pack:50},
      'Wall Plug (piece)':{coeff:0.35,waste:0,round:'pack',pack:50},
      'Rivet Screws (boxes)':{coeff:0.00105,waste:0,round:'pack',pack:1},
      'Primer (20L)':{coeff:0,waste:0,round:'none',pack:0},
      'Finish Paint (20L)':{coeff:0,waste:0,round:'none',pack:0},
    },
    'Putty / Paint':{
      'Gypsum Board (each)':{coeff:0,waste:5,round:'pack',pack:0},
      'GI Channel (piece)':{coeff:0,waste:5,round:'pack',pack:0},
      'Putty Pack':{coeff:0.0125,waste:1,round:'pack',pack:1},
      'Wall Filler (20L)':{coeff:0.0004,waste:0,round:'up',pack:1},
      'Gypsum Screws (1000 pcs)':{coeff:0,waste:0,round:'up',pack:0},
      'Hilty Screw (piece)':{coeff:0,waste:0,round:'pack',pack:0},
      'Wall Plug (piece)':{coeff:0,waste:0,round:'pack',pack:0},
      'Rivet Screws (boxes)':{coeff:0,waste:0,round:'pack',pack:0},
      'Primer (20L)':{coeff:0,waste:0,round:'none',pack:0},
      'Finish Paint (20L)':{coeff:1.5,waste:0,round:'none',pack:1},
    }
  }
};

// Utilities ---------------------------------------------------------------
const $ = sel => document.querySelector(sel);
const $$ = sel => Array.from(document.querySelectorAll(sel));

function loadAll(){
  try{
    const raw = localStorage.getItem(STORAGE_KEY);
    if(!raw) return { projects:[structuredClone(DEFAULT_PROJECT)], active:0 };
    return JSON.parse(raw);
  }catch(e){
    console.warn('loadAll fallback', e);
    return { projects:[structuredClone(DEFAULT_PROJECT)], active:0 };
  }
}
let app = loadAll();

function saveAll(debounce=true){
  const el = $('#saveStatus');
  if(debounce){
    clearTimeout(saveAll._t);
    el.textContent = 'Autosave: typing…';
    saveAll._t = setTimeout(()=>{
      localStorage.setItem(STORAGE_KEY, JSON.stringify(app));
      el.textContent = 'Autosave: saved';
    }, 600);
  }else{
    localStorage.setItem(STORAGE_KEY, JSON.stringify(app));
    el.textContent = 'Autosave: saved';
  }
}

function number(v, d=2){ return Number.isFinite(v)? v.toFixed(d) : ''; }
function num0(v){ return Number.isFinite(v) ? Math.round(v).toLocaleString('en-IN') : ''; }
function ceilToPack(qty, pack){
  if(!pack || pack<=0) return Math.ceil(qty);
  return Math.ceil(qty/pack)*pack;
}

const ITEMS = [
  'Gypsum Board (each)','GI Channel (piece)','Putty Pack','Wall Filler (20L)',
  'Gypsum Screws (1000 pcs)','Hilty Screw (piece)','Wall Plug (piece)',
  'Rivet Screws (boxes)','Primer (20L)','Finish Paint (20L)'
];

const ITEM_KEY = {
  'Gypsum Board (each)':'board','GI Channel (piece)':'gi','Putty Pack':'putty','Wall Filler (20L)':'filler',
  'Gypsum Screws (1000 pcs)':'gscrew','Hilty Screw (piece)':'hilty','Wall Plug (piece)':'plug',
  'Rivet Screws (boxes)':'rivet','Primer (20L)':'primer','Finish Paint (20L)':'paint'
};

// App Init ---------------------------------------------------------------
function initProjectsUI(){
  const sel = $('#projectSelect');
  sel.innerHTML = '';
  app.projects.forEach((p, i)=>{
    const opt = document.createElement('option');
    opt.value = i; opt.textContent = p.name;
    sel.appendChild(opt);
  });
  sel.value = app.active;
  sel.onchange = ()=>{ app.active = Number(sel.value); saveAll(false); renderAll(); };
  $('#newProjectBtn').onclick = ()=>{
    const name = prompt('New project name?', 'My Project');
    if(!name) return;
    const p = structuredClone(DEFAULT_PROJECT);
    p.name = name;
    app.projects.push(p);
    app.active = app.projects.length-1;
    saveAll(false);
    initProjectsUI();
    renderAll();
  };
  $('#renameProjectBtn').onclick = ()=>{
    const p = current();
    const name = prompt('Rename project', p.name);
    if(!name) return;
    p.name = name;
    saveAll(false);
    initProjectsUI();
  };
  $('#deleteProjectBtn').onclick = ()=>{
    if(!confirm('Delete project?')) return;
    app.projects.splice(app.active,1);
    if(app.projects.length===0) app.projects.push(structClone(DEFAULT_PROJECT));
    app.active = 0;
    saveAll(false);
    initProjectsUI(); renderAll();
  };
}

function current(){ return app.projects[app.active]; }

function bindInputs(){
  const p = current();
  // Expenses
  $('#inDaily').value = p.expenses.daily;
  $('#inTransport').value = p.expenses.transport;
  $('#inOtherLump').value = p.expenses.otherLump;
  $('#inTeams').value = p.expenses.teams;
  ['inDaily','inTransport','inOtherLump','inTeams'].forEach(id=>{
    $('#'+id).oninput = (e)=>{
      p.expenses = {
        daily: +$('#inDaily').value||0,
        transport: +$('#inTransport').value||0,
        otherLump: +$('#inOtherLump').value||0,
        teams: +$('#inTeams').value||1
      };
      saveAll();
      renderResults();
    };
  });

  // Supplies
  $('#inLQty').value = p.supplies.lQty; $('#inLPrice').value = p.supplies.lPrice;
  $('#inRollerQty').value = p.supplies.rollerQty; $('#inRollerPrice').value = p.supplies.rollerPrice;
  $('#inBrushQty').value = p.supplies.brushQty; $('#inBrushPrice').value = p.supplies.brushPrice;
  ['inLQty','inLPrice','inRollerQty','inRollerPrice','inBrushQty','inBrushPrice'].forEach(id=>{
    $('#'+id).oninput = ()=>{
      p.supplies = {
        lQty:+$('#inLQty').value||0, lPrice:+$('#inLPrice').value||0,
        rollerQty:+$('#inRollerQty').value||0, rollerPrice:+$('#inRollerPrice').value||0,
        brushQty:+$('#inBrushQty').value||0, brushPrice:+$('#inBrushPrice').value||0
      };
      saveAll();
      renderResults();
    };
  });

  // Prices
  const bindPrice = (id, key)=>{
    $('#'+id).value = p.prices[key];
    $('#'+id).oninput = ()=>{ p.prices[key] = +$('#'+id).value||0; saveAll(); renderResults(); };
  };
  bindPrice('pBoard','board'); bindPrice('pGI','gi'); bindPrice('pGScrew','gscrew'); bindPrice('pRivet','rivet');
  bindPrice('pHilty','hilty'); bindPrice('pPlug','plug'); bindPrice('pPutty','putty'); bindPrice('pFiller','filler');
  bindPrice('pPrimer','primer'); bindPrice('pPaint','paint'); bindPrice('pLchan','lchan'); bindPrice('pRoller','roller'); bindPrice('pBrush','brush');
}

function renderAreas(){
  const p = current();
  const cont = $('#areas'); cont.innerHTML = '';
  p.areas.forEach((a, idx)=>{
    const row = document.importNode($('#areaRowTemplate').content, true);
    const name = row.querySelector('.a-name');
    const type = row.querySelector('.a-type');
    const sqft = row.querySelector('.a-sqft');
    /* price & margin removed from Inputs tab */
    const extra = row.querySelector('.a-extra');
    const remove = row.querySelector('.a-remove');
    name.value = a.name||''; type.value = a.type; sqft.value = a.sqft; extra.value = a.extra;

    const updateArea = ()=>{
      a.name = name.value.trim();
      a.type = type.value;
      a.sqft = +sqft.value||0;
      
      a.extra = +extra.value||0;
      saveAll();
      renderResults();
    };
    [name,type,sqft,extra].forEach(el=> el.onchange = updateArea);
    [name,sqft,extra].forEach(el=> el.oninput = ()=> saveAll());

    remove.onclick = ()=>{ p.areas.splice(idx,1); saveAll(false); renderAll(); };
    cont.appendChild(row);
  });
  $('#addAreaBtn').onclick = ()=>{
    p.areas.push({name:`Area ${p.areas.length+1}`, type:'Slab', sqft:0, sellPerSqft:0, margin:0, extra:0});
    saveAll(false); renderAll();
  };
}

// Formula UI --------------------------------------------------------------
function renderLabour(){
  const p = current();
  const body = $('#labourBody'); body.innerHTML = '';
  Object.keys(p.labour).forEach(type=>{
    const tr = document.createElement('tr');
    tr.innerHTML = `<td style="text-align:left">${type}</td>
      <td><input type="number" step="1" value="${p.labour[type].gyps}"></td>
      <td><input type="number" step="1" value="${p.labour[type].putty}"></td>`;
    const [gyEl, puEl] = tr.querySelectorAll('input');
    gyEl.oninput = ()=>{ p.labour[type].gyps = +gyEl.value||0; saveAll(); renderResults(); };
    puEl.oninput = ()=>{ p.labour[type].putty = +puEl.value||0; saveAll(); renderResults(); };
    body.appendChild(tr);
  });
}

function renderCoeff(){
  const p = current();
  const sel = $('#coeffType'); sel.innerHTML = '';
  Object.keys(p.coeff).forEach(k=>{
    const opt = document.createElement('option'); opt.value=k; opt.textContent=k;
    sel.appendChild(opt);
  });
  sel.value = sel.value || 'Slab';

  const fillTable = ()=>{
    const type = sel.value;
    const items = p.coeff[type];
    const body = $('#coeffBody'); body.innerHTML='';
    ITEMS.forEach(item=>{
      const row = document.createElement('tr');
      const c = items[item] || {coeff:0,waste:0,round:'none',pack:0};
      row.innerHTML = `<td style="text-align:left">${item}</td>
        <td><input type="number" step="0.0001" value="${c.coeff}"></td>
        <td><input type="number" step="0.01" value="${c.waste}"></td>
        <td>
          <select>
            <option value="none"${c.round==='none'?' selected':''}>None</option>
            <option value="up"${c.round==='up'?' selected':''}>Round up</option>
            <option value="pack"${c.round==='pack'?' selected':''}>Round upto pack</option>
          </select>
        </td>
        <td><input type="number" step="1" value="${c.pack}"></td>`;
      const [coeffEl,wasteEl,roundEl,packEl] = [row.children[1].firstChild,row.children[2].firstChild,row.children[3].firstChild,row.children[4].firstChild];
      const save = ()=>{
        items[item] = { coeff:+coeffEl.value||0, waste:+wasteEl.value||0, round:roundEl.value, pack:+packEl.value||0 };
        saveAll();
        renderResults();
      };
      [coeffEl,wasteEl,roundEl,packEl].forEach(el=> el.oninput = save);
      body.appendChild(row);
    });
  };
  fillTable();
  sel.onchange = fillTable;
}

// Calculations ------------------------------------------------------------
function calcProject(p){
  // quantities per area per item
  const areas = p.areas;
  const out = { areaCost:[], areaTotals:[], purchase:{}, metrics:{} };

  let totalSqft=0;
  let boardWeightByArea=[]; // weight for allocation based on gypsum board count
  let boardCounts=[];
  areas.forEach((a,i)=>{
    totalSqft += a.sqft;
    const coeffs = p.coeff[a.type];
    const areaItems = {};
    ITEMS.forEach(item=>{
      const c = coeffs[item] || {coeff:0,waste:0,round:'none',pack:0};
      let qty = a.sqft * c.coeff * (1 + (c.waste||0)/100);
      if(c.round==='up') qty = Math.ceil(qty);
      if(c.round==='pack') qty = ceilToPack(qty, c.pack||1);
      areaItems[item] = qty;
      // aggregate for purchase
      out.purchase[item] = (out.purchase[item]||0)+qty;
    });
    // labour
    const labGy = p.labour[a.type]?.gyps || 0;
    const labPu = p.labour[a.type]?.putty || 0;
    const labourGy = labGy * a.sqft;
    const labourPu = labPu * a.sqft;

    // price map
    const pr = p.prices;
    const itemCost =
      areaItems['Gypsum Board (each)'] * pr.board +
      areaItems['GI Channel (piece)'] * pr.gi +
      areaItems['Putty Pack'] * pr.putty +
      areaItems['Wall Filler (20L)'] * pr.filler +
      areaItems['Gypsum Screws (1000 pcs)'] * pr.gscrew +
      areaItems['Hilty Screw (piece)'] * pr.hilty +
      areaItems['Wall Plug (piece)'] * pr.plug +
      areaItems['Rivet Screws (boxes)'] * pr.rivet +
      areaItems['Primer (20L)'] * pr.primer +
      areaItems['Finish Paint (20L)'] * pr.paint;

    // store components (excluding allocations & supplies for now)
    const components = {
      'Gypsum Board (each)': areaItems['Gypsum Board (each)'] * pr.board,
      'GI Channel (piece)': areaItems['GI Channel (piece)'] * pr.gi,
      'Putty Pack': areaItems['Putty Pack'] * pr.putty,
      'Wall Filler (20L)': areaItems['Wall Filler (20L)'] * pr.filler,
      'Gypsum Screws (1000 pcs)': areaItems['Gypsum Screws (1000 pcs)'] * pr.gscrew,
      'Hilty Screw (piece)': areaItems['Hilty Screw (piece)'] * pr.hilty,
      'Wall Plug (piece)': areaItems['Wall Plug (piece)'] * pr.plug,
      'Rivet Screws (boxes)': areaItems['Rivet Screws (boxes)'] * pr.rivet,
      'Primer (20L)': areaItems['Primer (20L)'] * pr.primer,
      'Finish Paint (20L)': areaItems['Finish Paint (20L)'] * pr.paint,
      'Gypsum Labour': labourGy,
      'Putty / Paint Labour': labourPu,
      'Area Specific Extra': a.extra||0,
    };
    out.areaCost.push({ name:a.name, type:a.type, sqft:a.sqft, components });

    const boardQty = areaItems['Gypsum Board (each)'];
    boardCounts[i]=boardQty;
    boardWeightByArea[i]=boardQty; // weighting proxy
  });

  // project-level supplies cost (not allocated)
  const sup = p.supplies;
  const suppliesCost = sup.lQty*sup.lPrice + sup.rollerQty*sup.rollerPrice + sup.brushQty*sup.brushPrice;

  // allocation weights
  const totalBoards = boardCounts.reduce((a,b)=>a+b,0);
  const weights = boardWeightByArea.map(b=> totalBoards? b/totalBoards : (1/areas.length||0));

  // transport trips rule (based on total sqft)
  function tripsFromSqft(s){ if(s<=1000) return 1; if(s<=3000) return 3; if(s<=6000) return 4; if(s<=10000) return 6; return Math.ceil(s/2000)+3; }
  const trips = tripsFromSqft(totalSqft);
  const days = Math.max(1, Math.ceil((totalSqft/1000)*5 / Math.max(1,p.expenses.teams))); // rounded up whole days
  const exp = p.expenses;
  const totalTransport = trips * exp.transport;
  const totalDaily = days * exp.daily;
  const totalOther = exp.otherLump;

  // allocate to areas
  out.areaCost.forEach((row, i)=>{
    const w = weights[i] || 0;
    const allocTransport = totalTransport * w;
    const allocDaily = totalDaily * w;
    const allocOther = totalOther * w;
    row.components['Alloc Transport'] = allocTransport;
    row.components['Alloc Daily'] = allocDaily;
    row.components['Alloc Other Costs'] = allocOther;
  });

  // totals per area + selling from price/margin
  out.areaTotals = out.areaCost.map((row, i)=>{
    const cost = Object.values(row.components).reduce((a,b)=>a+(+b||0),0);
    const a = p.areas[i];
    // compute selling & margin from editable fields
    // if user changed price, margin recomputes; if changed margin, price recomputes. We'll honor current stored values as given and compute the other now.
    let sellPerSqft = a.sellPerSqft||0;
    let margin = a.margin||0;
    if(a._lastEdited==='price'){
      const sell = sellPerSqft * a.sqft;
      margin = sell>0 ? (sell - cost)/sell*100 : 0;
      a.margin = margin;
    }else if(a._lastEdited==='margin'){
      const sell = (1 - margin/100)===0 ? cost : cost/(1 - margin/100);
      sellPerSqft = a.sqft>0 ? sell / a.sqft : 0;
      a.sellPerSqft = sellPerSqft;
    }else{
      // default compute margin from price
      const sell = sellPerSqft * a.sqft;
      margin = sell>0 ? (sell - cost)/sell*100 : 0;
      a.margin = margin;
    }
    const sellTotal = sellPerSqft * a.sqft;
    const profit = sellTotal - cost;
    return { name:row.name, type:row.type, sqft:row.sqft, cost, sellPerSqft, sellTotal, margin, profit };
  });

  // purchase add supplies
  out.purchase['L Channel (unit)'] = sup.lQty;
  out.purchase['Roller / Consumables (piece)'] = sup.rollerQty;
  out.purchase['Paint Brush (piece)'] = sup.brushQty;

  // metrics
  out.metrics = { totalSqft, days, trips, suppliesCost, totalDaily, totalTransport, totalOther };
  return out;
}

// Rendering Results -------------------------------------------------------
function renderResults(){
  const p = current();
  const calc = calcProject(p);

  // Costs by Area table
  const t = $('#areaCostTable');
  const headers = ['Area','Type','SqFt'];
  // gather all component keys used (hide zero-only later)
  const compKeysSet = new Set();
  calc.areaCost.forEach(r=> Object.keys(r.components).forEach(k=> compKeysSet.add(k)));
  // hide zero-only
  const compKeys = Array.from(compKeysSet).filter(k=> calc.areaCost.some(r=> (r.components[k]||0) > 0.0001 ));
  const cols = headers.concat(compKeys).concat(['Total Cost (Rs.)']);
  t.innerHTML = '<thead><tr>' + cols.map(c=>`<th>${c}</th>`).join('') + '</tr></thead>';
  const tb = document.createElement('tbody');
  calc.areaCost.forEach((r,i)=>{
    const total = Object.values(r.components).reduce((a,b)=>a+(+b||0),0);
    const row = ['<td style="text-align:left">'+(r.name||('Area '+(i+1)))+'</td>',
                 '<td style="text-align:left">'+r.type+'</td>',
                 `<td>${num0(r.sqft)}</td>`];
    compKeys.forEach(k=> row.push(`<td>${num0(r.components[k]||0)}</td>`));
    row.push(`<td>${num0(total)}</td>`);
    const tr = document.createElement('tr'); tr.innerHTML = row.join('');
    tb.appendChild(tr);
  });
  // totals row
  const totals = new Array(cols.length).fill(0);
  totals[0] = '<strong>Totals</strong>'; totals[1]=''; totals[2]= number(calc.areaTotals.reduce((a,b)=>a+b.sqft,0),0);
  compKeys.forEach((k,idx)=>{
    const sum = calc.areaCost.reduce((a,b)=>a+(+b.components[k]||0),0);
    totals[3+idx] = num0(sum);
  });
  const grand = calc.areaTotals.reduce((a,b)=>a+b.cost,0);
  totals[cols.length-1] = '<strong>'+num0(grand)+'</strong>';
  const trTot = document.createElement('tr'); trTot.innerHTML = totals.map((v,i)=> `<td${i<1?' style="text-align:left"':''}>${v}</td>`).join('');
  tb.appendChild(trTot);
  t.appendChild(tb);

  // Pricing Summary
  const tp = $('#pricingTable');
  const colsP = ['Area','Type','SqFt','Total Cost (Rs.)','Price/SqFt (Rs.)','Total Price (Rs.)','Margin %','Profit (Rs.)'];
  tp.innerHTML = '<thead><tr>'+colsP.map(c=>`<th>${c}</th>`).join('')+'</tr></thead>';
  const tbp = document.createElement('tbody');
  calc.areaTotals.forEach((a,i)=>{
    const tr = document.createElement('tr');
    tr.innerHTML = `<td style="text-align:left">${a.name||('Area '+(i+1))}</td>
      <td style="text-align:left">${a.type}</td>
      <td>${num0(a.sqft)}</td>
      <td>${num0(a.cost)}</td>
      <td><input type="number" step="0.01" value="${a.sellPerSqft}" data-i="${i}" data-field="price"></td>
      <td>${num0(a.sellTotal)}</td>
      <td><input type="number" step="0.01" value="${a.margin}" data-i="${i}" data-field="margin"></td>
      <td>${num0(a.profit)}</td>`;
    // align inputs right
    tr.querySelectorAll('input').forEach(inp=>{
      inp.style.textAlign='right';
      inp.oninput = (e)=>{
        const idx = +e.target.dataset.i; const field = e.target.dataset.field;
        const proj = current();
        proj.areas[idx][field==='price'?'sellPerSqft':'margin'] = +e.target.value||0;
        proj.areas[idx]._lastEdited = field;
        saveAll();
        renderResults();
      };
    });
    tbp.appendChild(tr);
  });
  // totals
  const totCost = calc.areaTotals.reduce((a,b)=>a+b.cost,0);
  const totSell = calc.areaTotals.reduce((a,b)=>a+b.sellTotal,0);
  const totProfit = calc.areaTotals.reduce((a,b)=>a+b.profit,0);
  const m = totSell>0 ? (totProfit/totSell*100) : 0;
  const trp = document.createElement('tr');
  trp.innerHTML = `<td style="text-align:left"><strong>Totals</strong></td><td></td>
    <td>${num0(calc.metrics.totalSqft)}</td>
    <td><strong>${num0(totCost)}</strong></td>
    <td></td>
    <td><strong>${num0(totSell)}</strong></td>
    <td><strong>${num0(m)}</strong></td>
    <td><strong>${num0(totProfit)}</strong></td>`;
  tbp.appendChild(trp);
  tp.appendChild(tbp);

  // Purchase Summary
  const pur = $('#purchaseTable');
  const head = ['Material','Total Quantity Needed','Unit of Measure','Unit Price (Rs.)','Total Cost (Rs.)'];
  pur.innerHTML = '<thead><tr>'+head.map(h=>`<th>${h}</th>`).join('')+'</tr></thead>';
  const tb2 = document.createElement('tbody');
  const order = [
    // Gypsum related
    'Gypsum Board (each)','GI Channel (piece)','Gypsum Screws (1000 pcs)','Rivet Screws (boxes)','Hilty Screw (piece)','Wall Plug (piece)',
    // Paint related
    'Putty Pack','Wall Filler (20L)','Primer (20L)','Finish Paint (20L)',
    // other
    'L Channel (unit)','Roller / Consumables (piece)','Paint Brush (piece)'
  ];
  order.forEach(item=>{
    const qty = calc.purchase[item]||0;
    if(qty<=0.0001) return;
    const key = ITEM_KEY[item];
    const unitPrice = key ? p.prices[key] : (
      item.includes('L Channel') ? p.supplies.lPrice :
      item.includes('Roller') ? p.supplies.rollerPrice :
      item.includes('Brush') ? p.supplies.brushPrice : 0
    );
    const total = qty * unitPrice;
    const unit = item.includes('(20L)') ? '20L buckets' :
                 item.includes('Board') ? 'sheets' :
                 item.includes('Channel') ? 'pieces' :
                 item.includes('Screws (1000') ? 'boxes(1000)' :
                 item.includes('boxes') ? 'boxes' :
                 item.includes('piece') ? 'pieces' : 'units';
    const tr = document.createElement('tr');
    tr.innerHTML = `<td style="text-align:left">${item}</td>
      <td>${num0(qty)}</td>
      <td style="text-align:left">${unit}</td>
      <td>${num0(unitPrice)}</td>
      <td>${num0(total)}</td>`;
    tb2.appendChild(tr);
  });
  pur.appendChild(tb2);
}

// Tabs & Export -----------------------------------------------------------
function initTabs(){
  $$('.tab').forEach(btn=>{
    btn.onclick = ()=>{
      $$('.tab').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      const id = btn.dataset.tab;
      $$('.tabpane').forEach(p=> p.classList.remove('active'));
      $('#'+id).classList.add('active');
    };
  });
}

async function exportPane(targetId, kind='png'){
  const el = document.getElementById(targetId);
  if(!el) return;
  const canvas = await html2canvas(el, {backgroundColor:'#fff', scale:2, windowWidth: el.scrollWidth, windowHeight: el.scrollHeight});
  if(kind==='png'){
    const link = document.createElement('a');
    link.download = `${targetId}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  }else{
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF({orientation:'landscape', unit:'pt', format:'a4'});
    const imgData = canvas.toDataURL('image/png');
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const ratio = Math.min(pageWidth / canvas.width, pageHeight / canvas.height);
    const w = canvas.width * ratio, h = canvas.height * ratio;
    const x = (pageWidth - w)/2, y=(pageHeight-h)/2;
    pdf.addImage(imgData,'PNG',x,y,w,h);
    pdf.save(`${targetId}.pdf`);
  }
}

function initExport(){
  $$('[data-export]').forEach(btn=>{
    btn.onclick = ()=> exportPane(btn.dataset.export, btn.dataset.kind);
  });
}

// Init all ----------------------------------------------------------------
function renderAll(){
  initProjectsUI();
  bindInputs();
  renderAreas();
  renderLabour();
  renderCoeff();
  renderResults();
}

initTabs();
initExport();
renderAll();

// expose for console debugging
window._app = app;
