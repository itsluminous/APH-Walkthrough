(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e={cream:`#E6DBCA`,wood:`#BD8E6A`,walnut:`#5A3A26`,wenge:`#3B2A20`,granite:`#1E1E1E`,copper:`#C58F72`,black:`#1A1A1A`,marble:`#F2F0EC`,white:`#F7F7F5`,carcass:`#D9D6CF`,greyTile:`#9A9A96`,darkTile:`#4A4A48`,charcoal:`#3C3C3C`,terracotta:`#C8845A`,beige:`#D9CBB4`,rug:`#4F4F52`,glass:`#2B2B2B`,steel:`#B8BCC0`,led:`#FFD45C`,green:`#4E7A3C`,tan:`#96502F`,mirror:`#CFE3EA`},t=(t,n=t,r=t,i=e.black)=>({body:t,front:n,top:r,handles:i}),n=e=>e,r=[n({id:`foy_bench`,room:`foyer`,name:`Bench with open cubby`,type:`bench`,bbox:[397,197.5,431,211.8],facing:`N`,z0:0,h:21,layer:`builtin`,material:t(e.wood,e.cream,e.tan),details:{cubby:{w:32.6,h:12.7},cushion:`tan`,topBlockDepth:15.7},prov:{w:`measured`,d:`measured`,h:`measured`,pos:`measured`},provenance:`measured`,source:[`foyer1.jpg`,`foyer3.jpg`],notes:`34.0 W x 21.0 H x 14.3 D, two cream shutters, tan cushion, wood plinth (foyer1). S of the entrance door.`}),n({id:`foy_shoerack`,room:`foyer`,name:`Shoe rack / console`,type:`shoeRack`,bbox:[322,197.5,397,211.8],facing:`N`,z0:0,h:36,layer:`builtin`,material:t(e.cream,e.cream,e.wood,e.wood),details:{plinth:3.9,topDepth:15.7,drawers:[{w:37.5,h:6.2},{w:37.5,h:6.9}],bays:[{w:36.5,shelves:4,gaps:[5.8,5.6,5.6,5.6]},{w:36.5,shelves:4,gaps:[5.8,5.6,5.6,5.6]}],shelfDepth:12.3,shelfSectionH:24.5,handleStyle:`recessed`},interiorDims:[{label:`Left bay (4 open shelves)`,w:36.5,h:24.5,d:12.3,prov:`measured`},{label:`Right bay (4 open shelves)`,w:36.5,h:24.5,d:12.3,prov:`measured`}],prov:{w:`measured`,d:`measured`,h:`measured`,pos:`measured`},provenance:`measured`,source:[`foyer3.jpg`,`foyer1.jpg`],notes:`75.0 W x 36.0 H; two wood drawers over four cream shutters with recessed grips, wood plinth (foyer1). foyer3 shows the open shoe shelves behind the shutters.`}),n({id:`foy_tallunit`,room:`living`,name:`Foyer tall unit (corner)`,type:`tallUnit`,bbox:[304,197.5,322,217.8],dims:{d:15},facing:`N`,z0:0,h:84,layer:`builtin`,material:t(e.cream,e.cream,e.wood,e.wood),details:{plinth:3.9,baseWidth:18,internalWidth:16.6,compartments:[{h:23.7,open:!0},{h:21.5,open:!0},{h:32,open:!1}],edgeBand:`wood`},interiorDims:[{label:`Top compartment (open)`,w:16.6,h:23.7,d:14.3,prov:`inferred`},{label:`Middle compartment (open)`,w:16.6,h:21.5,d:14.3,prov:`inferred`},{label:`Lower cabinet (behind door)`,w:16.6,h:32,d:14.3,prov:`measured`}],prov:{w:`measured`,d:`measured`,h:`measured`,pos:`inferred`},provenance:`inferred`,source:[`foyer3.jpg`,`living_dining_8.jpg`],notes:`18.0 W x 84.0 H x 15.0 D. Front in line with the shoe rack (foyer1, foyer2, confirmed by the owner); the space behind the 15.0 box is closed up to the pooja unit. Stands between the shoe rack and the pooja unit (foyer1, foyer4, living_dining_8): plain cream faces to the N and W.`}),n({id:`foy_mirror`,room:`foyer`,name:`Round sunburst mirror (client)`,type:`mirror`,bbox:[344.5,210.8,374.5,211.8],facing:`N`,z0:55,h:30,layer:`loose`,material:t(e.copper,e.mirror),details:{shape:`round`,diameter:30,style:`rattan/gold sunburst`,byClient:!0},prov:{w:`inferred`,d:`inferred`,h:`inferred`,pos:`inferred`},provenance:`inferred`,source:[`foyer1.jpg`],notes:`"Mirror from client side" — not dimensioned; 30" dia assumed; centred over shoe rack. Client-supplied decor item, not interior-company built-in — loose layer.`}),n({id:`foy_texturepaint`,room:`foyer`,name:`Texture-paint feature (client)`,type:`decal`,bbox:[396,211.6,431,211.8],facing:`N`,z0:21,h:88.5,layer:`builtin`,material:t(e.terracotta),details:{shape:`organic`,label:`texture paint from client end`},prov:{w:`inferred`,d:`inferred`,h:`inferred`,pos:`inferred`},provenance:`inferred`,source:[`foyer1.jpg`,`foyer4.jpg`],notes:`Tan organic shape on the E half of the feature wall above the bench; size not printed. A wall finish applied by the interior company — builtin, even though the paint itself is client-supplied.`}),n({id:`liv_tvwallpaper`,room:`living`,name:`TV wall wallpaper panel`,type:`wallPanel`,bbox:[75,289.3,179.5,289.5],facing:`N`,z0:4,h:105.5,layer:`builtin`,material:t(`#E8E2D4`),details:{pattern:`cream ground, pale beige/sage leaf`,altColourway:`grey (living_dining_3)`},prov:{w:`measured`,d:`inferred`,h:`derived`,pos:`measured`},provenance:`derived`,source:[`living_dining_11.jpg`,`living_dining_13.jpg`],notes:`Full 104.5" TV wall above console (console top 32.0) to ceiling 118.5.`}),n({id:`liv_tvconsole`,room:`living`,name:`TV console`,type:`tvUnit`,bbox:[75,274.5,179.5,289.5],facing:`N`,z0:8,h:12,layer:`builtin`,material:t(e.cream,e.cream,e.wood),details:{plinthClearance:8,roundedEnd:`E`,roundedEndW:9.8,drawers:[{side:`E`,w:24.6,h:12},{side:`W`,w:24.6,h:11.3}],openCompartments:[{w:23.9,h:10.6,d:13.6},{w:23.9,h:10.6,d:13.6}],handleStyle:`recessed moulded panel`},interiorDims:[{label:`Open compartment 1`,w:23.9,h:10.6,d:13.6,prov:`measured`},{label:`Open compartment 2`,w:23.9,h:10.6,d:13.6,prov:`measured`}],prov:{w:`measured`,d:`measured`,h:`measured`,pos:`measured`},provenance:`measured`,source:[`living_dining_13.jpg`,`living_dining_14.jpg`],notes:`104.5 W x 15.0 D x 12.0 H, wall-hung 8.0 above the floor. From the E end: 24.6 drawer, two 23.9 x 10.6 x 13.6 compartments with drop-down flaps, 24.6 drawer; rounded E end 9.8.`}),n({id:`liv_displaycolumn`,room:`living`,name:`Display column (lit, 5 compartments)`,type:`shelf`,bbox:[165.5,276.9,179.5,289.5],facing:`N`,z0:20,h:66.2,layer:`builtin`,material:t(e.wood,e.wood,e.wood),details:{compartments:5,compartmentH:12.4,lit:!0},prov:{w:`measured`,d:`measured`,h:`measured`,pos:`measured`},provenance:`measured`,source:[`living_dining_13.jpg`],notes:`14.0 W x 12.6 D x 66.2 H, five 12.4 compartments behind a clear glass door, profile light on the E side.`}),n({id:`liv_shelf_upper`,room:`living`,name:`Upper floating shelf`,type:`shelf`,bbox:[98.2,281.5,179.5,289.5],facing:`N`,z0:93.1,h:1.4,layer:`builtin`,material:t(e.wood),details:{floating:!0},prov:{w:`measured`,d:`inferred`,h:`inferred`,pos:`derived`},provenance:`inferred`,source:[`living_dining_13.jpg`],notes:`81.3 x 8.0, 12.7 above the lower shelf and 15.0 below the false ceiling.`}),n({id:`liv_shelf_lower`,room:`living`,name:`Lower floating shelf`,type:`shelf`,bbox:[75,281.5,142.6,289.5],facing:`N`,z0:79,h:1.4,layer:`builtin`,material:t(e.wood),details:{floating:!0,plant:`trailing`},prov:{w:`measured`,d:`measured`,h:`inferred`,pos:`derived`},provenance:`derived`,source:[`living_dining_13.jpg`],notes:`67.6 x 8.0, 59.0 above the console top.`}),n({id:`liv_tv`,room:`living`,name:`Smart TV (wall-mounted)`,type:`appliance`,bbox:[85,287.5,133.4,289.5],facing:`N`,z0:33,h:27.9,layer:`loose`,material:t(e.black),details:{sizeInches:55,label:`smart TV`},prov:{w:`inferred`,d:`inferred`,h:`inferred`,pos:`inferred`},provenance:`inferred`,source:[`living_dining_3.jpg`,`living_dining_11.jpg`],notes:`Not dimensioned; 55" panel assumed, centred under the lower shelf. Buyer-supplied appliance — loose layer.`}),n({id:`liv_walllight`,room:`living`,name:`Round wall light`,type:`light`,bbox:[146,289.3,154,289.5],facing:`N`,z0:83,h:8,layer:`builtin`,material:t(e.white),details:{shape:`disc`},prov:{w:`inferred`,d:`inferred`,h:`inferred`,pos:`inferred`},provenance:`inferred`,source:[`living_dining_11.jpg`],notes:`Between the two shelves, right of centre.`}),n({id:`liv_archwall`,room:`living`,name:`Arched feature wall (PAINT FROM CLIENT END)`,type:`decal`,bbox:[242,349.1,304,349.3],facing:`N`,z0:0,h:96,layer:`builtin`,material:t(e.terracotta,e.copper),details:{shape:`arch`,art:`gold abstract metal wall art + round white disc`},prov:{w:`inferred`,d:`inferred`,h:`inferred`,pos:`inferred`},provenance:`inferred`,source:[`living_dining_11.jpg`,`kids_bedroom_3.jpg`],notes:`On the dining S wall east of the passage opening (wall between living and common bathroom). Size not printed.`}),n({id:`liv_sofa_body`,room:`living`,name:`L-sofa — long section`,type:`sofa`,bbox:[95,153,190,189],facing:`S`,z0:0,h:34,layer:`loose`,material:t(e.beige),details:{cushions:5,arms:`rolled`},prov:{w:`inferred`,d:`inferred`,h:`inferred`,pos:`inferred`},provenance:`inferred`,source:[`living_dining_1.jpg`,`living_dining_3.jpg`],notes:`Not dimensioned. Long side on N wall of west part.`}),n({id:`liv_sofa_chaise`,room:`living`,name:`L-sofa — chaise`,type:`sofa`,bbox:[95,189,130,222],facing:`E`,z0:0,h:34,layer:`loose`,material:t(e.beige),details:{},prov:{w:`inferred`,d:`inferred`,h:`inferred`,pos:`inferred`},provenance:`inferred`,source:[`living_dining_3.jpg`],notes:`Chaise toward the W (balcony).`}),n({id:`liv_rug`,room:`living`,name:`Rug`,type:`rug`,bbox:[90,158,195,245],facing:`S`,z0:0,h:.5,layer:`loose`,material:t(e.rug),details:{pattern:`charcoal abstract / grey marble`},prov:{w:`inferred`,d:`inferred`,h:`inferred`,pos:`inferred`},provenance:`inferred`,source:[`living_dining_3.jpg`],notes:``}),n({id:`liv_coffee1`,room:`living`,name:`Round coffee table (large)`,type:`table`,bbox:[138,203,162,227],facing:`S`,z0:0,h:16,layer:`loose`,material:t(e.walnut,e.walnut,e.marble),details:{shape:`round`,diameter:24},prov:{w:`inferred`,d:`inferred`,h:`inferred`,pos:`inferred`},provenance:`inferred`,source:[`living_dining_12.jpg`],notes:`White marble-look top, dark legs.`}),n({id:`liv_coffee2`,room:`living`,name:`Round coffee table (small)`,type:`table`,bbox:[156,223,174,241],facing:`S`,z0:0,h:14,layer:`loose`,material:t(e.walnut,e.walnut,e.marble),details:{shape:`round`,diameter:18},prov:{w:`inferred`,d:`inferred`,h:`inferred`,pos:`inferred`},provenance:`inferred`,source:[`living_dining_12.jpg`],notes:``}),n({id:`liv_plant_sofa`,room:`living`,name:`Floor plant (palm)`,type:`plant`,bbox:[193,157,211,175],facing:`S`,z0:0,h:66,layer:`loose`,material:t(e.black,e.black,e.green),details:{pot:`black`},prov:{w:`inferred`,d:`inferred`,h:`inferred`,pos:`inferred`},provenance:`inferred`,source:[`living_dining_3.jpg`],notes:``}),n({id:`liv_plant_arch`,room:`living`,name:`Floor plant (by arch)`,type:`plant`,bbox:[229,329,245,345],facing:`S`,z0:0,h:60,layer:`loose`,material:t(e.black,e.black,e.green),details:{pot:`dark`},prov:{w:`inferred`,d:`inferred`,h:`inferred`,pos:`inferred`},provenance:`inferred`,source:[`living_dining_11.jpg`],notes:``}),n({id:`liv_ac`,room:`living`,name:`Split AC indoor unit`,type:`ac`,bbox:[75,190,83,229],facing:`E`,z0:94,h:12,layer:`loose`,material:t(e.white),details:{},prov:{w:`inferred`,d:`inferred`,h:`inferred`,pos:`inferred`},provenance:`inferred`,source:[`living_dining_3.jpg`,`living_dining_12.jpg`],notes:`Above the balcony slider on the W wall. Buyer-purchased appliance — loose layer (per task brief, AC is explicitly a buyer item).`}),n({id:`liv_pooja`,room:`living`,name:`Pooja unit`,type:`pooja`,bbox:[304,217.8,322,248.4],facing:`W`,z0:0,h:84,layer:`builtin`,material:t(e.cream,e.cream,e.wood,e.wood),details:{plinth:3.9,crownSteps:[{w:18.6,h:3},{w:24.6,h:3},{w:30.6,h:3}],niche:{w:29.2,h:47.3,backColour:e.white,downlights:2},cornerShelves:{count:4,d:6,w:7,gap:14,lowestAbovePlatform:16.2,topBelowNicheTop:15.9},platform:{w:29.2,blockH:13.6,steps:[3,3.5],topColour:`#8A8A88`},drawer:{w:29.2,h:8.5},blind:{label:`blind by client`,print:`gold lotus + Om + M monogram on cream`},stoolCavity:{w:28.8,h:24.1}},interiorDims:[{label:`Niche (above drawer, behind blind)`,w:29.2,h:47.3,d:6,prov:`measured`},{label:`Lower cabinet`,w:29.2,h:24.1,d:15.7,prov:`inferred`}],prov:{w:`measured`,d:`measured`,h:`measured`,pos:`inferred`},provenance:`inferred`,source:[`living_dining_7.jpg`,`living_dining_8.jpg`,`living_dining_9.jpg`],notes:`30.6 W x 18.0 D x 84.0 H, stepped crown above. Niche 46.8 H with four corner shelves, 8.5 drawer, then a two-shutter cabinet 24.2 x 17.2 on a 3.9 plinth that the stool slides over.`}),n({id:`liv_stool_outer`,room:`living`,name:`Sit-out bench`,type:`stool`,bbox:[304,218.7,321.1,247.5],facing:`W`,z0:0,h:24.1,layer:`builtin`,material:t(e.wood),details:{style:`waterfall open box`,clearance:3.9,openingW:24.2,parkedUnder:`liv_pooja`},prov:{w:`measured`,d:`measured`,h:`measured`,pos:`measured`},provenance:`measured`,source:[`living_dining_8.jpg`,`living_dining_9.jpg`],notes:`28.8 W x 24.1 H x 17.1 D (living_dining_9). Removable wood bench: closed, it sits flush inside the base of the pooja unit, around the small cabinet; it slides right out to sit on.`}),n({id:`din_breakfast_top`,spansOpening:!0,room:`living`,name:`Breakfast counter top`,type:`counter`,bbox:[312,283.9,330.1,349.3],facing:`W`,z0:32,h:1.5,layer:`builtin`,material:t(e.granite),details:{roundedEnd:`W`,overhangPastStub:10},prov:{w:`measured`,d:`measured`,h:`measured`,pos:`inferred`},provenance:`inferred`,source:[`kitchen_5.jpg`,`kitchen_6.jpg`,`kitchen_9.jpg`,`living_dining_8.jpg`],notes:`65.4 L x 18.1 D, black granite, top at 33.5. Runs N-S from the dining S wall past the 23.7 kitchen stub; the rounded free end stops 41.5 short of the pooja unit, as printed on kitchen_5 / living_dining_8 (248.4 + 41.5 = 290 = post). 10.0 of the depth is on the living side of the stub.`}),n({id:`din_breakfast_post`,spansOpening:!0,room:`living`,name:`Breakfast counter post`,type:`post`,bbox:[319.8,289,322.3,291.5],facing:`N`,z0:0,h:32,layer:`builtin`,material:t(e.black),details:{shape:`round`,diameter:2.5},prov:{w:`inferred`,d:`inferred`,h:`derived`,pos:`inferred`},provenance:`inferred`,source:[`kitchen_4.jpg`],notes:`Black metal pedestal at the rounded free end.`}),n({id:`kit_counter_hob`,room:`kitchen`,name:`Counter — hob wall`,type:`counter`,bbox:[406,217.8,431,347.9],facing:`W`,z0:32,h:1.4,layer:`builtin`,material:t(e.granite),details:{},prov:{w:`measured`,d:`measured`,h:`inferred`,pos:`measured`},provenance:`measured`,source:[`kitchen_6.jpg`,`kitchen_7.jpg`,`kitchen_8.jpg`],notes:`L 130.1 wall-to-corner × D 25.0, black granite-look.`}),n({id:`kit_counter_sink`,room:`kitchen`,name:`Counter — sink wall`,type:`counter`,bbox:[367.2,322.9,406,347.9],facing:`N`,z0:32,h:1.4,layer:`builtin`,material:t(e.granite),details:{printedLength:63.8},prov:{w:`measured`,d:`measured`,h:`inferred`,pos:`measured`},provenance:`measured`,source:[`kitchen_9.jpg`],notes:`63.8 from the SE inside corner to the door-side end (corner 25" shared with hob slab, so bbox stops at x=412).`}),n({id:`kit_counter_fridgewall`,room:`kitchen`,name:`Counter — fridge wall short run`,type:`counter`,bbox:[384.1,217.8,406,242.8],facing:`S`,z0:32,h:1.4,layer:`builtin`,material:t(e.granite),details:{},prov:{w:`derived`,d:`measured`,h:`inferred`,pos:`derived`},provenance:`derived`,source:[`kitchen_8.jpg`],notes:`Over the 23.3" "Seperate shutters" base unit + filler to the hob-wall corner.`}),n({id:`kit_base_left`,room:`kitchen`,name:`Base units left of hob (N group)`,type:`baseUnit`,bbox:[408.5,217.8,431,270.6],facing:`W`,z0:0,h:32,layer:`builtin`,material:t(e.cream,e.cream,e.granite,e.copper),details:{plinth:3.9,compartments:[12.8,10.7,11.3,18],shelfH:12.9,shutters:3,handleStyle:`copper edge profile`,label:`Seperate shutters`},interiorDims:[{label:`Compartment 1`,w:12.8,h:29.5,d:22.5,prov:`measured`},{label:`Compartment 2`,w:10.7,h:29.5,d:22.5,prov:`measured`},{label:`Compartment 3`,w:11.3,h:29.5,d:22.5,prov:`measured`},{label:`Compartment 4`,w:18,h:29.5,d:22.5,prov:`measured`}],prov:{w:`measured`,d:`measured`,h:`measured`,pos:`derived`},provenance:`measured`,source:[`kitchen_7.jpg`,`kitchen_8.jpg`],notes:`Compartments sum 52.8 = 130.1 − 52.2 − 25 corner (52.9). Carcass depth 22.5. Leftmost shutter printed "?8.0" (28/48, cut). 4 compartments printed but details.shutters:3 — grouped as 1+2 / 3 / 4 to match the printed shutter count; s1 spans compartments 1+2 (23.5), s2 is compartment 3 (11.3, running total 34.8), s3 is compartment 4 (18.0).`}),n({id:`kit_drawers_hob`,room:`kitchen`,name:`3-drawer stack under hob`,type:`baseUnit`,bbox:[408.5,270.6,431,302.6],facing:`W`,z0:0,h:32,layer:`builtin`,material:t(e.cream,e.cream,e.granite,e.copper),details:{plinth:3.9,drawers:[{h:6},{h:6},{h:16}],profileGap:2.9,handleStyle:`copper edge profile`},interiorDims:[{label:`Drawer 1 (top)`,w:32,h:6,d:22.5,prov:`measured`},{label:`Drawer 2 (mid)`,w:32,h:6,d:22.5,prov:`measured`},{label:`Drawer 3 (bottom)`,w:32,h:16,d:22.5,prov:`measured`}],prov:{w:`measured`,d:`measured`,h:`measured`,pos:`derived`},provenance:`measured`,source:[`kitchen_7.jpg`,`kitchen_5.jpg`],notes:`32.0 W; drawers 6.0/6.0/16.0. y0/y1 are the drawer-face stack measured bottom-up as local z within the unit, re-used here as the "y" (stack) axis per the openable schema.`}),n({id:`kit_base_right`,room:`kitchen`,name:`Base unit right of drawer stack`,type:`baseUnit`,bbox:[408.5,302.6,431,322.4],facing:`W`,z0:0,h:32,layer:`builtin`,material:t(e.cream,e.cream,e.granite,e.copper),details:{plinth:3.9,shutters:1,shelfH:12.9,lowerH:21.5},interiorDims:[{label:`Upper compartment`,w:19.8,h:12.9,d:22.5,prov:`measured`},{label:`Lower compartment`,w:19.8,h:21.5,d:22.5,prov:`measured`}],prov:{w:`measured`,d:`measured`,h:`measured`,pos:`derived`},provenance:`measured`,source:[`kitchen_7.jpg`],notes:`19.8 W (stack + unit = 52.2 printed).`}),n({id:`kit_sink_base`,room:`kitchen`,name:`Under-sink cabinet (incl. corner)`,type:`baseUnit`,bbox:[367.2,325.4,407.8,347.9],facing:`N`,z0:0,h:32,layer:`builtin`,material:t(e.cream,e.cream,e.granite,e.copper),details:{plinth:3.9,shutters:2,cabinetW:38.4,cabinetH:32,internalD:22.5},interiorDims:[{label:`Under-sink cabinet`,w:38.4,h:32,d:22.5,prov:`measured`}],prov:{w:`measured`,d:`measured`,h:`measured`,pos:`derived`},provenance:`measured`,source:[`kitchen_9.jpg`,`kitchen_5.jpg`],notes:`40.6 run from the utility-door end (cabinet 38.4) + 23.2 blind corner = 63.8 printed (kitchen_3, kitchen_9).`}),n({id:`kit_sink`,room:`kitchen`,name:`Stainless sink (double bowl + drainboard)`,type:`sink`,bbox:[371,328,405,344],facing:`N`,z0:26,h:7.7,layer:`structure`,material:t(e.steel),details:{bowls:2,drainboard:!0,tap:`tall swan-neck pull-out`},prov:{w:`inferred`,d:`inferred`,h:`inferred`,pos:`derived`},provenance:`inferred`,source:[`kitchen_9.jpg`,`kitchen_10.jpg`],notes:`Bowl count conflicts (1+drainboard in kitchen_1/3/6; 2 in kitchen_9/10). Size assumed. Provided by the builder.`}),n({id:`kit_hob`,room:`kitchen`,name:`4-burner hob`,type:`appliance`,bbox:[410,276.6,428,296.6],facing:`W`,z0:33.4,h:1.5,layer:`builtin`,material:t(e.black),details:{burners:4},prov:{w:`inferred`,d:`inferred`,h:`inferred`,pos:`derived`},provenance:`inferred`,source:[`kitchen_1.jpg`],notes:`Centred on the 32.0 drawer stack. Built into the counter by the interior company (not a buyer-supplied loose appliance like the fridge/microwave) — builtin.`}),n({id:`kit_chimney`,room:`kitchen`,name:`Slant chimney hood + duct cover`,type:`appliance`,bbox:[416,268.6,431,304.6],facing:`W`,z0:62,h:23,layer:`builtin`,material:t(e.black,e.black,e.steel),details:{style:`slant`,ductCoverTo:88.6,ledge:`wood-look`},prov:{w:`inferred`,d:`inferred`,h:`inferred`,pos:`derived`},provenance:`inferred`,source:[`kitchen_1.jpg`],notes:`Width 36 assumed (gap between overhead groups = 36.6). Fixed interior-company fitting — builtin.`}),n({id:`kit_overhead_left`,room:`kitchen`,name:`Overhead units N of chimney`,type:`wallUnit`,bbox:[418.5,217.8,431,267.9],facing:`W`,z0:61.1,h:24,layer:`builtin`,material:t(e.cream,e.cream,e.cream,e.copper),details:{sections:[{w:12.7},{w:10},{w:12.5},{w:14.9}],shelfH:[11,11.2,11.5],shelfT:1.2},interiorDims:[{label:`Section 1`,w:12.7,h:26.3,d:12,prov:`measured`},{label:`Section 2`,w:10,h:26.3,d:12,prov:`measured`},{label:`Section 3`,w:12.5,h:26.3,d:12,prov:`measured`},{label:`Section 4`,w:14.9,h:26.3,d:12,prov:`measured`}],prov:{w:`measured`,d:`inferred`,h:`measured`,pos:`derived`},provenance:`measured`,source:[`kitchen_7.jpg`,`kitchen_8.jpg`],notes:`Corner 12.5, then shutters 10.0 and 12.5 and a black glass shutter 14.9; 24.0 H.`}),n({id:`kit_overhead_right`,room:`kitchen`,name:`Overhead units S of chimney (glass + purifier bay + cream)`,type:`wallUnit`,bbox:[418.5,304.5,431,347.9],facing:`W`,z0:61.1,h:24,layer:`builtin`,material:t(e.cream,e.cream,e.cream,e.copper),details:{sections:[{w:15,type:`glass`,frame:e.glass},{w:5.8,type:`open`,note:`purifier bay (12.5 also printed)`},{w:22.6,type:`cream`}],shelfH:11.2},interiorDims:[{label:`Glass section`,w:15,h:26.3,d:12,prov:`measured`},{label:`Cream section`,w:22.6,h:26.3,d:12,prov:`measured`}],prov:{w:`measured`,d:`inferred`,h:`measured`,pos:`derived`},provenance:`measured`,source:[`kitchen_5.jpg`,`kitchen_7.jpg`],notes:`43.4 W x 24.0 H: black glass shutter 15.0, then two shutters hiding the wall RO purifier (26.3 W x 12.5 D x 22.6 H).`}),n({id:`kit_shelfbox_left`,room:`kitchen`,name:`Open shelf box (wood) N of chimney`,type:`shelf`,bbox:[425,217.8,431,267.9],facing:`W`,z0:53.7,h:7.4,layer:`builtin`,material:t(e.wood),details:{innerH:6,returnW:5.3},prov:{w:`measured`,d:`measured`,h:`measured`,pos:`derived`},provenance:`measured`,source:[`kitchen_7.jpg`],notes:`Ends in line with the overhead cabinets, as the owner confirmed (the drawing prints 54.7 overall, 4.6 more) × 7.4 × 6.0; 20.3 above counter.`}),n({id:`kit_shelfbox_right`,room:`kitchen`,name:`Open shelf box (wood) S of chimney`,type:`shelf`,bbox:[425,304.5,431,347.9],facing:`W`,z0:53.7,h:7.4,layer:`builtin`,material:t(e.wood),details:{innerH:6,returnW:5.3,gasLine:`yellow line to switch plate`},prov:{w:`measured`,d:`measured`,h:`measured`,pos:`derived`},provenance:`measured`,source:[`kitchen_5.jpg`,`kitchen_7.jpg`],notes:`43.4 × 7.4 × 6.0.`}),n({id:`kit_dado_hob`,room:`kitchen`,name:`Splashback tiles — hob wall`,type:`wallPanel`,bbox:[430.8,217.8,431,347.9],facing:`W`,z0:33.4,h:27.7,layer:`builtin`,material:t(e.white),details:{tile:`white small square`},prov:{w:`measured`,d:`inferred`,h:`measured`,pos:`derived`},provenance:`measured`,source:[`kitchen_8.jpg`],notes:`27.7 counter to overhead underside.`}),n({id:`kit_dado_sink`,room:`kitchen`,name:`Splashback tiles — sink wall`,type:`wallPanel`,bbox:[367.2,347.7,431,347.9],facing:`N`,z0:33.4,h:27.7,layer:`builtin`,material:t(e.white),details:{tile:`white small square`},prov:{w:`measured`,d:`inferred`,h:`measured`,pos:`derived`},provenance:`derived`,source:[`kitchen_3.jpg`],notes:``}),n({id:`kit_loft_hob`,room:`kitchen`,name:`Loft — hob wall (7 shutters)`,type:`loft`,bbox:[411.5,241.7,431,347.9],facing:`W`,z0:85.1,h:29.4,layer:`builtin`,material:t(e.cream,e.cream,e.cream,e.black),details:{shutters:7,handleStyle:`small knob`},prov:{w:`measured`,d:`inferred`,h:`measured`,pos:`derived`},provenance:`measured`,source:[`kitchen_7.jpg`],notes:`106.2 long from the sink wall, 29.4 H, seven shutters, rose gold knobs.`}),n({id:`kit_loft_fridgewall`,room:`kitchen`,name:`Loft — fridge wall`,type:`loft`,bbox:[330.1,217.8,411.5,241.7],facing:`S`,z0:85.1,h:29.4,layer:`builtin`,material:t(e.cream,e.cream,e.cream,e.black),details:{shutters:6},prov:{w:`measured`,d:`inferred`,h:`measured`,pos:`derived`},provenance:`measured`,source:[`kitchen_7.jpg`,`kitchen_8.jpg`],notes:`81.4 W x 23.9 D x 29.4 H, six shutters, rose gold knobs.`}),n({id:`kit_tallunit`,room:`kitchen`,name:`Tall unit with microwave niche`,type:`tallUnit`,bbox:[360.5,217.8,384.1,240.3],facing:`S`,z0:0,h:85.1,layer:`builtin`,material:t(e.cream,e.cream,e.cream,e.copper),details:{plinth:3.9,internalW:22.2,stackBottomUp:[{type:`openShelves`,label:`rmvl`,h:14.3,shelves:[7.2,7.1]},{type:`drawer`,w:23.6,h:11.3,gap:2.9},{type:`niche`,w:22.2,h:15,socket:`15 amps`,contains:`microwave`},{type:`doors`,h:38.3,compartments:[17.2,21.1]}],extraPrinted:[17.3,10.7]},interiorDims:[{label:`Open shelves (rmvl, not behind a door)`,w:22.2,h:14.3,d:22.5,prov:`measured`},{label:`Door compartment 1 (17.2H)`,w:23.6,h:17.2,d:22.5,prov:`measured`},{label:`Door compartment 2 (21.1H)`,w:23.6,h:21.1,d:22.5,prov:`measured`}],prov:{w:`measured`,d:`measured`,h:`measured`,pos:`derived`},provenance:`measured`,source:[`kitchen_7.jpg`,`kitchen_8.jpg`],notes:`23.6 W x 85.1 H: plinth 3.9, two shutters, microwave niche 22.2 W x 15.4 H, two upper shutters (compartments 18.0 and 17.2). Rose gold G profile above and below the niche.`}),n({id:`kit_microwave`,room:`kitchen`,name:`Microwave (IFB)`,type:`appliance`,bbox:[362.2,220,382.2,238],facing:`S`,z0:32.8,h:12,layer:`loose`,material:t(e.black,e.black,e.steel),details:{},prov:{w:`inferred`,d:`inferred`,h:`inferred`,pos:`derived`},provenance:`inferred`,source:[`kitchen_2.jpg`],notes:`Stock model in the 22.2 × 15.0 niche. Buyer-supplied appliance — loose layer.`}),n({id:`kit_fridge`,room:`kitchen`,name:`Fridge (LG double door, by client)`,type:`appliance`,bbox:[331.2,218.8,359.2,246.8],facing:`S`,z0:0,h:70,layer:`loose`,material:t(`#4A4D52`),details:{doors:2,byClient:!0,recessW:30.4},prov:{w:`inferred`,d:`inferred`,h:`inferred`,pos:`measured`},provenance:`inferred`,source:[`kitchen_1.jpg`,`kitchen_8.jpg`],notes:`Free-standing in the 30.4" recess between the entry-wall stub and the tall unit. Explicitly client-supplied (details.byClient:true) — loose layer.`}),n({id:`kit_base_fridgewall`,room:`kitchen`,name:`Base unit beside tall unit ("Seperate shutters")`,type:`baseUnit`,bbox:[384.1,217.8,407.4,240.3],facing:`S`,z0:0,h:32,layer:`builtin`,material:t(e.cream,e.cream,e.granite,e.copper),details:{plinth:3.9,shutters:1,label:`Seperate shutters`},interiorDims:[{label:`Compartment`,w:23.3,h:29.5,d:22.5,prov:`measured`}],prov:{w:`measured`,d:`measured`,h:`measured`,pos:`derived`},provenance:`measured`,source:[`kitchen_8.jpg`,`kitchen_10.jpg`],notes:`23.3 W, two separate shutters (11.3 and 10.7).`}),n({id:`utl_sinkbase`,room:`utility`,name:`Utility sink base unit`,type:`baseUnit`,bbox:[365.8,353.9,404.3,376.4],facing:`S`,z0:0,h:32,layer:`builtin`,material:t(e.cream,e.cream,e.granite,e.copper),details:{legs:4,shutters:2,internalW:37.1,internalH:26.6,handleStyle:`copper knob`,counterDepth:25},interiorDims:[{label:`Cabinet interior`,w:37.1,h:26.6,d:22.5,prov:`measured`}],prov:{w:`measured`,d:`measured`,h:`measured`,pos:`measured`},provenance:`measured`,source:[`utility_5.jpg`,`utility_6.jpg`],notes:`Door frame, sink unit 38.5, then washing-machine bay 26.6 in the NE corner: 371.8 + 38.5 + 26.6 = 436.9 (utility_1, utility_8).`}),n({id:`utl_counter`,room:`utility`,name:`Utility counter (black stone)`,type:`counter`,bbox:[365.8,353.9,404.3,378.9],facing:`S`,z0:32,h:1.2,layer:`builtin`,material:t(e.granite),details:{},prov:{w:`measured`,d:`measured`,h:`inferred`,pos:`measured`},provenance:`measured`,source:[`utility_5.jpg`],notes:`37.7 red sill-level run; depth 25.0.`}),n({id:`utl_sink`,room:`utility`,name:`Utility sink (small single bowl)`,type:`sink`,bbox:[375,358,395,372],facing:`S`,z0:26.2,h:7.3,layer:`builtin`,material:t(e.steel),details:{tap:`tall swan-neck`},prov:{w:`inferred`,d:`inferred`,h:`inferred`,pos:`derived`},provenance:`inferred`,source:[`utility_1.jpg`],notes:``}),n({id:`utl_wm_platform`,room:`utility`,name:`Washing-machine platform`,type:`counter`,bbox:[404.3,353.9,430.9,378.9],facing:`S`,z0:29,h:7.4,layer:`builtin`,material:t(e.white,e.white,`#C9C9C6`),details:{apron:7.4,topHeight:36.4},prov:{w:`measured`,d:`measured`,h:`measured`,pos:`derived`},provenance:`measured`,source:[`utility_5.jpg`,`utility_6.jpg`],notes:`26.6 W x 25.0 D, top at 36.4 with a 7.4 apron. Wood laminate lid lifts up for the top-load washing machine.`}),n({id:`utl_wm`,room:`utility`,name:`Washing machine`,type:`appliance`,bbox:[405.6,354.6,429.6,378.6],facing:`S`,z0:0,h:28,layer:`loose`,material:t(`#8E9094`),details:{type:`top-load (render); height limited by 29.0 platform underside`},prov:{w:`inferred`,d:`inferred`,h:`inferred`,pos:`derived`},provenance:`inferred`,source:[`utility_1.jpg`],notes:`Buyer-supplied appliance — loose layer.`}),n({id:`utl_wallcab_end`,room:`utility`,name:`Wall cabinet — end wall (E)`,type:`wallUnit`,bbox:[419.5,353.9,431,390.9],facing:`W`,z0:61.9,h:22.8,layer:`builtin`,material:t(e.cream,e.cream,e.cream,e.black),details:{compartments:[{w:21.4,splits:[10.3,10.3]},{w:13.5,splits:[14.6,6]}],shutters:2},interiorDims:[{label:`Left compartment (split 10.3/10.3)`,w:21.4,h:20.6,d:11.5,prov:`measured`},{label:`Right compartment (split 14.6/6.0)`,w:13.5,h:20.6,d:11.5,prov:`measured`}],prov:{w:`measured`,d:`measured`,h:`measured`,pos:`derived`},provenance:`measured`,source:[`utility_6.jpg`,`utility_7.jpg`],notes:`37.0 W × 22.8 H × 11.5 D; underside 25.5 above platform top (36.4).`}),n({id:`utl_gasmeter`,room:`utility`,name:`Gas meter + yellow pipe`,type:`appliance`,bbox:[421,402,429,412],facing:`W`,z0:76,h:8,layer:`structure`,material:t(`#2f6db3`,`#2f6db3`,e.led),details:{pipe:`yellow, along end wall at ceiling`},prov:{w:`inferred`,d:`inferred`,h:`inferred`,pos:`inferred`},provenance:`inferred`,source:[`utility_3.jpg`],notes:`Utility-provider fitting, not interior-company built-in and not a buyer appliance either. Round-6 fix: layer changed loose->structure (a fixed gas-utility fitting is not a toggleable/removable appliance like a washing machine — it rendered correctly but was invisible by default since state.furniture defaults false, which spec/85 misread as a missing-geometry bug) and body colour corrected '#8A8A8A' grey -> '#2f6db3' (spec/73's own recorded gas-meter-blue hex, confirmed against the blue box in Utility_Kitchen_FirePipe_GasPipe.png — the prior grey never matched either source).`}),n({id:`cb_vanity`,room:`toilet11`,name:`Vanity cabinet`,type:`vanity`,bbox:[227,399.7,256,420.7],facing:`N`,z0:0,h:31.5,layer:`builtin`,material:t(e.cream,e.cream,e.granite,e.black),details:{legs:4,woodBand:3,shutters:2,carcassD:19.3,shelves:[{side:`L`,fromTop:15,toBottom:11},{side:`R`,w:17.9,d:6}],basin:`white rectangular inset`,mixer:`chrome centre-set`},interiorDims:[{label:`Left shelf`,w:29,h:15,d:19.3,prov:`inferred`},{label:`Right shelf`,w:17.9,h:11,d:6,prov:`inferred`}],prov:{w:`measured`,d:`inferred`,h:`measured`,pos:`inferred`},provenance:`inferred`,source:[`common_bathroom_2.jpg`,`common_bathroom_1.jpg`],notes:`29.0 W × 31.5 H (floor to top); counter depth 21 assumed over 19.3 carcass. S wall W end (plan "top-right corner"). 2 shutters (details.shutters:2) split evenly across the 29.0W carcass.`}),n({id:`cb_mirror`,room:`toilet11`,name:`Mirror (Exisiting in site)`,type:`mirror`,bbox:[227,420.5,256,420.7],facing:`N`,z0:44,h:32,layer:`structure`,material:t(e.mirror),details:{existing:!0},prov:{w:`inferred`,d:`inferred`,h:`inferred`,pos:`inferred`},provenance:`inferred`,source:[`common_bathroom_1.jpg`],notes:`Pre-existing fixture explicitly labelled "Exisiting in site" — provided by the builder.`}),n({id:`cb_wc_ledge`,room:`toilet11`,name:`Concealed-cistern ledge`,type:`ledge`,bbox:[258,412.7,296,420.7],facing:`N`,z0:0,h:42,layer:`structure`,material:t(e.marble,e.marble,e.granite,e.steel),details:{flushPlate:`square chrome`,healthFaucet:!0},prov:{w:`inferred`,d:`inferred`,h:`inferred`,pos:`inferred`},provenance:`inferred`,source:[`common_bathroom_1.jpg`],notes:`White marble cladding, dark stone top. Builder plumbing chase (concealed cistern), present in an empty flat — structure layer.`}),n({id:`cb_wc`,room:`toilet11`,name:`WC (floor-mount)`,type:`wc`,bbox:[274,386.7,290,412.7],facing:`N`,z0:0,h:16,layer:`structure`,material:t(e.white),details:{existing:!0},prov:{w:`inferred`,d:`inferred`,h:`inferred`,pos:`inferred`},provenance:`inferred`,source:[`common_bathroom_1.jpg`,`common_bathroom_3.jpg`],notes:`"Existing in site" sanitary. Builder-provided WC — structure layer.`}),n({id:`cb_shower`,room:`toilet11`,name:`Shower (overhead arm + mixer)`,type:`shower`,bbox:[299,355.3,323,385],facing:`W`,z0:0,h:.2,layer:`structure`,material:t(e.darkTile,e.darkTile,e.steel),details:{fittingsWall:`E`,mixerZ:42,overheadZ:84,zoneOnly:!0},prov:{w:`inferred`,d:`inferred`,h:`inferred`,pos:`inferred`},provenance:`inferred`,source:[`common_bathroom_3.jpg`],notes:`Shower zone NE corner (plan "bottom-left" with N at bottom). Builder plumbing fittings — structure layer.`}),n({id:`gb_vanity`,room:`toilet9`,name:`Vanity (wood open unit L + 2 cream shutters R)`,type:`vanity`,bbox:[255,81,276,147],facing:`E`,z0:0,h:31.5,layer:`builtin`,material:t(e.cream,e.cream,e.granite,e.black),details:{legs:4,apron:3,printedW:66.2,openUnit:{w:26.3,bays:[13,13],finish:e.walnut,side:`S`},shutterCompartment:{w:26.8,sideShelf:{w:17,d:6}},carcassD:19.4,basin:`white, single-lever tall tap`},interiorDims:[{label:`Open unit bay 1 (no door)`,w:13,h:13,d:19.4,prov:`inferred`},{label:`Open unit bay 2 (no door)`,w:13,h:13,d:19.4,prov:`inferred`},{label:`Shutter compartment`,w:26.8,h:26,d:19.4,prov:`inferred`},{label:`Side shelf (in shutter compartment)`,w:17,h:11,d:6,prov:`inferred`}],prov:{w:`measured`,d:`inferred`,h:`measured`,pos:`inferred`},provenance:`inferred`,source:[`guest_bedroom_2.jpg`,`guest_bedroom_1.jpg`],notes:`66.2 printed vs 66.0 wall: clamped to wall (0.2" absorbed). Mirror-image of master vanity. details.openUnit (26.3W, wood, 2 bays) has no door; only shutterCompartment (26.8W) is openable, split into 2 shutters.`}),n({id:`gb_mirror`,room:`toilet9`,name:`Mirror (Existing in site)`,type:`mirror`,bbox:[255,84,255.2,144],facing:`E`,z0:44,h:32,layer:`structure`,material:t(e.mirror),details:{existing:!0},prov:{w:`inferred`,d:`inferred`,h:`inferred`,pos:`inferred`},provenance:`inferred`,source:[`guest_bedroom_1.jpg`],notes:`Pre-existing fixture provided by the builder.`}),n({id:`gb_wc_ledge`,room:`toilet9`,name:`Concealed-cistern ledge`,type:`ledge`,bbox:[277,139,317,147],facing:`N`,z0:0,h:42,layer:`structure`,material:t(e.marble,e.marble,e.granite,e.steel),details:{healthFaucet:!0,niche:!0},prov:{w:`inferred`,d:`inferred`,h:`inferred`,pos:`inferred`},provenance:`inferred`,source:[`guest_bedroom_1.jpg`],notes:`Builder plumbing chase — structure layer.`}),n({id:`gb_wc`,room:`toilet9`,name:`WC (floor-mount)`,type:`wc`,bbox:[288.5,113,304.5,139],facing:`N`,z0:0,h:16,layer:`structure`,material:t(e.white),details:{existing:!0},prov:{w:`inferred`,d:`inferred`,h:`inferred`,pos:`inferred`},provenance:`inferred`,source:[`guest_bedroom_1.jpg`,`guest_bedroom_3.jpg`],notes:`Builder-provided WC — structure layer.`}),n({id:`gb_shower`,room:`toilet9`,name:`Shower (slide-rail hand shower + mixer)`,type:`shower`,bbox:[319.5,81,351,147],facing:`W`,z0:0,h:.2,layer:`structure`,material:t(e.darkTile,e.darkTile,e.steel),details:{fittingsWall:`E`,mixerZ:42,zoneOnly:!0},prov:{w:`inferred`,d:`inferred`,h:`inferred`,pos:`inferred`},provenance:`inferred`,source:[`guest_bedroom_3.jpg`],notes:`Wet area at the E (ventilator) end. Builder plumbing fittings — structure layer.`}),n({id:`mb_vanity`,room:`toilet14`,name:`Vanity (2 cream shutters L + wood open unit R)`,type:`vanity`,bbox:[227,427.7,248,491.7],facing:`E`,z0:0,h:31.6,layer:`builtin`,material:t(e.cream,e.cream,e.granite,e.black),details:{legs:4,carcassH:31.6,apron:3.5,shutterCompartment:{w:38.6,sideShelves:{fromTop:15.1,toBottom:11.1,w:16.9,d:6}},openUnit:{w:23.3,shelf:17.2,finish:e.walnut,side:`N`},carcassD:18.6,basin:`white semi-recessed, single-lever tap`},interiorDims:[{label:`Shutter compartment side shelves`,w:16.9,h:11.1,d:6,prov:`inferred`},{label:`Open unit shelf (no door)`,w:23.3,h:17.2,d:18.6,prov:`inferred`}],prov:{w:`measured`,d:`inferred`,h:`measured`,pos:`inferred`},provenance:`inferred`,source:[`master_bedroom_2.jpg`,`master_bedroom_1.jpg`],notes:`64.0 W on the W wall (master_bedroom_1 looking W, master_bedroom_3 top view, architect plan). Two cream shutters on the door side, wood open unit on the N side.`}),n({id:`mb_mirror`,room:`toilet14`,name:`Mirror (Existing in site)`,type:`mirror`,bbox:[227,431,227.2,488],facing:`E`,z0:46,h:32,layer:`structure`,material:t(e.mirror),details:{existing:!0},prov:{w:`inferred`,d:`inferred`,h:`inferred`,pos:`inferred`},provenance:`inferred`,source:[`master_bedroom_1.jpg`],notes:`Pre-existing fixture provided by the builder.`}),n({id:`mb_wc`,room:`toilet14`,name:`WC (floor-mount, one-piece)`,type:`wc`,bbox:[256,434.7,272,460.7],facing:`S`,z0:0,h:16,layer:`structure`,material:t(e.white),details:{existing:!0,healthFaucet:!0},prov:{w:`inferred`,d:`inferred`,h:`inferred`,pos:`inferred`},provenance:`inferred`,source:[`master_bedroom_1.jpg`,`master_bedroom_3.jpg`],notes:`On the N wall beside the vanity (architect plan, master_bedroom_3).`}),n({id:`mb_shower`,room:`toilet14`,name:`Shower (rain head on bar + hand shower)`,type:`shower`,bbox:[284,426.7,323,492.7],facing:`S`,z0:0,h:.2,layer:`structure`,material:t(e.darkTile,e.darkTile,e.steel),details:{fittingsWall:`W`,mixerZ:42,rainZ:84,zoneOnly:!0},prov:{w:`inferred`,d:`inferred`,h:`inferred`,pos:`inferred`},provenance:`inferred`,source:[`master_bedroom_3.jpg`],notes:`Wet area on the side opposite the vanity (S), W of the door. Builder plumbing fittings — structure layer.`}),n({id:`gbd_wardrobe`,room:`gbd`,name:`Guest wardrobe (8 shutters)`,type:`wardrobe`,bbox:[249,9,410,30],dims:{w:160.3},facing:`S`,z0:0,h:84,layer:`builtin`,material:t(e.cream,e.cream,e.walnut,e.copper),details:{plinth:3.9,bodyH:84,shutters:8,handleGroups:[`pair`,`pair`,`single`,`pair`,`single`],handleStyle:`copper vertical bar + black lock`,lowerBand:`teak`,bays:[{w:39,top:12,hang:38,open:14.6,drawer:{w:36.3,h:11}},{w:39,top:12,hang:38,open:14.6,drawer:{w:36.3,h:11}},{w:19,top:12,hang:51,bottom:14.3},{w:38.6,subColumns:[19.3,19.3],top:12,shelves:[15,15,15],bottom:18.9},{w:19.7,shelves:[15.2,15.2,15.2,15.2,15.2]}]},interiorDims:[{label:`Bay 1 (hanging + open + drawer)`,w:39,h:38,d:21,prov:`measured`},{label:`Bay 2 (hanging + open + drawer)`,w:39,h:38,d:21,prov:`measured`},{label:`Bay 3 (long hanging)`,w:19,h:51,d:21,prov:`measured`},{label:`Bay 4 (shelves, 2 sub-columns)`,w:38.6,h:45,d:21,prov:`measured`},{label:`Bay 5 (5 shelves)`,w:19.7,h:76,d:21,prov:`measured`}],prov:{w:`measured`,d:`measured`,h:`measured`,pos:`derived`},provenance:`measured`,source:[`guest_bedroom_5.jpg`,`guest_bedroom_9.jpg`,`guest_bedroom_10.jpg`],notes:`160.3 W × 21.0 D × 84.0 body on 3.9 plinth. Its end is in line with the bathroom wall corner, as the owner confirmed; the brochure room size leaves 0.7 more than printed, spread over the bays. Ends at the return depth (437 − 21 = 416). 8 shutters over 160.3" grouped per details.handleGroups (pair/pair/single/pair/single) mapped onto the 5 printed bays (39.0/39.0/19.0/38.6/19.7): bay 1 → 2 shutters (s1,s2), bay 2 → 2 shutters (s3,s4), bay 3 → 1 shutter (s5), bay 4 → 2 shutters (s6,s7), bay 5 → 1 shutter (s8); within-bay shutter widths split evenly where a bay carries 2 shutters, since no sub-width is printed. Hinge sides follow the pair-hinged-outward convention from the handle groupings.`}),n({id:`gbd_loft`,room:`gbd`,name:`Guest wardrobe loft (8 shutters)`,type:`loft`,bbox:[249,9,409.65,30],dims:{w:159.6},facing:`S`,z0:84,h:30.5,layer:`builtin`,material:t(e.cream,e.cream,e.cream,e.copper),details:{shutters:8,handleStyle:`round copper knob`},prov:{w:`measured`,d:`measured`,h:`measured`,pos:`derived`},provenance:`measured`,source:[`guest_bedroom_5.jpg`,`guest_bedroom_9.jpg`],notes:`159.6 × 30.5; top 118.4 = ceiling. 8 equal-width shutters assumed (no per-shutter split printed for the loft).`}),n({id:`gbd_return`,room:`gbd`,name:`Guest return wardrobe (2 shutters)`,type:`wardrobe`,bbox:[410,30,431,72.2],facing:`W`,z0:0,h:84,layer:`builtin`,material:t(e.cream,e.cream,e.walnut,e.copper),details:{plinth:3.9,bodyH:84,shutters:2,bays:[{w:22,shelves:[15.2,15.2,15.2,15.2,15.2]},{w:19.7,shelves:[15.2,15.2,15.2,15.2,15.2]}],sidePanel:3.9},interiorDims:[{label:`Bay 1 (5 shelves)`,w:22,h:76,d:21,prov:`measured`},{label:`Bay 2 (5 shelves)`,w:19.7,h:76,d:21,prov:`measured`}],prov:{w:`measured`,d:`measured`,h:`measured`,pos:`derived`},provenance:`measured`,source:[`guest_bedroom_10.jpg`],notes:`42.2 W × 21.0 D on the E wall of Dress 8, starting at the front of the long wardrobe (21.0 + 42.2 across the dress); the corner behind is open to both. Filler strip to the wall.`}),n({id:`gbd_return_loft`,room:`gbd`,name:`Guest return loft`,type:`loft`,bbox:[410,30,431,71.5],facing:`W`,z0:84,h:30.5,layer:`builtin`,material:t(e.cream,e.cream,e.cream,e.copper),details:{shutters:2},prov:{w:`measured`,d:`measured`,h:`measured`,pos:`derived`},provenance:`measured`,source:[`guest_bedroom_10.jpg`],notes:`41.5 × 30.5.`}),n({id:`gbd_dresser`,room:`gbd`,name:`Dresser (2 drawers)`,type:`dresser`,bbox:[223,9,249,30],facing:`S`,z0:0,h:24.3,layer:`builtin`,material:t(e.walnut,e.walnut,e.walnut),details:{drawers:[{h:7.2},{h:12.5}],handleStyle:`recessed pull`},prov:{w:`measured`,d:`inferred`,h:`measured`,pos:`derived`},provenance:`inferred`,source:[`guest_bedroom_5.jpg`,`guest_bedroom_9.jpg`],notes:`26.0 W x 21.0 D x 24.3 H; depth set flush with the wardrobe as the owner asked (the drawing prints 22.4 over the top), two drawers (7.2 and 12.5), next to the wardrobe with no panel between.`}),n({id:`gbd_mirror`,room:`gbd`,name:`Dresser mirror`,type:`mirror`,bbox:[223,9,249,9.8],facing:`S`,z0:24.3,h:59.7,layer:`builtin`,material:t(e.cream,e.mirror),details:{glass:{w:23,h:56.7},roundedTopCorners:!0},prov:{w:`measured`,d:`inferred`,h:`measured`,pos:`derived`},provenance:`measured`,source:[`guest_bedroom_5.jpg`],notes:`26.0 × 59.7 outer. Fixed above the interior-company dresser — builtin (unlike the "Existing in site" bathroom mirrors).`}),n({id:`gbd_ac`,room:`gbd`,name:`Split AC indoor unit`,type:`ac`,bbox:[75,46,83,85],facing:`E`,z0:95,h:12,layer:`loose`,material:t(e.white),details:{},prov:{w:`inferred`,d:`inferred`,h:`inferred`,pos:`inferred`},provenance:`inferred`,source:[`guest_bedroom_6.jpg`],notes:`Above the balcony door, over the AC point drawn in guest_bedroom_6. Buyer-purchased appliance.`}),n({id:`kid_nook_table`,room:`kids`,name:`Study table with 2 drawers`,type:`table`,bbox:[151.1,330.3,173.5,360.7],facing:`W`,z0:26,h:6.8,layer:`builtin`,material:t(e.walnut,e.walnut,e.walnut),details:{topHeight:32.8,drawers:[{w:13,h:5.3},{w:13,h:5.3}],topLabel:22.4,clearUnder:26,handleStyle:`recessed`},prov:{w:`measured`,d:`measured`,h:`derived`,pos:`derived`},provenance:`measured`,source:[`kids_bedroom_2.jpg`,`kids_bedroom_5.jpg`],notes:`30.4 W × 21.7 D, top at 32.8 (last digit uncertain). Fixed interior-company study nook, not loose furniture — builtin.`}),n({id:`kid_nook_backlight`,room:`kids`,name:`LED back-lit backsplash panel`,type:`wallPanel`,bbox:[173.3,330.3,173.5,360.7],facing:`W`,z0:32.8,h:22.4,layer:`builtin`,material:t(e.led,e.white),details:{switchPlate:!0,newPoint:`new point (electrical) at nook right edge`},prov:{w:`measured`,d:`inferred`,h:`measured`,pos:`derived`},provenance:`measured`,source:[`kids_bedroom_1.jpg`,`kids_bedroom_2.jpg`],notes:`24.0 open height.`}),n({id:`kid_overhead`,room:`kids`,name:`Overhead nook storage`,type:`wallUnit`,bbox:[161.5,330.3,173.5,360.7],facing:`W`,z0:55.2,h:28.8,layer:`builtin`,material:t(e.cream,e.cream,e.cream,e.black),details:{bays:[{w:8.7,splits:[12.9,13],shutters:1,tall:!0},{w:19.5,openH:16.9,shutters:2,oakBox:{h:9}}],shutters:3},interiorDims:[{label:`Left bay (tall, split 12.9/13.0)`,w:8.7,h:25.9,d:11.3,prov:`measured`},{label:`Right bay (open shelf + wood box)`,w:19.5,h:16.9,d:11.3,prov:`measured`}],prov:{w:`measured`,d:`measured`,h:`measured`,pos:`derived`},provenance:`measured`,source:[`kids_bedroom_2.jpg`,`kids_bedroom_5.jpg`],notes:`30.4 × 11.3 D × 28.8 H (could be 28.0); bottom = 32.8 + 24.0; top 85.6 leaves 2.3 to loft underside 87.9. details.shutters:3 over 2 printed bays (8.7 + 19.5 = 28.2, close to the 30.4 outer width incl. side panels): s1 is bay 1 single shutter, s2+s3 split bay 2 two shutters evenly.`}),n({id:`kid_wardrobe`,room:`kids`,name:`Kids wardrobe (4 shutters, 2 pairs)`,type:`wardrobe`,bbox:[151.8,360.7,173.5,420.7],facing:`W`,z0:0,h:84,layer:`builtin`,material:t(e.cream,e.cream,e.walnut,e.black),details:{plinth:3.9,bodyH:84,shutters:4,handleStyle:`long black bar`,lowerBand:`teak`,bays:[{w:28.9,top:12,hang:38,drawer:{w:26.1,h:6},shelves:[9.9,9.9],removable:1},{w:28.9,top:12,hang:38,drawer:{w:26.1,h:6},shelves:[9.9,9.9],removable:1}]},interiorDims:[{label:`Bay 1 (hanging + drawer + 2 shelves)`,w:28.9,h:38,d:21,prov:`measured`},{label:`Bay 2 (hanging + drawer + 2 shelves)`,w:28.9,h:38,d:21,prov:`measured`}],prov:{w:`measured`,d:`measured`,h:`measured`,pos:`derived`},provenance:`measured`,source:[`kids_bedroom_2.jpg`,`kids_bedroom_5.jpg`],notes:`60.0 W × 21.0 D × 84.0 body. S end of the E wall. 4 shutters (2 pairs) over the 2 printed bays — each bay gets 2 shutters, hinged outward (pair convention) to match "4 shutters, 2 pairs" in the name.`}),n({id:`kid_loft`,room:`kids`,name:`Kids loft (8 shutters, over door + nook + wardrobe)`,type:`loft`,bbox:[152.5,295.5,173.5,420.7],facing:`W`,z0:84,h:30.5,layer:`builtin`,material:t(e.cream,e.cream,e.cream,e.black),details:{shutters:8,handleStyle:`small black square knob`},prov:{w:`measured`,d:`inferred`,h:`measured`,pos:`derived`},provenance:`measured`,source:[`kids_bedroom_2.jpg`,`kids_bedroom_5.jpg`],notes:`125.2 × 30.5 = full E wall. Depth 21 over door/nook assumed (nook unit is 11.3). 8 equal-width shutters assumed (no per-shutter split printed for the loft).`}),n({id:`kid_ac`,room:`kids`,name:`Split AC indoor unit`,type:`ac`,bbox:[20,295.5,59,303.5],facing:`S`,z0:100,h:12,layer:`loose`,material:t(e.white),details:{},prov:{w:`inferred`,d:`inferred`,h:`inferred`,pos:`inferred`},provenance:`inferred`,source:[`15.Bedroom3_20230128_150251.jpg`],notes:`Model flat Bedroom 3: AC on the wall adjoining the door near the window corner → N wall W end. Buyer-purchased appliance — loose layer.`}),n({id:`mas_wardrobe`,room:`master`,name:`Master wardrobe (4 shutters)`,type:`wardrobe`,bbox:[221,543.7,302,564.7],dims:{w:79.6},facing:`N`,z0:0,h:84,layer:`builtin`,material:t(e.cream,e.cream,e.walnut,e.copper),details:{plinth:3.9,bodyH:84,shutters:4,handleStyle:`copper vertical bar + black lock`,lowerBand:`teak`,carcassSide:e.wenge,bays:[{w:19.5,shelves:[15.2,15.2,15.2,15.2]},{w:39.1,top:12,hang:38,open:15.6,drawer:{w:35.9,h:10}},{w:18.8,top:12,hang:38,smallBays:[7.4,6,9.9],smallBayW:17.4}]},interiorDims:[{label:`Bay 1 (4 shelves)`,w:19.5,h:60.8,d:21,prov:`measured`},{label:`Bay 2 (hanging + open + drawer)`,w:39.1,h:38,d:21,prov:`measured`},{label:`Bay 3 (hanging + small bays)`,w:18.8,h:38,d:21,prov:`measured`}],prov:{w:`measured`,d:`measured`,h:`measured`,pos:`derived`},provenance:`measured`,source:[`master_bedroom_5.jpg`,`master_bedroom_9.jpg`],notes:`79.6 W × 21.0 D × 84.0 body. Its end is in line with the bathroom wall corner, as the owner confirmed; the brochure room size leaves 1.4 more than printed, spread over the bays. S wall of Dress 13, from the return (329 − 21) westward. 4 shutters over 3 printed bays (19.5/39.1/18.8): bay 1 gets 1 shutter (s1), bay 2 gets 2 shutters (s2,s3, the printed centre pair with the drawer), bay 3 gets 1 shutter (s4) — matching "4 shutters" on a 3-bay carcass.`}),n({id:`mas_loft`,room:`master`,name:`Master wardrobe loft (4 shutters)`,type:`loft`,bbox:[221,543.7,301.65,564.7],dims:{w:78.9},facing:`N`,z0:84,h:30.5,layer:`builtin`,material:t(e.cream,e.cream,e.cream,e.copper),details:{shutters:4,handleStyle:`round copper knob`},prov:{w:`measured`,d:`measured`,h:`measured`,pos:`derived`},provenance:`measured`,source:[`master_bedroom_9.jpg`],notes:`78.9 × 30.5.`}),n({id:`mas_return`,room:`master`,name:`Master return wardrobe (2 shutters)`,type:`wardrobe`,bbox:[302,500.8,323,543.7],facing:`W`,z0:0,h:84,layer:`builtin`,material:t(e.cream,e.cream,e.walnut,e.copper),details:{plinth:3.9,bodyH:84,shutters:2,bays:[{w:20.4,top:12,hang:51,bottom:14.3},{w:19.2,shelves:[15.2,15.2,15.2,15.2,15.2]}],sidePanel:3.9},interiorDims:[{label:`Bay 1 (long hanging)`,w:20.4,h:51,d:21,prov:`measured`},{label:`Bay 2 (5 shelves)`,w:19.2,h:76,d:21,prov:`measured`}],prov:{w:`measured`,d:`measured`,h:`measured`,pos:`derived`},provenance:`measured`,source:[`master_bedroom_10.jpg`],notes:`42.9 W (loft 42.2) × 21.0 D on the E wall of Dress 13, from the front of the long wardrobe northward; the corner behind is open to both. Filler strip to the wall.`}),n({id:`mas_return_loft`,room:`master`,name:`Master return loft`,type:`loft`,bbox:[302,501.5,323,543.7],facing:`W`,z0:84,h:30.5,layer:`builtin`,material:t(e.cream,e.cream,e.cream,e.copper),details:{shutters:2},prov:{w:`measured`,d:`measured`,h:`measured`,pos:`derived`},provenance:`measured`,source:[`master_bedroom_10.jpg`],notes:`42.2 × 30.5.`}),n({id:`mas_dresser`,room:`master`,name:`Dresser (2 drawers)`,type:`dresser`,bbox:[195,543.7,221,564.7],facing:`N`,z0:0,h:24.3,layer:`builtin`,material:t(e.walnut,e.walnut,e.walnut),details:{drawers:[{h:7.2},{h:12.5}],handleStyle:`recessed pull`,backPanel:e.wenge},prov:{w:`measured`,d:`inferred`,h:`measured`,pos:`derived`},provenance:`inferred`,source:[`master_bedroom_5.jpg`,`master_bedroom_9.jpg`],notes:`26.0 W x 21.0 D x 24.3 H; depth set flush with the wardrobe as the owner asked (the drawing prints 22.4 over the top), two drawers (7.2 and 12.5), next to the wardrobe with no panel between.`}),n({id:`mas_mirror`,room:`master`,name:`Dresser mirror`,type:`mirror`,bbox:[195,563.9,221,564.7],facing:`N`,z0:24.3,h:59.7,layer:`builtin`,material:t(e.cream,e.mirror),details:{glass:{w:23,h:56.7},roundedTopCorners:!0},prov:{w:`measured`,d:`inferred`,h:`measured`,pos:`derived`},provenance:`measured`,source:[`master_bedroom_5.jpg`],notes:`26.0 × 59.7 outer; glass 23.0 × 56.7. Fixed above the interior-company dresser — builtin.`}),n({id:`gbd_bed`,room:`gbd`,name:`King size bed`,type:`bed`,bbox:[106,67,178,147],facing:`N`,z0:0,h:24,layer:`loose`,material:t(e.walnut,e.walnut,`#E9E6E0`),details:{size:`king`},prov:{w:`inferred`,d:`inferred`,h:`inferred`,pos:`inferred`},provenance:`inferred`,source:[`owner request`],notes:`King, 72 x 78 mattress. Not in the designer drawings; centred between the bedside switches on the S wall.`}),n({id:`kid_bed`,room:`kids`,name:`Queen size bed`,type:`bed`,bbox:[46,340.7,106,420.7],facing:`N`,z0:0,h:24,layer:`loose`,material:t(e.walnut,e.walnut,`#E9E6E0`),details:{size:`queen`},prov:{w:`inferred`,d:`inferred`,h:`inferred`,pos:`inferred`},provenance:`inferred`,source:[`owner request`],notes:`Queen, 60 x 78 mattress. Not in the designer drawings; centred between the bedside switches on the S wall.`}),n({id:`mas_bed`,room:`master`,name:`Bed (platform, grey)`,type:`bed`,bbox:[54,484.7,126,564.7],facing:`N`,z0:0,h:24,layer:`loose`,material:t(`#6E6E70`,`#6E6E70`,`#8C8C8E`),details:{size:`king 72×80 assumed`,headboardWall:`S`},prov:{w:`inferred`,d:`inferred`,h:`inferred`,pos:`inferred`},provenance:`inferred`,source:[`master_bedroom_4.jpg`,`master_bedroom_6.jpg`],notes:`Drawn as a grey platform / white block, not dimensioned; centred between the bedside switches; headboard on the S (wardrobe) wall W of the dresser. Loose movable furniture.`}),n({id:`mas_ac`,room:`master`,name:`Split AC indoor unit`,type:`ac`,bbox:[213,437,221,476],facing:`W`,z0:96,h:12,layer:`loose`,material:t(e.white),details:{},prov:{w:`inferred`,d:`inferred`,h:`inferred`,pos:`inferred`},provenance:`inferred`,source:[`master_bedroom_6.jpg`],notes:`On the bathroom wall by the door, over the AC point drawn in master_bedroom_6. Buyer-purchased appliance.`}),n({id:`kit_overhead_fridgewall`,room:`kitchen`,name:`Overhead units beside tall unit`,type:`wallUnit`,bbox:[384.1,217.8,417.5,230.3],facing:`S`,z0:61.1,h:24,layer:`builtin`,material:t(e.cream,e.cream,e.cream,e.copper),details:{shutters:2},prov:{w:`measured`,d:`inferred`,h:`measured`,pos:`derived`},provenance:`measured`,source:[`kitchen_8.jpg`,`kitchen_2.jpg`],notes:`33.4 W x 24.0 H, two shutters (compartments 19.3 and 12.7).`}),n({id:`liv_curtains`,room:`living`,name:`Curtains (sheer + drapes)`,type:`curtain`,bbox:[75.5,158,81,284],facing:`E`,z0:.5,h:94,layer:`loose`,material:t(`#A89A8E`),details:{},prov:{w:`inferred`,d:`inferred`,h:`inferred`,pos:`inferred`},provenance:`inferred`,source:[`living_dining_3.jpg`,`living_dining_12.jpg`],notes:`Taupe drapes at both ends with a white sheer between.`}),n({id:`liv_sofaart`,room:`living`,name:`Wall art above sofa`,type:`art`,bbox:[118,153,158,154.5],facing:`S`,z0:46,h:32,layer:`loose`,material:t(e.walnut),details:{},prov:{w:`inferred`,d:`inferred`,h:`inferred`,pos:`inferred`},provenance:`inferred`,source:[`living_dining_3.jpg`],notes:``}),n({id:`liv_archart`,room:`living`,name:`Gold metal wall art`,type:`archArt`,bbox:[253,347.6,293,349.1],facing:`N`,z0:58,h:18,layer:`loose`,material:t(e.copper),details:{},prov:{w:`inferred`,d:`inferred`,h:`inferred`,pos:`inferred`},provenance:`inferred`,source:[`living_dining_11.jpg`],notes:``}),n({id:`liv_decor`,room:`living`,name:`TV unit decor`,type:`decor`,bbox:[84,276,179,289],facing:`N`,z0:32,h:66,layer:`loose`,material:t(e.white),details:{},prov:{w:`inferred`,d:`inferred`,h:`inferred`,pos:`inferred`},provenance:`inferred`,source:[`living_dining_11.jpg`],notes:`Vases, planters, rabbit, pampas.`}),n({id:`din_vase`,room:`living`,name:`Counter vase`,type:`decor`,bbox:[313,334,321,342],facing:`N`,z0:33.5,h:18,layer:`loose`,material:t(e.green),details:{},prov:{w:`inferred`,d:`inferred`,h:`inferred`,pos:`inferred`},provenance:`inferred`,source:[`kitchen_3.jpg`],notes:``}),n({id:`foy_decor`,room:`foyer`,name:`Console decor`,type:`decor`,bbox:[374,200,390,210],facing:`N`,z0:36,h:14,layer:`loose`,material:t(e.black),details:{},prov:{w:`inferred`,d:`inferred`,h:`inferred`,pos:`inferred`},provenance:`inferred`,source:[`foyer1.jpg`],notes:``}),n({id:`kid_laptop`,room:`kids`,name:`Laptop`,type:`decor`,bbox:[156,339,166,353],facing:`W`,z0:32.8,h:9,layer:`loose`,material:t(e.steel),details:{},prov:{w:`inferred`,d:`inferred`,h:`inferred`,pos:`inferred`},provenance:`inferred`,source:[`kids_bedroom_1.jpg`],notes:``}),n({id:`gb_glass`,room:`toilet9`,name:`Shower glass partition`,type:`glass`,bbox:[317.5,81,318.5,147],facing:`W`,z0:0,h:78,layer:`structure`,material:t(e.glass),details:{door:`N`},prov:{w:`inferred`,d:`inferred`,h:`inferred`,pos:`inferred`},provenance:`inferred`,source:[`guest_bedroom_3.jpg`],notes:`Glass between dry and wet areas: fixed pane beside the cistern ledge, sliding door on the entrance side. Two panes are drawn in guest_bedroom_3 / guest_bedroom_6; rail and rollers follow the model-flat photo 11.`}),n({id:`mb_glass`,room:`toilet14`,name:`Shower glass partition`,type:`glass`,bbox:[282,426.7,283,492.7],facing:`W`,z0:0,h:78,layer:`structure`,material:t(e.glass),details:{door:`S`},prov:{w:`inferred`,d:`inferred`,h:`inferred`,pos:`inferred`},provenance:`inferred`,source:[`master_bedroom_3.jpg`],notes:`Glass between dry and wet areas: fixed pane beside the cistern ledge, sliding door on the entrance side (master_bedroom_6 draws two panes; rail and rollers follow the model-flat photo 11).`}),n({id:`mb_wc_ledge`,room:`toilet14`,name:`Concealed-cistern ledge`,type:`ledge`,bbox:[248.5,426.7,281,434.7],facing:`S`,z0:0,h:42,layer:`structure`,material:t(e.marble,e.marble,e.granite,e.steel),details:{},prov:{w:`inferred`,d:`inferred`,h:`inferred`,pos:`inferred`},provenance:`inferred`,source:[`master_bedroom_1.jpg`],notes:``}),n({id:`cb_basin`,room:`toilet11`,name:`Wash basin`,type:`sink`,bbox:[231.5,402.7,251.5,416.1],facing:`N`,z0:25.4,h:6.2,layer:`structure`,material:t(e.white),details:{mount:`under-counter`,mixer:`single lever`},prov:{w:`inferred`,d:`inferred`,h:`inferred`,pos:`derived`},provenance:`inferred`,source:[`common_bathroom_3.jpg`,`11.Attached_Bathroom_20230128_150225.jpg`],notes:`Under-counter ceramic basin provided by the builder, shaped after the model flat. Size assumed.`}),n({id:`gb_basin`,room:`toilet9`,name:`Wash basin`,type:`sink`,bbox:[259.6,101,273,121],facing:`E`,z0:25.4,h:6.2,layer:`structure`,material:t(e.white),details:{mount:`under-counter`,mixer:`single lever`},prov:{w:`inferred`,d:`inferred`,h:`inferred`,pos:`derived`},provenance:`inferred`,source:[`guest_bedroom_3.jpg`,`11.Attached_Bathroom_20230128_150225.jpg`],notes:`Under-counter ceramic basin provided by the builder, shaped after the model flat. Size assumed.`}),n({id:`mb_basin`,room:`toilet14`,name:`Wash basin`,type:`sink`,bbox:[231.6,457.7,245,477.7],facing:`E`,z0:25.5,h:6.2,layer:`structure`,material:t(e.white),details:{mount:`under-counter`,mixer:`single lever`},prov:{w:`inferred`,d:`inferred`,h:`inferred`,pos:`derived`},provenance:`inferred`,source:[`master_bedroom_3.jpg`,`11.Attached_Bathroom_20230128_150225.jpg`],notes:`Under-counter ceramic basin provided by the builder, shaped after the model flat. Size assumed.`})],i=6,a=9,o={name:`Adarsh Park Heights — 3 BHK Type D (Block G/H/J/K/L/M)`,units:`inches; x east, y south, z up; origin = outer NW corner of the flat`,areas:{superBuiltUpSqft:1860,superBuiltUpSqm:172.8,carpetSqft:1289,carpetSqm:119.72,provenance:`brochure`},ceilingHeight:{value:114.5,provenance:`derived`,note:`wardrobe 84.0 + loft 30.5 = kitchen tall unit 85.1 + loft 29.4 = 114.5; lofts meet the ceiling`},falseCeiling:{value:109.5,provenance:`derived`,note:`living and foyer: TV wall stack 8.0 + 12.0 + 59.0 + shelf 1.4 + 12.7 + shelf 1.4 + 15.0`},doorHeight:{value:84,provenance:`measured`,note:`kitchen_8 prints 84.0" entry opening height`},wallThickness:{interior:i,exterior:a,provenance:`estimated`},envelope:{x0:0,y0:0,x1:440,y1:573.7,provenance:`derived`},rotationConvention:`rotation = yaw in degrees of the item FRONT: 0 faces south (+y), 90 faces west (-x), 180 faces north (-y), 270 faces east (+x). x,y = footprint centre; w = width as seen from the front; d = depth back→front; elevation = z of the item bottom.`,compass:`architect sheet N = up. Designer living plan: W top / N right / E bottom / S left. master_bedroom_6: S top.`},s=[{id:`balcony15`,name:`Balcony (guest)`,archLabel:`15 BALCONY`,provenance:`brochure`,polygon:[[9,9],[69,9],[69,147],[9,147]],floorFinish:`brown-grey stone tile (render)`,openToSky:!1,ceilingFinish:`slab of the balcony above`,notes:`5'0" × 11'6" legend. West of guest bedroom. Ceiling: slab of the floor above (inferred; the model flat is a single-storey mock-up, so its open sky does not apply).`},{id:`gbd`,name:`Guest bedroom + dress (GBD)`,archLabel:`7 BEDROOM + 8 DRESS`,provenance:`brochure`,polygon:[[75,9],[431,9],[431,75],[249,75],[249,147],[75,147]],floorFinish:`light grey large-format tile, white skirting (designer visual)`,ceilingFinish:`flat plaster`,notes:`Bedroom 7 14'6"×11'6" open to Dress 8 15'2"×5'6" (no wall at north half). Dress 8 = 182" (15'2") to the outer E wall (431). Wardrobe 160.3" on N wall + 42.2" return on E wall require ≥206" of N wall: available 356".`},{id:`toilet9`,name:`Guest bathroom`,archLabel:`9 TOILET`,provenance:`brochure`,polygon:[[255,81],[351,81],[351,147],[255,147]],floorFinish:`dark grey tile; white marble-look walls`,ceilingFinish:`flat plaster`,notes:`8'0"×5'6". SE notch of the guest suite; door in N wall from Dress 8; ventilator on E wall onto notch A.`},{id:`foyer`,name:`Foyer`,archLabel:`1 FOYER`,provenance:`measured`,polygon:[[322,153],[431,153],[431,211.8],[322,211.8]],floorFinish:`grey tile ~24" (designer visual)`,ceilingFinish:`false ceiling with cove, LED`,notes:`Designer 109.0" (E–W, long axis) × 58.8" (N–S); legend 9'0"×5'0". Main door on E wall. W end opens into living at x=322, the line the designer measures both from. ceilingFinish: spec/10 describes the foyer cove/LED explicitly ("Ceiling: grey/dark false ceiling with cream cove and yellow cove light").`},{id:`living`,name:`Living / Dining`,archLabel:`2 LIVING + 4 DINING`,provenance:`measured`,polygon:[[75,153],[322,153],[322,349.3],[179.5,349.3],[179.5,289.5],[75,289.5]],floorFinish:`grey large-format tile (designer visual)`,ceilingFinish:`false ceiling with cove, LED`,notes:`L-shape per living_dining_2: N wall 247.0; west part 104.5 (E–W) × 136.5 (N–S); east part 142.5 × 196.3; jog 59.8. Legend living 20'8"×11'6" (=248×138) matches within 1.5".`},{id:`balcony3`,name:`Balcony (living)`,archLabel:`3 BALCONY`,provenance:`derived`,polygon:[[9,153],[69,153],[69,289.5],[9,289.5]],floorFinish:`brown-grey stone tile (render)`,openToSky:!1,ceilingFinish:`slab of the balcony above`,notes:`Legend 5'0"×11'5" (137). N–S set to 136.5 to align with the measured living west part; 0.5" shorter than legend.`},{id:`kitchen`,name:`Kitchen`,archLabel:`5 KITCHEN`,provenance:`measured`,polygon:[[330.1,217.8],[431,217.8],[431,347.9],[330.1,347.9]],floorFinish:`grey large tiles (designer visual)`,ceilingFinish:`flat plaster`,notes:`N–S 130.1 = hob-wall counter wall-to-corner (kitchen_6/7/8); legend 11'0"=132. E–W 100.9 derived: the 109" foyer line less the 8.1" W wall; brochure says 9'0"=108, but the designer's units only fit 100.9. U counter: hob E wall, sink S wall, fridge/tall unit N wall, entry on W wall. ceilingFinish: spec/40 (06.Kitchen photo) states "no false ceiling in the kitchen".`},{id:`utility`,name:`Utility`,archLabel:`6 UTILITY`,provenance:`brochure`,polygon:[[329,353.9],[431,353.9],[431,413.9],[329,413.9]],floorFinish:`dark grey anti-skid tile`,openToSky:!1,ceilingFinish:`flat plaster (see spec/50 round-6 ambiguity resolution)`,notes:`8'6"×5'0". Door + kitchen window on N wall; exterior sliding window on S wall over AC ledge; gas-meter end wall = E. openToSky flipped to false this round: Utility_Kitchen_FirePipe_GasPipe.png (the reference photo for this exact room) shows a plain flat ceiling overhead (soft, even, continuous — no sky/parapet visible), ruling out the task brief's generic 'open to sky' framing for THIS flat's utility specifically. The S wall's own openings (op_utility_slider, glazed, and op_utility_cable_shutter, a solid white shutter) match the reference's closed sliding window exactly; no parapet/geometry change was needed since the room's walls+openings were already modeled as a normal enclosed room, only the ceiling-generation flag was wrong. Previous 'true' value traced to a model-flat ventilator photo (spec/40) that is not this room; superseded by this room's own reference photo, which is strictly stronger evidence. See spec/50 for the full ambiguity note this supersedes.`},{id:`kids`,name:`Kids bedroom`,archLabel:`10 BEDROOM`,provenance:`derived`,polygon:[[9,295.5],[173.5,295.5],[173.5,420.7],[9,420.7]],floorFinish:`grey tile (designer visual)`,ceilingFinish:`flat plaster`,notes:`N–S 125.2 = door+nook+wardrobe wall (kids_bedroom_2/5); legend 10'6"=126. E–W 164.5 derived: E wall inner face = living jog x 179.5 − 6; legend 13'0"=156 (+8.5", pixel box of sheet supports ~179.5 incl. wall). N wall = living TV wall.`},{id:`toilet11`,name:`Common bathroom`,archLabel:`11 TOILET`,provenance:`derived`,polygon:[[227,355.3],[323,355.3],[323,420.7],[227,420.7]],floorFinish:`dark grey tile; white marble-look walls`,ceilingFinish:`flat plaster`,notes:`8'0"×5'6" legend; N–S 65.4 derived (N face = dining S inner 349.3 + 6; S face aligned with kids S wall 420.7). Door W wall N end from passage.`},{id:`passage`,name:`Passage`,archLabel:`— (unnumbered)`,provenance:`derived`,polygon:[[179.5,349.3],[221,349.3],[221,420.7],[179.5,420.7]],floorFinish:`grey tile`,ceilingFinish:`flat plaster`,notes:`Width 41.5 derived (jog wall 179.5 to toilet-11 W wall 221). Architect estimated 3–5 ft. Arched tan wall "PAINT FROM CLIENT END" is the dining S wall east of this opening.`},{id:`master`,name:`Master bedroom + dress`,archLabel:`12 M. BEDROOM + 13 DRESS`,provenance:`derived`,polygon:[[9,426.7],[221,426.7],[221,498.7],[323,498.7],[323,564.7],[9,564.7]],floorFinish:`dark walnut wood-look plank, oak-tone skirting (designer + model flat)`,ceilingFinish:`flat plaster`,notes:`N–S 138 = legend 11'6". E–W 212 derived (E face = Dress-13 W line 221 from east chain); legend 17'0"=204 (+8", sheet pixels give ~220). Dress 13 8'6"×5'6" open to bedroom. Wardrobe S wall, return E wall of Dress 13, window W wall, door N wall E end.`},{id:`toilet14`,name:`Master bathroom`,archLabel:`14 TOILET`,provenance:`brochure`,polygon:[[227,426.7],[323,426.7],[323,492.7],[227,492.7]],floorFinish:`dark grey tile; white marble-look basin wall`,ceilingFinish:`flat plaster`,notes:`8'0"×5'6". NE notch of master suite; door in S wall at E end (from Dress 13); DUCT outside its E wall N part.`},{id:`duct`,name:`Duct (outside)`,archLabel:`DUCT`,provenance:`estimated`,polygon:[[332,423],[344,423],[344,462],[332,462]],floorFinish:`n/a`,exterior:!0,notes:`Size from sheet pixels only (~1 ft × 3.3 ft).`},{id:`acledge`,name:`AC ledge (outside)`,archLabel:`AC LEDGE`,provenance:`estimated`,polygon:[[344,423],[431,423],[431,462],[344,462]],floorFinish:`n/a`,exterior:!0,notes:`Depth from sheet pixels only (~3.3 ft).`}],c=[{id:`op_main_door`,type:`door`,rooms:[`foyer`,`outside`],axis:`y`,x:435.5,y:174.5,width:39.4,height:84,sill:0,hinge:`N`,swingInto:`foyer`,leaf:{type:`single`,thickness:1.5,hinge:`N`,swing:`foyer`},provenance:`inferred`,notes:`E wall of foyer, N end, hinged N. foyer4 (top view), foyer1 and the architect plan all put the leaf N of the bench. Width ~1000 mm from model-flat photo 01.`},{id:`op_foyer_living`,type:`opening`,rooms:[`foyer`,`living`],axis:`y`,x:322,y:182.4,width:58.8,height:114.5,sill:0,leaf:{type:`none`,thickness:0},provenance:`measured`,notes:`Full foyer width and height: ceiling runs through (model-flat photo 01, foyer1).`},{id:`op_kitchen_entry`,type:`opening`,rooms:[`kitchen`,`living`],axis:`y`,x:326.05,y:286.9,width:77,height:84,sill:0,leaf:{type:`none`,thickness:0},provenance:`derived`,notes:`Kitchen W wall between N stub 30.6 (= pooja back / fridge recess) and S stub 23.7 (breakfast-counter stub, kitchen_5). Height 84.0 printed (kitchen_8). Model flat: 1800–2000 mm.`},{id:`op_kitchen_utility_door`,type:`door`,rooms:[`kitchen`,`utility`],axis:`x`,x:348.5,y:350.9,width:34.6,height:84,sill:0,hinge:`W`,swingInto:`utility`,leaf:{type:`single`,thickness:1.5,hinge:`W`,swing:`utility`},provenance:`derived`,notes:`S wall W end; the 63.8 sink counter ends at x=367.2, the door frame starts there (kitchen_3).`},{id:`op_kitchen_window`,type:`window`,rooms:[`kitchen`,`utility`],axis:`x`,x:393,y:350.9,width:38,height:38,sill:44.5,leaf:{type:`none`,thickness:1.5},provenance:`measured`,notes:`Scaled off kitchen_3 against the printed 63.8 counter run: x 374-412, head level with the door.`},{id:`op_gbd_door`,type:`door`,rooms:[`gbd`,`living`],axis:`x`,x:231,y:150,width:34,height:84,sill:0,hinge:`E`,swingInto:`gbd`,leaf:{type:`single`,thickness:1.5,hinge:`E`,swing:`gbd`},provenance:`inferred`,notes:`S wall, tight against the guest-bathroom wall, hinged E (cross-checked against the architect plan pixels and spec/71 reference geometry); guest_bedroom_6.`},{id:`op_toilet9_door`,type:`door`,rooms:[`toilet9`,`gbd`],axis:`x`,x:298,y:78,width:29,height:84,sill:0,hinge:`E`,swingInto:`toilet9`,leaf:{type:`single`,thickness:1.5,hinge:`E`,swing:`toilet9`},provenance:`inferred`,notes:`N wall between vanity and glass partition, hinged E (cross-checked against the architect plan pixels and spec/71 reference geometry); guest_bedroom_3.`},{id:`op_toilet9_vent`,type:`window`,rooms:[`toilet9`,`outside`],axis:`y`,x:355.5,y:96,width:22,height:30,sill:54,leaf:{type:`none`,thickness:1.5},provenance:`inferred`,notes:`E wall, N part (guest_bedroom_3, reference geometry).`},{id:`op_balcony15_slider`,type:`sliding`,rooms:[`gbd`,`balcony15`],axis:`y`,x:72,y:78,width:95,height:84,sill:0,leaf:{type:`sliding2`,thickness:1.5},provenance:`inferred`,notes:`Full-height 2-panel slider; plan scales to 95 wide (cross-checked against the architect plan pixels and spec/71 reference geometry).`},{id:`op_balcony3_slider`,type:`sliding`,rooms:[`living`,`balcony3`],axis:`y`,x:72,y:221.3,width:94,height:84,sill:0,leaf:{type:`sliding2`,thickness:1.5},provenance:`inferred`,notes:`Full-height 2-panel slider; plan scales to 94 wide (cross-checked against the architect plan pixels and spec/71 reference geometry).`},{id:`op_kids_door`,type:`door`,rooms:[`kids`,`living`],axis:`y`,x:176.5,y:312.9,width:34.8,height:84,sill:0,hinge:`N`,swingInto:`kids`,leaf:{type:`single`,thickness:1.5,hinge:`N`,swing:`kids`},provenance:`derived`,notes:`E wall N end: 125.2 − 30.4 nook − 60.0 wardrobe = 34.8 (incl. frame). Architect: NE corner.`},{id:`op_kids_window`,type:`window`,rooms:[`kids`,`outside`],axis:`y`,x:4.5,y:359,width:71,height:53,sill:30,leaf:{type:`none`,thickness:1.5},provenance:`inferred`,notes:`W exterior wall, centred (kids_bedroom_3); size from model flat ≈1800×1200, sill 900–1000.`},{id:`op_toilet11_door`,type:`door`,rooms:[`toilet11`,`passage`],axis:`y`,x:224,y:372,width:30,height:84,sill:0,hinge:`N`,swingInto:`toilet11`,leaf:{type:`single`,thickness:1.5,hinge:`N`,swing:`toilet11`},provenance:`inferred`,notes:`W wall N end, hinged NW (architect; common_bathroom_3 door on short wall).`},{id:`op_toilet11_vent`,type:`window`,rooms:[`toilet11`,`utility`],axis:`y`,x:326,y:397,width:24,height:34,sill:46,leaf:{type:`none`,thickness:1.5},provenance:`inferred`,notes:`Louvered ventilator between common bath and utility (architect marks; utility_1 left wall).`},{id:`op_master_door`,type:`door`,rooms:[`master`,`passage`],axis:`x`,x:199.5,y:423.7,width:36,height:84,sill:0,hinge:`E`,swingInto:`master`,leaf:{type:`single`,thickness:1.5,hinge:`E`,swing:`master`},provenance:`inferred`,notes:`N wall E end, hinged E, swings S (architect + master_bedroom_6).`},{id:`op_master_window`,type:`window`,rooms:[`master`,`outside`],axis:`y`,x:4.5,y:496,width:94,height:53,sill:30,leaf:{type:`none`,thickness:1.5},provenance:`inferred`,notes:`W exterior wall; plan scales to 94 wide (cross-checked against the architect plan pixels and spec/71 reference geometry).`},{id:`op_toilet14_door`,type:`door`,rooms:[`toilet14`,`master`],axis:`x`,x:264,y:495.7,width:30,height:84,sill:0,hinge:`E`,swingInto:`toilet14`,leaf:{type:`single`,thickness:1.5,hinge:`E`,swing:`toilet14`},provenance:`inferred`,notes:`S wall beside the vanity, hinged E (cross-checked against the architect plan pixels and spec/71 reference geometry); master_bedroom_1/3.`},{id:`op_toilet14_vent`,type:`window`,rooms:[`toilet14`,`outside`],axis:`y`,x:327.5,y:481,width:20,height:30,sill:54,leaf:{type:`none`,thickness:1.5},provenance:`inferred`,notes:`E wall S part (architect ventilator marks).`},{id:`op_utility_slider`,type:`sliding`,rooms:[`utility`,`outside`],axis:`x`,x:391,y:418.4,width:66,height:48,sill:42,leaf:{type:`sliding2`,thickness:1.5},provenance:`inferred`,notes:`Large 2-pane window, scaled off utility_4.`},{id:`op_utility_cable_shutter`,type:`shutter`,rooms:[`utility`,`outside`],axis:`x`,x:340.8,y:418.4,width:21.6,height:30,sill:54,leaf:{type:`none`,thickness:1.5},provenance:`inferred`,notes:`Solid white hinged shutter for cable management, not a window (owner). Scaled off utility_7: about 6 in from the big window, up to the W corner, handle on the window side. Recess behind it is not drawn: inferred.`},{id:`op_passage_dining`,type:`opening`,rooms:[`living`,`passage`],axis:`x`,x:200.25,y:349.3,width:41.5,height:114.5,sill:0,leaf:{type:`none`,thickness:0},provenance:`derived`,notes:`Dining S edge opens into the passage at full height (living_dining_12, model-flat photos 03/04).`}];function l(e,t,n){let r=!1;for(let i=0,a=n.length-1;i<n.length;a=i++){let[o,s]=n[i],[c,l]=n[a];s>t!=l>t&&e<(c-o)*(t-s)/(l-s)+o&&(r=!r)}return r}function u(e,t){return s.find(n=>!n.exterior&&l(e,t,n.polygon))}function d(){let e=new Set,t=new Set;s.forEach(n=>n.polygon.forEach(([n,r])=>{e.add(n),t.add(r)}));let n=[...e].sort((e,t)=>e-t),r=[...t].sort((e,t)=>e-t),i=new Map;for(let e of s){if(e.exterior)continue;let t=e.polygon,s=t.length;for(let c=0;c<s;c++){let[l,d]=t[c],[f,p]=t[(c+1)%s],m=d===p,h=Math.sign(f-l),g=Math.sign(p-d),_=-h,v=(m?n:r).filter(e=>e>Math.min(l,f,d,p)&&e<Math.max(m?f:p,m?l:d)),y=m?Math.min(l,f):Math.min(d,p),b=m?Math.max(l,f):Math.max(d,p),x=[y,...v.filter(e=>e>y&&e<b),b],S=[];for(let e=0;e<x.length-1;e++){let t=x[e],n=x[e+1],r=(t+n)/2,i=e=>m?u(r,d+_*e):u(l+g*e,r);if(i(.05))continue;let o=null,s=a;for(let e=1;e<90&&!o;e++)o=i(e/10+.05),o&&(s=e/10);let c=!o,f=S[S.length-1];f&&f.b===t&&f.exterior===c&&f.other?.id===o?.id?f.b=n:S.push({a:t,b:n,exterior:c,other:o,gap:s})}for(let t of S){let n=t.gap,r,a,s,c;m?(r=t.a,s=t.b,a=_>0?d:d-n,c=_>0?d+n:d):(a=t.a,c=t.b,r=g>0?l:l-n,s=g>0?l+n:l);let u=[r,a,s,c].map(e=>e.toFixed(1)).join(`,`),f=[e.id,t.other?.id].filter(Boolean),p;if(t.exterior&&(p=g>0?`E`:g<0?`W`:_>0?`S`:`N`),i.has(u)){let e=i.get(u);f.forEach(t=>{e.rooms.includes(t)||e.rooms.push(t)})}else i.set(u,{id:`w`+(i.size+1),x0:r,y0:a,x1:s,y1:c,thickness:n,exterior:t.exterior,...p?{exteriorFace:p}:{},rooms:f,height:o.ceilingHeight.value,provenance:`derived`})}}}return[...i.values()]}var f={S:0,W:90,N:180,E:270};function p(e){return e.map(e=>{let[t,n,r,i]=e.bbox,a=r-t,o=i-n,s=e.facing||`S`,c=s===`N`||s===`S`,l=e.w??(c?a:o),u=e.d??(c?o:a),{bbox:d,facing:p,z0:m,...h}=e;return{...h,x:(t+r)/2,y:(n+i)/2,rotation:f[s],facing:s,w:+l.toFixed(2),d:+u.toFixed(2),h:e.h,elevation:m??0,bbox:[t,n,r,i]}})}var m={meta:o,rooms:s,walls:d(),openings:c,furniture:p(r),helpers:{pointInPoly:l}},h=[`ftin`,`in`,`mm`],g={ftin:`ft-in`,in:`inches`,mm:`mm`};function _(e){let t=e<0?-1:1,n=Math.round(Math.abs(e)*2)/2,r=Math.floor(n/12);return{sign:t,feet:r,rem:n-r*12}}function v(e,t){if(e==null||Number.isNaN(e))return`—`;switch(t){case`in`:return`${e.toFixed(1)}"`;case`mm`:return`${Math.round(e*25.4)} mm`;default:{let{sign:t,feet:n,rem:r}=_(e),i=Math.floor(r),a=r-i>=.5-1e-9&&r-i<1-1e-9?`${i}\u00BD`:`${i}`,o=t<0?`-`:``;return n===0?`${o}${a}"`:`${o}${n}'${a}"`}}}function y(e,t,n,r){return`${v(e,r)} × ${v(t,r)} × ${v(n,r)}`}var b={teak:{code:`734 TD`,name:`Clorofilla Teak`,kind:`Fine Touch wood laminate`,pal:`wood`},hgl:{code:`105 HGL`,name:`Pale Shadow`,kind:`Fine Touch high-gloss laminate`,pal:`cream`},zm:{code:`105 ZM`,name:`Pale Shadow`,kind:`Matt laminate`,pal:`creamMatt`},coffee:{code:`L129`,name:`Cold Coffee`,kind:`Light gloss finish`,pal:`coffee`},mr856:{code:`5G MR-856`,name:``,kind:`Glossy laminate`,pal:`kcream`,note:`The sheet lists MR-856 and MR-887 for the kitchen without saying which goes where. Shown here: MR-856 below, MR-887 above.`},mr887:{code:`5G MR-887`,name:``,kind:`Glossy laminate`,pal:`ivory`},white:{code:``,name:`Standard off white`,kind:`Inside laminate`,pal:`carcass`},linenG:{code:`7415 SF`,name:``,kind:`Inside laminate, grey linen`,pal:`linenGrey`},linenB:{code:`1111 SF`,name:``,kind:`Inside laminate, beige linen`,pal:`linenBeige`},ibiza:{code:`IBIZA 739`,name:``,kind:`Seat fabric, rust brown`,pal:`tan`},galaxy:{code:``,name:`Galaxy Black`,kind:`Granite, 40 mm nosing`,pal:`granite`},granite:{code:``,name:`Black granite`,kind:`Counter by owner`,pal:`granite`,status:`client`},bar12:{code:``,name:`12" rose gold handle`,kind:`Handle`,pal:`copper`},gprof:{code:``,name:`Rose gold G profile`,kind:`Handle`,pal:`copper`},knob:{code:``,name:`Rose gold knob`,kind:`Handle`,pal:`copper`},cut:{code:``,name:`Cut handle`,kind:`Slot cut in the shutter, no hardware`},ext:{code:``,name:`5 mm shutter extension`,kind:`Finger pull, no hardware`},lock:{code:``,name:`Shutter locks`,kind:`Hardware`,pal:`black`},clamp:{code:``,name:`Matte grey`,kind:`Hinges and clamps, confirmed by the interior team`,pal:`clamp`},clear:{code:``,name:`Clear glass`,kind:`Glass`,pal:`glass`},tinted:{code:``,name:`Black tinted glass, black profile`,kind:`Profile shutter`,pal:`smoke`},mirror:{code:``,name:`Plain mirror`,kind:`Mirror`,pal:`mirror`},led:{code:``,name:`Profile light`,kind:`LED`,pal:`led`},spot:{code:``,name:`Spot light`,kind:`LED`,pal:`led`},post:{code:``,name:`Metal leg`,kind:`Metal`,pal:`black`},paper:{code:``,name:`Not selected yet`,kind:`Wallpaper, pattern shown is from the 3D views`,pal:`wallpaper`,status:`open`},paint:{code:``,name:`Texture paint`,kind:`By owner`,pal:`terracotta`,status:`client`},blind:{code:``,name:`Printed blind`,kind:`By owner`,pal:`blind`,status:`client`},tiles:{code:``,name:`Existing wall tiles`,kind:`Already on site`,pal:`dado`},plaster:{code:``,name:`White, not listed in the sheet`,kind:`Ceiling`,pal:`ceiling`,status:`open`}},x=(e,t,n,r,i)=>({id:e,room:t,name:n,items:r,parts:i}),S=(e,t,n,r)=>x(e,t,n,r,[[`Lower band, end panel and plinth`,`teak`],[`Shutters`,`hgl`],[`Inside`,`linenG`],[`Wardrobe handles`,`bar12`],[`Loft handles`,`knob`],[`Locks`,`lock`],[`Clamps`,`clamp`]]),C=(e,t,n)=>x(e,t,`Dresser and mirror`,n,[[`Drawer unit`,`teak`],[`Mirror frame`,`zm`],[`Mirror`,`mirror`],[`Inside`,`linenB`],[`Handles`,`cut`]]),w=(e,t,n,r)=>x(e,t,`Vanity`,n,[[r?`Top band and open shelf`:`Top band`,`teak`],[`Shutters`,`hgl`],[`Inside`,`white`],[`Handles`,`cut`],[`Clamps`,`clamp`]]),T=[x(`foyer`,`foyer`,`Shoe rack, bench and tall unit`,[`foy_bench`,`foy_shoerack`,`foy_tallunit`],[[`Wood parts`,`teak`],[`Light shutters`,`hgl`],[`Inside`,`white`],[`Seat`,`ibiza`],[`Handles`,`cut`],[`Clamps`,`clamp`]]),x(`foyerpaint`,`foyer`,`Wall texture`,[`foy_texturepaint`],[[`Wall`,`paint`]]),x(`ceiling_f`,`foyer`,`False ceiling`,[],[[`Ceiling`,`plaster`]]),x(`tv`,`living`,`TV unit and shelves`,[`liv_tvconsole`,`liv_displaycolumn`,`liv_shelf_upper`,`liv_shelf_lower`],[[`Top, column and shelves`,`teak`],[`Console fronts`,`coffee`],[`Inside`,`linenB`],[`Column door and drop-down centres`,`clear`],[`Column light`,`led`],[`Clamps`,`clamp`],[`Handles`,`cut`]]),x(`tvwall`,`living`,`TV wall`,[`liv_tvwallpaper`],[[`Wallpaper`,`paper`]]),x(`pooja`,`living`,`Pooja unit`,[`liv_pooja`,`liv_stool_outer`],[[`Frame, crown and sit-out bench`,`teak`],[`Drawer and shutters`,`hgl`],[`Inside`,`white`],[`Lights`,`spot`],[`Handles`,`cut`],[`Blind`,`blind`],[`Clamps`,`clamp`]]),x(`breakfast`,`living`,`Breakfast counter`,[`din_breakfast_top`,`din_breakfast_post`],[[`Top`,`galaxy`],[`Leg`,`post`],[`Clamps`,`clamp`]]),x(`arch`,`living`,`Arch wall`,[`liv_archwall`],[[`Wall`,`paint`]]),x(`ceiling_l`,`living`,`False ceiling`,[],[[`Ceiling`,`plaster`]]),x(`kbase`,`kitchen`,`Base cabinets and tall unit`,[`kit_base_left`,`kit_drawers_hob`,`kit_base_right`,`kit_sink_base`,`kit_base_fridgewall`,`kit_tallunit`],[[`Shutters and drawers`,`mr856`],[`Inside`,`white`],[`Handles`,`gprof`],[`Clamps`,`clamp`]]),x(`kover`,`kitchen`,`Overhead cabinets`,[`kit_overhead_left`,`kit_overhead_right`,`kit_overhead_fridgewall`],[[`Shutters`,`mr887`],[`Glass shutters`,`tinted`],[`Inside`,`white`],[`Handles`,`ext`],[`Clamps`,`clamp`]]),x(`kshelf`,`kitchen`,`Open shelves`,[`kit_shelfbox_left`,`kit_shelfbox_right`],[[`Shelves`,`teak`]]),x(`kloft`,`kitchen`,`Lofts`,[`kit_loft_hob`,`kit_loft_fridgewall`],[[`Shutters`,`mr887`],[`Inside`,`white`],[`Handles`,`knob`],[`Clamps`,`clamp`]]),x(`kcounter`,`kitchen`,`Counter`,[`kit_counter_hob`,`kit_counter_sink`,`kit_counter_fridgewall`],[[`Top`,`granite`]]),x(`kdado`,`kitchen`,`Wall tiles`,[`kit_dado_hob`,`kit_dado_sink`],[[`Tiles`,`tiles`]]),x(`ubase`,`utility`,`Sink cabinet`,[`utl_sinkbase`,`utl_counter`],[[`Shutters`,`mr887`],[`Counter`,`galaxy`],[`Inside`,`white`],[`Handles`,`knob`],[`Clamps`,`clamp`]]),x(`uwm`,`utility`,`Washing machine box`,[`utl_wm_platform`],[[`Lid and sides`,`teak`]]),x(`uwall`,`utility`,`Wall cabinet`,[`utl_wallcab_end`],[[`Shutters`,`mr887`],[`Inside`,`white`],[`Handles`,`ext`],[`Clamps`,`clamp`]]),S(`mwardrobe`,`master`,`Wardrobe and loft`,[`mas_wardrobe`,`mas_return`,`mas_loft`,`mas_return_loft`]),C(`mdresser`,`master`,[`mas_dresser`,`mas_mirror`]),w(`mvanity`,`toilet14`,[`mb_vanity`],!0),x(`kwardrobe`,`kids`,`Wardrobe and loft`,[`kid_wardrobe`,`kid_loft`],[[`Lower band and plinth`,`teak`],[`Shutters`,`hgl`],[`Inside`,`linenG`],[`Wardrobe handles`,`bar12`],[`Loft handles`,`knob`],[`Clamps`,`clamp`]]),x(`kstudy`,`kids`,`Study table and overhead`,[`kid_nook_table`,`kid_overhead`,`kid_nook_backlight`],[[`Table and open shelf`,`teak`],[`Shutters`,`hgl`],[`Inside`,`linenB`],[`Light`,`led`],[`Overhead handles`,`ext`],[`Clamps`,`clamp`]]),S(`gwardrobe`,`gbd`,`Wardrobe and loft`,[`gbd_wardrobe`,`gbd_return`,`gbd_loft`,`gbd_return_loft`]),C(`gdresser`,`gbd`,[`gbd_dresser`,`gbd_mirror`]),w(`gvanity`,`toilet9`,[`gb_vanity`],!0),w(`cvanity`,`toilet11`,[`cb_vanity`],!1)],E=new Map(T.flatMap(e=>e.items.map(t=>[t,e]))),D=e=>E.get(e)||null,O=e=>[e.code,e.name].filter(Boolean).join(` `),k=null,A=null,j=null,ee,M,te,N,P,ne,re,ie,ae=null,F=null,I={scale:1,tx:0,ty:0},oe=800,L=600,R=new Map,se=null,ce=null,le=null,ue=null,de=null,fe=new Map,pe={measured:`#3BA55D`,brochure:`#E0A526`,derived:`#9AA0A6`,inferred:`#9AA0A6`,estimated:`#9AA0A6`},me=`http://www.w3.org/2000/svg`;function z(e,t={}){let n=document.createElementNS(me,e);for(let e in t)t[e]!==void 0&&t[e]!==null&&n.setAttribute(e,t[e]);return n}function he(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function ge(e){return e.map(([e,t])=>`${e},${t}`).join(` `)}function _e(e){let t=(e.floorFinish||``).toLowerCase();return t.includes(`stone`)?`#B9AFA0`:t.includes(`walnut`)||t.includes(`wood`)?`#8A6A4A`:t.includes(`marble`)||t.includes(`bath`)&&t.includes(`tile`)?`#D8D9D6`:e.id.startsWith(`toilet`)?`#8E9093`:`#CBCBC6`}function ve(e){let t=e.polygon,n=0,r=0,i=0;for(let e=0,a=t.length-1;e<t.length;a=e++){let[o,s]=t[a],[c,l]=t[e],u=o*l-c*s;n+=u,r+=(o+c)*u,i+=(s+l)*u}if(n*=.5,Math.abs(n)<1e-6){let e=t.map(e=>e[0]),n=t.map(e=>e[1]);return[(Math.min(...e)+Math.max(...e))/2,(Math.min(...n)+Math.max(...n))/2]}return[r/(6*n),i/(6*n)]}function B(e){let t=e.polygon.map(e=>e[0]),n=e.polygon.map(e=>e[1]);return{x0:Math.min(...t),y0:Math.min(...n),x1:Math.max(...t),y1:Math.max(...n)}}function ye(e){let t=e.polygon;if(t.length<=4)return[B(e)];let n=[...new Set(t.map(e=>e[0]))].sort((e,t)=>e-t),r=[...new Set(t.map(e=>e[1]))].sort((e,t)=>e-t),i=[];for(let e=0;e<r.length-1;e++){let a=[];for(let i=0;i<n.length-1;i++){let o=(n[i]+n[i+1])/2,s=(r[e]+r[e+1])/2;a.push(A.helpers.pointInPoly(o,s,t))}i.push(a)}let a=[];for(let e=0;e<i.length;e++){let t=0;for(;t<n.length-1;){if(!i[e][t]){t++;continue}let o=t;for(;o+1<n.length-1&&i[e][o+1];)o++;a.push({x0:n[t],x1:n[o+1],y0:r[e],y1:r[e+1]}),t=o+1}}let o=!0;for(;o;){o=!1;for(let e=0;e<a.length&&!o;e++)for(let t=e+1;t<a.length;t++){let n=a[e],r=a[t];if(n.x0===r.x0&&n.x1===r.x1&&Math.abs(n.y1-r.y0)<1e-6){a[e]={x0:n.x0,x1:n.x1,y0:n.y0,y1:r.y1},a.splice(t,1),o=!0;break}if(n.x0===r.x0&&n.x1===r.x1&&Math.abs(r.y1-n.y0)<1e-6){a[e]={x0:n.x0,x1:n.x1,y0:r.y0,y1:n.y1},a.splice(t,1),o=!0;break}}}return a.length?a:[B(e)]}function be(e,t){return[e*I.scale+I.tx,t*I.scale+I.ty]}function xe(e,t){return[(e-I.tx)/I.scale,(t-I.ty)/I.scale]}function V(){ee.setAttribute(`transform`,`translate(${I.tx},${I.ty}) scale(${I.scale})`),Re(),ze()}function Se(){I.scale=Math.max(.05,Math.min(I.scale,40))}function H(e=.06){let t=A.meta.envelope,n=t.x1-t.x0,r=t.y1-t.y0;if(oe<=0||L<=0||n<=0||r<=0)return;let i=oe*(1-e*2),a=L*(1-e*2),o=Math.min(i/n,a/r);I.scale=o,I.tx=oe/2-(t.x0+n/2)*o,I.ty=L/2-(t.y0+r/2)*o,Se(),V()}function U(e,t=.12){let n=e.x1-e.x0,r=e.y1-e.y0;if(n<=0||r<=0)return;let i=oe*(1-t*2),a=L*(1-t*2),o=Math.min(i/n,a/r,40);I.scale=o,I.tx=oe/2-(e.x0+n/2)*o,I.ty=L/2-(e.y0+r/2)*o,Se(),V()}function Ce(e){let t=A.rooms.find(t=>t.id===e);t&&U(B(t))}function we(e,t,n){let[r,i]=xe(t,n);I.scale*=e,Se(),I.tx=t-r*I.scale,I.ty=n-i*I.scale,V()}function Te(e,t){I.tx+=e,I.ty+=t,V()}function Ee(e){return e.axis===`y`}function De(e){let t=z(`g`,{"data-opening":e.id,"data-provenance":e.provenance}),n=Ee(e),r=e.width/2,i=n?e.x:e.x-r,a=n?e.y-r:e.y,o=n?e.x:e.x+r,s=n?e.y+r:e.y;if(e.type===`window`){let e=3.5,[r,c]=n?[e,0]:[0,e];for(let e of[-1,0,1])t.appendChild(z(`line`,{x1:i+r*e,y1:a+c*e,x2:o+r*e,y2:s+c*e,stroke:`#2B6CB0`,"stroke-width":.9,"vector-effect":`non-scaling-stroke`}))}else if(e.type===`shutter`)t.appendChild(z(`line`,{x1:i,y1:a-3.5,x2:o,y2:s-3.5,stroke:`#6B7280`,"stroke-width":2,"vector-effect":`non-scaling-stroke`}));else if(e.type===`sliding`){let e=2.2,[r,c]=n?[e,0]:[0,e];t.appendChild(z(`line`,{x1:i-r,y1:a-c,x2:o-r,y2:s-c,stroke:`#2B6CB0`,"stroke-width":1.4,"vector-effect":`non-scaling-stroke`})),t.appendChild(z(`line`,{x1:i+r,y1:a+c,x2:o+r,y2:s+c,stroke:`#2B6CB0`,"stroke-width":1.4,"vector-effect":`non-scaling-stroke`}))}else if(e.type===`opening`)t.appendChild(z(`line`,{x1:i,y1:a,x2:o,y2:s,stroke:`#9AA0A6`,"stroke-width":1.2,"stroke-dasharray":`4,3`,"vector-effect":`non-scaling-stroke`}));else if(e.type===`door`){let r=e.hinge||(n?`N`:`W`),c,l,u,d;n?r===`N`?(c=i,l=a,u=o,d=s):(c=o,l=s,u=i,d=a):r===`W`?(c=i,l=a,u=o,d=s):(c=o,l=s,u=i,d=a);let f=e.swingInto,p=A.rooms.find(e=>e.id===f),m=1;if(p){let[t,r]=ve(p);m=n?t>e.x?1:-1:r>e.y?1:-1}let h=e.width,g,_;n?(g=c+m*h,_=l):(g=c,_=l+m*h),t.appendChild(z(`line`,{x1:c,y1:l,x2:g,y2:_,stroke:`#5A3A26`,"stroke-width":2.2,"vector-effect":`non-scaling-stroke`,"stroke-linecap":`round`}));let v=+(m>0);t.appendChild(z(`path`,{d:`M ${g} ${_} A ${h} ${h} 0 0 ${v} ${u} ${d}`,fill:`none`,stroke:`#9AA0A6`,"stroke-width":.7,"stroke-dasharray":`2,2`,"vector-effect":`non-scaling-stroke`}))}return t}function Oe(e,t,n,r){return`M ${e} ${t} L ${n} ${t} L ${n} ${r} L ${e} ${r} Z`}function ke(e,t,n,r,i,a){if(!r||r<2)return;let o=-t/2;t/2;for(let i=1;i<r;i++){let s=o+t*i/r;e.appendChild(z(`line`,{x1:s,y1:-n/2,x2:s,y2:n/2,stroke:a,"stroke-width":.6,"vector-effect":`non-scaling-stroke`}))}}function Ae(e,t,n,r,i=0){let a=Math.max(1,n||1);i*1;for(let n=0;n<a;n++){let i=-t/2+t*(n+.5)/a;e.appendChild(z(`circle`,{cx:i,cy:0,r:.8,fill:r}))}}var je={wardrobe(e,t){let{w:n,d:r,material:i,details:a}=t;e.appendChild(z(`path`,{d:Oe(-n/2,-r/2,n/2,r/2),fill:i.body,stroke:`#00000040`,"stroke-width":.5}));let o=a?.shutters||Math.max(2,Math.round(n/20));ke(e,n,r,o,i.body,`#00000055`),Ae(e,n,o,i.handles)},loft(e,t){let{w:n,d:r,material:i,details:a}=t;e.appendChild(z(`path`,{d:Oe(-n/2,-r/2,n/2,r/2),fill:i.body,stroke:`#00000030`,"stroke-width":.5})),e.appendChild(z(`path`,{d:Oe(-n/2,-r/2,n/2,r/2),fill:`url(#hatchLoft)`})),ke(e,n,r,a?.shutters||4,i.body,`#00000030`)},bed(e,t){let{w:n,d:r,material:i}=t;e.appendChild(z(`path`,{d:Oe(-n/2,-r/2,n/2,r/2),fill:i.top||`#D8D5CE`,stroke:`#00000030`,"stroke-width":.5,rx:2}));let a=Math.min(4,r*.08);e.appendChild(z(`rect`,{x:-n/2,y:-r/2,width:n,height:a,fill:i.body}));let o=n*.32,s=r*.18,c=n*.04;for(let t of[-1,1]){let n=t*(o/2+c/2);e.appendChild(z(`rect`,{x:n-o/2,y:-r/2+a+1,width:o,height:s,rx:s*.3,fill:`#F2F0EC`,stroke:`#00000020`,"stroke-width":.4}))}e.appendChild(z(`rect`,{x:-n/2,y:r/2-r*.14,width:n,height:r*.1,fill:(i.top,`#5A5A5C`),opacity:.6}))},sofa(e,t){let{w:n,d:r,material:i,type:a}=t;e.appendChild(z(`path`,{d:Oe(-n/2,-r/2,n/2,r/2),fill:i.body,stroke:`#00000030`,"stroke-width":.5,rx:2}));let o=r*.22;e.appendChild(z(`rect`,{x:-n/2,y:-r/2,width:n,height:o,fill:`#00000018`}));let s=Math.max(1,Math.round(n/24));for(let t=1;t<s;t++){let i=-n/2+n*t/s;e.appendChild(z(`line`,{x1:i,y1:-r/2+o,x2:i,y2:r/2,stroke:`#00000022`,"stroke-width":.6}))}let c=Math.min(6,n*.08);e.appendChild(z(`rect`,{x:-n/2,y:-r/2,width:c,height:r,fill:`#00000014`})),e.appendChild(z(`rect`,{x:n/2-c,y:-r/2,width:c,height:r,fill:`#00000014`}))},table(e,t){let{w:n,d:r,material:i,details:a}=t;if(a?.shape===`round`){let t=Math.max(n,r)/2;e.appendChild(z(`circle`,{cx:0,cy:0,r:t,fill:i.top||i.body,stroke:`#00000040`,"stroke-width":.6})),e.appendChild(z(`circle`,{cx:0,cy:0,r:t*.15,fill:i.body,opacity:.5}))}else e.appendChild(z(`path`,{d:Oe(-n/2,-r/2,n/2,r/2),fill:i.top||i.body,stroke:`#00000040`,"stroke-width":.6})),a?.drawers&&ke(e,n,r,a.drawers.length+1,i.body,`#00000030`)},counter(e,t){let{w:n,d:r,material:i,details:a}=t;e.appendChild(z(`path`,{d:Oe(-n/2,-r/2,n/2,r/2),fill:i.top||i.body,stroke:`#00000050`,"stroke-width":.6,rx:a?.roundedEnd?2:0})),e.appendChild(z(`line`,{x1:-n/2,y1:r/2,x2:n/2,y2:r/2,stroke:`#ffffff40`,"stroke-width":.8})),t.room===`kitchen`&&t.id},sink(e,t){let{w:n,d:r,details:i}=t,a=i?.bowls||1;e.appendChild(z(`path`,{d:Oe(-n/2,-r/2,n/2,r/2),fill:`#CFCFCF`,stroke:`#8A8A8A`,"stroke-width":.6}));let o=n/a;for(let t=0;t<a;t++){let i=-n/2+o*(t+.5);e.appendChild(z(`rect`,{x:i-o*.38,y:-r*.35,width:o*.76,height:r*.7,rx:2,fill:`#B9B9B9`,stroke:`#8A8A8A`,"stroke-width":.4}))}i?.drainboard&&e.appendChild(z(`line`,{x1:n/2-2,y1:-r/2+2,x2:n/2-2,y2:r/2-2,stroke:`#8A8A8A`,"stroke-width":.5,"stroke-dasharray":`1.5,1.5`})),e.appendChild(z(`circle`,{cx:0,cy:-r/2+1.5,r:1,fill:`#8A8A8A`}))},appliance(e,t){let{w:n,d:r,material:i,type:a,id:o,details:s}=t;if(o===`kit_hob`||s?.burners){e.appendChild(z(`path`,{d:Oe(-n/2,-r/2,n/2,r/2),fill:i.body,stroke:`#00000060`,"stroke-width":.6}));let t=[[-n*.25,-r*.2],[n*.25,-r*.2],[-n*.25,r*.2],[n*.25,r*.2]],a=Math.min(n,r)*.16;for(let[n,r]of t)e.appendChild(z(`circle`,{cx:n,cy:r,r:a,fill:`none`,stroke:`#555`,"stroke-width":.8}))}else e.appendChild(z(`path`,{d:Oe(-n/2,-r/2,n/2,r/2),fill:i.body,stroke:`#00000040`,"stroke-width":.6})),/fridge/i.test(t.name)&&e.appendChild(z(`line`,{x1:0,y1:-r/2,x2:0,y2:r/2,stroke:`#00000055`,"stroke-width":.7}))},wc(e,t){let{w:n,d:r,material:i}=t,a=r*.32;e.appendChild(z(`rect`,{x:-n/2,y:-r/2,width:n,height:a,fill:i.body,stroke:`#8A8A8A`,"stroke-width":.4})),e.appendChild(z(`ellipse`,{cx:0,cy:-r/2+a+(r-a)/2,rx:n/2*.9,ry:(r-a)/2,fill:i.body,stroke:`#8A8A8A`,"stroke-width":.6})),e.appendChild(z(`ellipse`,{cx:0,cy:-r/2+a+(r-a)/2,rx:n/2*.55,ry:(r-a)/2*.5,fill:`#ffffff80`}))},shower(e,t){let{w:n,d:r,material:i}=t;e.appendChild(z(`path`,{d:Oe(-n/2,-r/2,n/2,r/2),fill:i.body,opacity:.35,stroke:`#2B6CB0`,"stroke-width":.8,"stroke-dasharray":`3,2`})),e.appendChild(z(`circle`,{cx:0,cy:0,r:Math.min(n,r)*.06,fill:`none`,stroke:`#2B6CB0`,"stroke-width":.6}));for(let t=-3;t<=3;t++){let i=t*Math.max(n,r)/7;e.appendChild(z(`line`,{x1:-n/2+i,y1:-r/2,x2:-n/2+i+Math.min(n,r)*.3,y2:r/2,stroke:`#2B6CB030`,"stroke-width":.5}))}},vanity(e,t){let{w:n,d:r,material:i,details:a}=t;e.appendChild(z(`path`,{d:Oe(-n/2,-r/2,n/2,r/2),fill:i.body,stroke:`#00000040`,"stroke-width":.6})),e.appendChild(z(`rect`,{x:-n/2,y:-r/2,width:n,height:r*.18,fill:i.top||`#F2F0EC`})),e.appendChild(z(`ellipse`,{cx:0,cy:r*.18,rx:Math.min(n*.3,10),ry:r*.28,fill:`#ffffffb0`,stroke:`#8A8A8A`,"stroke-width":.5}))},ledge(e,t){let{w:n,d:r,material:i}=t;e.appendChild(z(`path`,{d:Oe(-n/2,-r/2,n/2,r/2),fill:i.body,stroke:`#00000040`,"stroke-width":.5}))},ponyWall(e,t){let{w:n,d:r,material:i}=t;e.appendChild(z(`path`,{d:Oe(-n/2,-r/2,n/2,r/2),fill:i.body,stroke:`#00000050`,"stroke-width":.6}))},pooja(e,t){let{w:n,d:r,material:i,details:a}=t;e.appendChild(z(`path`,{d:Oe(-n/2,-r/2,n/2,r/2),fill:i.body,stroke:`#00000040`,"stroke-width":.6}));let o=a?.niche?.w?Math.min(a.niche.w,n*.8):n*.6;e.appendChild(z(`rect`,{x:-o/2,y:-r/2,width:o,height:r*.35,fill:`#ffffff30`,stroke:i.front,"stroke-width":.5})),Ae(e,n,1,i.handles)},stool(e,t){let{w:n,d:r,material:i}=t;e.appendChild(z(`path`,{d:Oe(-n/2,-r/2,n/2,r/2),fill:i.body,opacity:.85,stroke:`#00000040`,"stroke-width":.5}))},dresser(e,t){let{w:n,d:r,material:i,details:a}=t;e.appendChild(z(`path`,{d:Oe(-n/2,-r/2,n/2,r/2),fill:i.body,stroke:`#00000040`,"stroke-width":.5}));let o=a?.drawers?.length||2;for(let t=1;t<o;t++)e.appendChild(z(`line`,{x1:-n/2,y1:-r/2+r*t/o,x2:n/2,y2:-r/2+r*t/o,stroke:`#00000040`,"stroke-width":.5}));Ae(e,n,o,i.handles)},mirror(e,t){let{w:n,d:r,material:i}=t;e.appendChild(z(`rect`,{x:-n/2,y:-r/2,width:n,height:Math.max(r,.6),fill:i.front||i.body,opacity:.8,stroke:`#00000030`,"stroke-width":.4}))},console(e,t){let{w:n,d:r,material:i}=t;e.appendChild(z(`path`,{d:Oe(-n/2,-r/2,n/2,r/2),fill:i.body,stroke:`#00000040`,"stroke-width":.5}))},tvUnit(e,t){let{w:n,d:r,material:i,details:a}=t;if(e.appendChild(z(`path`,{d:Oe(-n/2,-r/2,n/2,r/2),fill:i.body,stroke:`#00000040`,"stroke-width":.6})),a?.drawers&&ke(e,n,r,a.drawers.length+2,i.body,`#00000030`),a?.roundedEnd){let t=a.roundedEndW||10,o=a.roundedEnd===`E`?1:-1;e.appendChild(z(`path`,{d:`M ${o*n/2-o*t} ${-r/2} A ${t} ${r} 0 0 1 ${o*n/2-o*t} ${r/2}`,fill:i.body}))}},shoeRack(e,t){let{w:n,d:r,material:i,details:a}=t;e.appendChild(z(`path`,{d:Oe(-n/2,-r/2,n/2,r/2),fill:i.body,stroke:`#00000040`,"stroke-width":.6})),ke(e,n,r,a?.bays?.length||2,i.body,`#00000040`)},bench(e,t){let{w:n,d:r,material:i}=t;e.appendChild(z(`path`,{d:Oe(-n/2,-r/2,n/2,r/2),fill:i.body,stroke:`#00000040`,"stroke-width":.5})),e.appendChild(z(`rect`,{x:-n/2+2,y:-r/2+2,width:n-4,height:r*.4,fill:i.front||`#00000020`}))},tallUnit(e,t){let{w:n,d:r,material:i,details:a}=t;e.appendChild(z(`path`,{d:Oe(-n/2,-r/2,n/2,r/2),fill:i.body,stroke:`#00000040`,"stroke-width":.6})),ke(e,n,r,Math.max(1,a?.compartments?.length||1)>=2?2:1,i.body,`#00000030`)},baseUnit(e,t){let{w:n,d:r,material:i,details:a}=t;e.appendChild(z(`path`,{d:Oe(-n/2,-r/2,n/2,r/2),fill:i.body,stroke:`#00000040`,"stroke-width":.5}));let o=a?.shutters||1;o>1&&ke(e,n,r,o,i.body,`#00000030`),Ae(e,n,o,i.handles||`#1A1A1A`)},wallUnit(e,t){let{w:n,d:r,material:i,details:a}=t;e.appendChild(z(`path`,{d:Oe(-n/2,-r/2,n/2,r/2),fill:i.body,opacity:.92,stroke:`#00000030`,"stroke-width":.5}));let o=a?.sections?.length;o&&ke(e,n,r,o,i.body,`#00000030`)},shelf(e,t){let{w:n,d:r,material:i}=t;e.appendChild(z(`path`,{d:Oe(-n/2,-r/2,n/2,r/2),fill:i.body,opacity:.85,stroke:`#00000030`,"stroke-width":.4}))},wallPanel(e,t){let{w:n,d:r,material:i}=t;e.appendChild(z(`path`,{d:Oe(-n/2,-r/2,n/2,r/2),fill:i.body,opacity:.7}))},decal(e,t){let{w:n,d:r,material:i}=t;e.appendChild(z(`ellipse`,{cx:0,cy:0,rx:n/2,ry:Math.max(r/2,1),fill:i.body,opacity:.5}))},panel(e,t){let{w:n,d:r,material:i}=t;e.appendChild(z(`path`,{d:Oe(-n/2,-r/2,n/2,r/2),fill:i.body}))},plant(e,t){let{w:n,d:r}=t,i=Math.max(n,r)/2;e.appendChild(z(`circle`,{cx:0,cy:0,r:i*.6,fill:`#1A1A1A`})),e.appendChild(z(`circle`,{cx:0,cy:0,r:i,fill:`#4E7A3C`,opacity:.55}))},rug(e,t){let{w:n,d:r,material:i}=t;e.appendChild(z(`rect`,{x:-n/2,y:-r/2,width:n,height:r,rx:4,fill:i.body,opacity:.6,stroke:`#00000020`,"stroke-width":.5}))},ac(e,t){let{w:n,d:r,material:i}=t;e.appendChild(z(`rect`,{x:-n/2,y:-r/2,width:n,height:r,rx:1.5,fill:i.body,stroke:`#8A8A8A`,"stroke-width":.6})),e.appendChild(z(`line`,{x1:-n/2+2,y1:0,x2:n/2-2,y2:0,stroke:`#8A8A8A`,"stroke-width":.4}))},light(e,t){let{w:n,d:r,material:i}=t;e.appendChild(z(`circle`,{cx:0,cy:0,r:Math.max(n,r)/2,fill:i.body,stroke:`#00000030`,"stroke-width":.4}))},post(e,t){let{w:n,d:r,material:i,details:a}=t;a?.shape===`round`?e.appendChild(z(`circle`,{cx:0,cy:0,r:Math.max(n,r)/2,fill:i.body})):e.appendChild(z(`path`,{d:Oe(-n/2,-r/2,n/2,r/2),fill:i.body}))},doorLeaf(e,t){let{w:n,d:r,material:i}=t;e.appendChild(z(`rect`,{x:-n/2,y:-r/2,width:n,height:Math.max(r,1.5),fill:i.body,opacity:.9}))}};function Me(e,t){let{w:n,d:r,material:i}=t;e.appendChild(z(`path`,{d:Oe(-n/2,-r/2,n/2,r/2),fill:i?.body||`#AAAAAA`,stroke:`#00000030`,"stroke-width":.5}))}function Ne(e){let t=z(`g`,{"data-furn":e.id,transform:`translate(${e.x},${e.y}) rotate(${e.rotation})`}),n=je[e.type]||Me;try{n(t,e)}catch{Me(t,e)}return t.style.cursor=`pointer`,fe.set(t,e),t}function Pe(e,t,n,r,i,a,o,s=5,c=0){let l=r-t,u=i-n,d=Math.hypot(l,u)||1,f=l/d,p=u/d,m=-p,h=f,g=t+m*c,_=n+h*c,v=r+m*c,y=i+h*c,b=z(`g`,{"data-dim":`1`});b.appendChild(z(`line`,{x1:g,y1:_,x2:v,y2:y,stroke:o,"stroke-width":1}));for(let[e,t]of[[g,_],[v,y]])b.appendChild(z(`line`,{x1:e-m*s,y1:t-h*s,x2:e+m*s,y2:t+h*s,stroke:o,"stroke-width":1}));let x=(g+v)/2,S=(_+y)/2,C=Math.atan2(p,f)*180/Math.PI;(C>90||C<-90)&&(C+=180);let w=z(`text`,{x,y:S,"text-anchor":`middle`,"dominant-baseline":C===0||Math.abs(C)<1?`auto`:`middle`,fill:o,"font-size":11,"font-family":`inherit`,transform:`rotate(${C} ${x} ${S}) translate(0,-4)`});w.textContent=a,b.appendChild(w),e.appendChild(b)}function Fe(e,t){if(e.exterior)return;let n=ye(e);for(let r of n){let n=pe[e.provenance]||pe.derived,i=r.x1-r.x0,a=r.y1-r.y0,[o,s]=be(r.x0,r.y0),[c,l]=be(r.x1,r.y0);Pe(ne,o,s,c,l,v(i,t),n,5,-10);let[u,d]=be(r.x0,r.y0),[f,p]=be(r.x0,r.y1);Pe(ne,u,d,f,p,v(a,t),n,5,-10)}}function Ie(e){let t=A.meta.envelope,n=pe.derived,r=t.x1-t.x0,i=t.y1-t.y0,[a,o]=be(t.x0,t.y0),[s,c]=be(t.x1,t.y0);Pe(ne,a,o,s,c,`Overall W ${v(r,e)}`,n,6,-22);let[l,u]=be(t.x0,t.y0),[d,f]=be(t.x0,t.y1);Pe(ne,l,u,d,f,`Overall D ${v(i,e)}`,n,6,-22)}function Le(){he(re);for(let e of A.rooms){if(e.exterior)continue;let[t,n]=ve(e),[r,i]=be(t,n),a=z(`g`,{transform:`translate(${r},${i})`,"data-room-label":e.id,style:`cursor:pointer`}),o=z(`text`,{"text-anchor":`middle`,y:-3,fill:`#1c1f24`,"font-size":13,"font-weight":600,"font-family":`inherit`,"paint-order":`stroke`,stroke:`#ffffffcc`,"stroke-width":3});o.textContent=e.name;let s=z(`text`,{"text-anchor":`middle`,y:12,fill:`#5a5f66`,"font-size":10,"font-family":`inherit`,"paint-order":`stroke`,stroke:`#ffffffcc`,"stroke-width":3});s.textContent=e.archLabel||``,a.appendChild(o),a.appendChild(s),a.addEventListener(`dblclick`,()=>Ce(e.id)),a.addEventListener(`click`,t=>{t.detail>=2&&Ce(e.id)}),re.appendChild(a)}}function Re(){if(he(ne),Le(),F?.dimensions){for(let e of A.rooms)Fe(e,F.unit);Ie(F.unit)}}function ze(){he(ie);let e=F?.unit||`ftin`,t=(e===`mm`?39.3701:12)*I.scale,n=1,r=t;for(;r<40;)n*=2,r=t*n;for(;r>180;)n/=2,r=t*n;let i=L-28,a=z(`g`);a.appendChild(z(`line`,{x1:16,y1:i,x2:16+r,y2:i,stroke:`#1c1f24`,"stroke-width":2})),a.appendChild(z(`line`,{x1:16,y1:i-5,x2:16,y2:i+5,stroke:`#1c1f24`,"stroke-width":2})),a.appendChild(z(`line`,{x1:16+r,y1:i-5,x2:16+r,y2:i+5,stroke:`#1c1f24`,"stroke-width":2}));let o=e===`mm`?`${n} m`:`${n} ft`,s=z(`text`,{x:16,y:i-8,fill:`#1c1f24`,"font-size":11,"font-family":`inherit`,"paint-order":`stroke`,stroke:`#ffffffcc`,"stroke-width":3});s.textContent=o,a.appendChild(s),ie.appendChild(a)}function Be(){he(M),he(te);for(let e of A.rooms){if(e.exterior)continue;let t=z(`polygon`,{points:ge(e.polygon),fill:_e(e),stroke:`none`,"data-room":e.id});M.appendChild(t)}for(let e of A.rooms){if(!e.exterior)continue;let t=z(`polygon`,{points:ge(e.polygon),fill:`#00000010`,stroke:`#00000030`,"stroke-width":.5,"stroke-dasharray":`2,2`});M.appendChild(t)}for(let e of A.walls){let t=z(`rect`,{x:Math.min(e.x0,e.x1),y:Math.min(e.y0,e.y1),width:Math.abs(e.x1-e.x0),height:Math.abs(e.y1-e.y0),fill:e.exterior?`#2A2D31`:`#4A4D52`,stroke:`none`,"data-wall":e.id});te.appendChild(t)}}function Ve(){he(N);for(let e of A.openings)N.appendChild(De(e))}function He(){he(P),fe.clear();let e=F?.interior!==!1,t=F?.furniture!==!1;for(let n of A.furniture)(n.layer!==`builtin`||e)&&(n.layer!==`loose`||t)&&P.appendChild(Ne(n));P.style.display=``}function Ue(){return de||(de=document.createElement(`div`),de.setAttribute(`data-plan2d-tooltip`,`1`),de.style.cssText=`position:absolute;pointer-events:none;z-index:20;max-width:260px;background:rgba(28,31,36,0.95);color:#e8e8e8;font-size:12px;line-height:1.4;padding:8px 10px;border-radius:8px;box-shadow:0 2px 10px rgba(0,0,0,0.35);display:none;font-family:inherit`,k.appendChild(de),de)}function We(e,t,n){let r=Ue(),i=k.getBoundingClientRect(),a=pe[e.provenance]||pe.derived;r.innerHTML=`
    <div style="font-weight:600;margin-bottom:3px;">${e.name}</div>
    <div>${y(e.dims?.w??e.w,e.dims?.d??e.d,e.dims?.h??e.h,F.unit)}</div>
    <div style="margin:3px 0;"><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${a};margin-right:5px;"></span>${e.provenance}</div>
    ${(D(e.id)?.parts||[]).map(([e,t])=>`<div style="color:#cfcac3;">${e}: ${O(b[t])}</div>`).join(``)}
  `;let o=t-i.left+14,s=n-i.top+14;r.style.display=`block`;let c=r.offsetWidth,l=r.offsetHeight;o+c>i.width&&(o=t-i.left-c-14),s+l>i.height&&(s=n-i.top-l-14),r.style.left=`${Math.max(0,o)}px`,r.style.top=`${Math.max(0,s)}px`}function Ge(){de&&(de.style.display=`none`)}function Ke(e,t){let n=document.elementsFromPoint?document.elementsFromPoint(e,t):[document.elementFromPoint(e,t)];for(let e of n){let t=e;for(;t&&t!==j;){if(fe.has(t))return fe.get(t);t=t.parentNode}}return null}function qe(e,t){let n=k.getBoundingClientRect();return[e-n.left,t-n.top]}function Je(e){if(R.set(e.pointerId,{x:e.clientX,y:e.clientY}),j.setPointerCapture?.(e.pointerId),R.size===1)se={x:e.clientX,y:e.clientY};else if(R.size===2){let e=[...R.values()];ce=Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y),le=I.scale;let[t,n]=qe((e[0].x+e[1].x)/2,(e[0].y+e[1].y)/2);ue=xe(t,n),se=null}}function Ye(e){if(R.has(e.pointerId)){if(R.set(e.pointerId,{x:e.clientX,y:e.clientY}),R.size===1&&se){let t=e.clientX-se.x,n=e.clientY-se.y;se={x:e.clientX,y:e.clientY},Te(t,n),Ge()}else if(R.size===2){let e=[...R.values()],t=Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y);if(ce&&t>0){let n=t/ce;I.scale=le*n,Se();let[r,i]=be(ue[0],ue[1]),[a,o]=qe((e[0].x+e[1].x)/2,(e[0].y+e[1].y)/2);I.tx+=a-r,I.ty+=o-i,V()}}else if(R.size===1&&!se){let t=Ke(e.clientX,e.clientY);t?We(t,e.clientX,e.clientY):Ge()}}}function Xe(e){if(R.delete(e.pointerId),j.releasePointerCapture?.(e.pointerId),R.size<2&&(ce=null,ue=null),R.size===1){let[e]=[...R.values()];se={x:e.x,y:e.y}}else R.size===0&&(se=null)}function Ze(e){e.pointerType===`mouse`&&Ge()}function Qe(e){if(R.size>0)return;let t=Ke(e.clientX,e.clientY);t?We(t,e.clientX,e.clientY):Ge()}function $e(e){e.preventDefault();let[t,n]=qe(e.clientX,e.clientY);we(Math.exp(-e.deltaY*.0015),t,n)}function et(e){let t=document.elementsFromPoint?document.elementsFromPoint(e.clientX,e.clientY):[e.target];for(let e of t){let t=e?.getAttribute?.(`data-room`);if(t){Ce(t);return}}}function tt(e){if(e.pointerType===`touch`||e.detail===0){let t=Ke(e.clientX,e.clientY);if(t){We(t,e.clientX,e.clientY),k.dispatchEvent(new CustomEvent(`plan-item`,{detail:t}));return}}let t=Ke(e.clientX,e.clientY);t&&k.dispatchEvent(new CustomEvent(`plan-item`,{detail:t})),t||Ge()}function nt(e){let t=(document.activeElement?.tagName||``).toLowerCase();if(t!==`input`&&t!==`select`&&t!==`textarea`&&k.offsetParent!==null)switch(e.key){case`ArrowLeft`:Te(60,0),e.preventDefault();break;case`ArrowRight`:Te(-60,0),e.preventDefault();break;case`ArrowUp`:Te(0,60),e.preventDefault();break;case`ArrowDown`:Te(0,-60),e.preventDefault();break;case`+`:case`=`:we(1.2,oe/2,L/2),e.preventDefault();break;case`-`:case`_`:we(1/1.2,oe/2,L/2),e.preventDefault();break;case`0`:H(),e.preventDefault()}}function rt(){let e=k.getBoundingClientRect();oe=Math.max(1,Math.round(e.width)),L=Math.max(1,Math.round(e.height-(parseFloat(getComputedStyle(k).paddingTop)||0))),j.setAttribute(`width`,oe),j.setAttribute(`height`,L),j.setAttribute(`viewBox`,`0 0 ${oe} ${L}`),H()}function it(e,t,n){k=e,A=t,F={...n},k.innerHTML=``,k.style.touchAction=`none`,k.style.background=`#F4F4F2`,k.style.userSelect=`none`,j=z(`svg`,{width:`100%`,height:`100%`,style:`display:block;touch-action:none;`});let r=z(`defs`),i=z(`pattern`,{id:`hatchLoft`,width:6,height:6,patternUnits:`userSpaceOnUse`,patternTransform:`rotate(45)`});i.appendChild(z(`rect`,{width:6,height:6,fill:`#ffffff00`})),i.appendChild(z(`line`,{x1:0,y1:0,x2:0,y2:6,stroke:`#ffffff`,"stroke-width":2,opacity:.35})),r.appendChild(i),j.appendChild(r),ee=z(`g`,{"data-layer":`world`}),M=z(`g`,{"data-layer":`floors`}),te=z(`g`,{"data-layer":`walls`}),N=z(`g`,{"data-layer":`openings`}),P=z(`g`,{"data-layer":`furniture`}),ee.appendChild(M),ee.appendChild(te),ee.appendChild(N),ee.appendChild(P),j.appendChild(ee);let a=z(`g`,{"data-layer":`screen`});ne=z(`g`,{"data-layer":`dims`}),re=z(`g`,{"data-layer":`names`}),a.appendChild(ne),a.appendChild(re),j.appendChild(a),ie=z(`g`,{"data-layer":`chrome`}),j.appendChild(ie),k.appendChild(j),Ue(),Be(),Ve(),He(),j.addEventListener(`pointerdown`,Je),j.addEventListener(`pointermove`,Ye),window.addEventListener(`pointerup`,Xe),window.addEventListener(`pointercancel`,Xe),j.addEventListener(`pointerleave`,Ze),j.addEventListener(`mousemove`,Qe),j.addEventListener(`wheel`,$e,{passive:!1}),j.addEventListener(`dblclick`,et),j.addEventListener(`click`,tt),window.addEventListener(`keydown`,nt),ae=new ResizeObserver(()=>rt()),ae.observe(k),rt(),n.room&&Ce(n.room)}function at(e){if(!k)return;let t=F,n=t.room!==e.room,r=t.furniture!==e.furniture||t.interior!==e.interior;F={...e},r&&He(),!e.furniture&&!e.interior&&Ge(),Re(),n&&(e.room?Ce(e.room):H())}var ot=`http://www.w3.org/2000/svg`,st=.55;function ct(e,t={}){let n=document.createElementNS(ot,e);for(let e in t)t[e]!==void 0&&t[e]!==null&&n.setAttribute(e,t[e]);return n}function lt(e){return e.map(([e,t])=>`${e},${t}`).join(` `)}function ut(e){let t=e.polygon,n=0,r=0,i=0;for(let e=0,a=t.length-1;e<t.length;a=e++){let[o,s]=t[a],[c,l]=t[e],u=o*l-c*s;n+=u,r+=(o+c)*u,i+=(s+l)*u}if(n*=.5,Math.abs(n)<1e-6){let e=t.map(e=>e[0]),n=t.map(e=>e[1]);return[(Math.min(...e)+Math.max(...e))/2,(Math.min(...n)+Math.max(...n))/2]}return[r/(6*n),i/(6*n)]}function dt(e,t){let n=e.clientWidth||210,r=e.clientHeight||210,i=ct(`svg`,{width:`100%`,height:`100%`,class:`plan`,viewBox:`0 0 ${n} ${r}`,style:`display:block;`,"aria-hidden":`true`}),a=ct(`g`),o=ct(`g`),s=ct(`g`),c=ct(`g`),l=ct(`g`);a.appendChild(o),a.appendChild(s),a.appendChild(c),i.appendChild(a),i.appendChild(l);let u=null,d=new Map;for(let e of t.rooms)e.exterior||o.appendChild(ct(`polygon`,{points:lt(e.polygon),fill:`#fbfaf6`,stroke:`rgba(42,44,48,.22)`,"stroke-width":1/st}));for(let e of t.walls)s.appendChild(ct(`rect`,{x:Math.min(e.x0,e.x1),y:Math.min(e.y0,e.y1),width:Math.max(Math.abs(e.x1-e.x0),.1),height:Math.max(Math.abs(e.y1-e.y0),.1),fill:e.exterior?`#1c1d1f`:`#3a3c3f`}));for(let e of t.rooms){if(e.exterior)continue;let[t,n]=ut(e),r=ct(`text`,{x:t,y:n,"text-anchor":`middle`,"dominant-baseline":`middle`,"font-size":14,"font-family":`'Inter', sans-serif`,"font-weight":600,class:`room-label`,"data-room":e.id});r.textContent=e.name,c.appendChild(r),d.set(e.id,r)}let f=ct(`g`),p=ct(`circle`,{cx:0,cy:0,r:13,fill:`#e0552d`,opacity:.22}),m=ct(`path`,{d:`M 0 -9 L 7 7 L 0 3 L -7 7 Z`,fill:`#e0552d`,stroke:`#fff8f4`,"stroke-width":1});f.appendChild(p),f.appendChild(m),l.appendChild(f);let h=e.querySelector(`.room`);e.innerHTML=``,h&&e.appendChild(h),e.appendChild(i);function g(){n=e.clientWidth||n,r=e.clientHeight||r,i.setAttribute(`viewBox`,`0 0 ${n} ${r}`),f.setAttribute(`transform`,`translate(${n/2}, ${r/2})`)}let _=new ResizeObserver(g);_.observe(e),g();let v=0;function y(e,t,i){v=i||0;let o=n/2-e*st,s=r/2-t*st;a.setAttribute(`transform`,`translate(${o}, ${s}) scale(${st})`);let c=v*180/Math.PI;f.setAttribute(`transform`,`translate(${n/2}, ${r/2}) rotate(${c})`)}function b(e){e!==u&&(u&&d.has(u)&&d.get(u).classList.remove(`here`),u=e,e&&d.has(e)&&d.get(e).classList.add(`here`))}function x(){_.disconnect(),e.innerHTML=``}let S=t.meta&&t.meta.envelope;return S&&y((S.x0+S.x1)/2,(S.y0+S.y1)/2,0),{setPlayer:y,setRoom:b,destroy:x}}var ft=1e3,pt=1001,mt=1002,ht=1003,gt=1004,_t=1005,vt=1006,yt=1007,bt=1008,xt=1009,St=1010,Ct=1011,wt=1012,Tt=1013,Et=1014,Dt=1015,Ot=1016,kt=1017,At=1018,jt=1020,Mt=35902,Nt=35899,Pt=1021,Ft=1022,It=1023,Lt=1026,Rt=1027,zt=1028,Bt=1029,Vt=1030,Ht=1031,Ut=1033,Wt=33776,Gt=33777,Kt=33778,qt=33779,Jt=35840,Yt=35841,Xt=35842,Zt=35843,Qt=36196,$t=37492,en=37496,tn=37488,nn=37489,rn=37490,an=37491,on=37808,sn=37809,cn=37810,ln=37811,un=37812,dn=37813,fn=37814,pn=37815,mn=37816,hn=37817,gn=37818,_n=37819,vn=37820,yn=37821,bn=36492,xn=36494,Sn=36495,Cn=36283,wn=36284,Tn=36285,En=36286,Dn=2300,On=2301,kn=2302,An=2303,jn=2400,Mn=2401,Nn=2402,Pn=3200,Fn=`srgb`,In=`srgb-linear`,Ln=`linear`,Rn=`srgb`,zn=7680,Bn=35044,Vn=2e3;function Hn(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Un(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Wn(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Gn(){let e=Wn(`canvas`);return e.style.display=`block`,e}var Kn={};function qn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Jn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function W(...e){e=Jn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function G(...e){e=Jn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Yn(...e){let t=e.join(` `);t in Kn||(Kn[t]=!0,W(...e))}function Xn(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var Zn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Qn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},$n=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),er=Math.PI/180,tr=180/Math.PI;function nr(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return($n[e&255]+$n[e>>8&255]+$n[e>>16&255]+$n[e>>24&255]+`-`+$n[t&255]+$n[t>>8&255]+`-`+$n[t>>16&15|64]+$n[t>>24&255]+`-`+$n[n&63|128]+$n[n>>8&255]+`-`+$n[n>>16&255]+$n[n>>24&255]+$n[r&255]+$n[r>>8&255]+$n[r>>16&255]+$n[r>>24&255]).toLowerCase()}function rr(e,t,n){return Math.max(t,Math.min(n,e))}function ir(e,t){return(e%t+t)%t}function ar(e,t,n){return(1-n)*e+n*t}function or(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function sr(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function cr(e,t){if(t.constructor===Float32Array)return e;let n=sr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function lr(e,t){if(t.constructor===Float32Array)return e;let n=sr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var K=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rr(this.x,e.x,t.x),this.y=rr(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rr(this.x,e,t),this.y=rr(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rr(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rr(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ur=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:W(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rr(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fr.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fr.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rr(this.x,e.x,t.x),this.y=rr(this.y,e.y,t.y),this.z=rr(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rr(this.x,e,t),this.y=rr(this.y,e,t),this.z=rr(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rr(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return dr.copy(this).projectOnVector(e),this.sub(dr)}reflect(e){return this.sub(dr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rr(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dr=new q,fr=new ur,J=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Yn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(pr.makeScale(e,t)),this}rotate(e){return Yn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(pr.makeRotation(-e)),this}translate(e,t){return Yn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(pr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},pr=new J,mr=new J().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hr=new J().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gr(){let e={enabled:!0,workingColorSpace:In,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=vr(e.r),e.g=vr(e.g),e.b=vr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=yr(e.r),e.g=yr(e.g),e.b=yr(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Ln:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[In]:{primaries:t,whitePoint:r,transfer:Ln,toXYZ:mr,fromXYZ:hr,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Fn},outputColorSpaceConfig:{drawingBufferColorSpace:Fn}},[Fn]:{primaries:t,whitePoint:r,transfer:Rn,toXYZ:mr,fromXYZ:hr,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Fn}}}),e}var _r=gr();function vr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function yr(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var br,xr=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{br===void 0&&(br=Wn(`canvas`)),br.width=e.width,br.height=e.height;let t=br.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=br}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Wn(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=vr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(vr(t[e]/255)*255):t[e]=vr(t[e]);return{data:t,width:e.width,height:e.height}}return W(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Sr=0,Cr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sr++}),this.uuid=nr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(wr(r[t].image)):e.push(wr(r[t]))}else e=wr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function wr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?xr.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(W(`Texture: Unable to serialize Texture.`),{})}var Tr=0,Er=new q,Dr=class e extends Qn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=pt,i=pt,a=vt,o=bt,s=It,c=xt,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tr++}),this.uuid=nr(),this.name=``,this.source=new Cr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new K(0,0),this.repeat=new K(1,1),this.center=new K(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new J,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Er).x}get height(){return this.source.getSize(Er).y}get depth(){return this.source.getSize(Er).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){W(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?W(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ft:e.x-=Math.floor(e.x);break;case pt:e.x=e.x<0?0:1;break;case mt:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ft:e.y-=Math.floor(e.y);break;case pt:e.y=e.y<0?0:1;break;case mt:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Dr.DEFAULT_IMAGE=null,Dr.DEFAULT_MAPPING=300,Dr.DEFAULT_ANISOTROPY=1;var Or=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rr(this.x,e.x,t.x),this.y=rr(this.y,e.y,t.y),this.z=rr(this.z,e.z,t.z),this.w=rr(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rr(this.x,e,t),this.y=rr(this.y,e,t),this.z=rr(this.z,e,t),this.w=rr(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rr(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},kr=class extends Qn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Or(0,0,e,t),this.scissorTest=!1,this.viewport=new Or(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Dr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:vt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Cr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Ar=class extends kr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},jr=class extends Dr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ht,this.minFilter=ht,this.wrapR=pt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Mr=class extends Dr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ht,this.minFilter=ht,this.wrapR=pt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Nr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Pr.setFromMatrixColumn(e,0).length(),i=1/Pr.setFromMatrixColumn(e,1).length(),a=1/Pr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ir,e,Lr)}lookAt(e,t,n){let r=this.elements;return Br.subVectors(e,t),Br.lengthSq()===0&&(Br.z=1),Br.normalize(),Rr.crossVectors(n,Br),Rr.lengthSq()===0&&(Math.abs(n.z)===1?Br.x+=1e-4:Br.z+=1e-4,Br.normalize(),Rr.crossVectors(n,Br)),Rr.normalize(),zr.crossVectors(Br,Rr),r[0]=Rr.x,r[4]=zr.x,r[8]=Br.x,r[1]=Rr.y,r[5]=zr.y,r[9]=Br.y,r[2]=Rr.z,r[6]=zr.z,r[10]=Br.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],N=r[11],P=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*N,i[12]=a*w+o*O+s*ee+c*P,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*N,i[13]=l*w+u*O+d*ee+f*P,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*N,i[14]=p*w+m*O+h*ee+g*P,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*N,i[15]=_*w+v*O+y*ee+b*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Pr.set(r[0],r[1],r[2]).length(),o=Pr.set(r[4],r[5],r[6]).length(),s=Pr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Fr.copy(this);let c=1/a,l=1/o,u=1/s;return Fr.elements[0]*=c,Fr.elements[1]*=c,Fr.elements[2]*=c,Fr.elements[4]*=l,Fr.elements[5]*=l,Fr.elements[6]*=l,Fr.elements[8]*=u,Fr.elements[9]*=u,Fr.elements[10]*=u,t.setFromRotationMatrix(Fr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Vn,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Vn,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Pr=new q,Fr=new Nr,Ir=new q(0,0,0),Lr=new q(1,1,1),Rr=new q,zr=new q,Br=new q,Vr=new Nr,Hr=new ur,Ur=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(rr(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-rr(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(rr(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-rr(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(rr(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-rr(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:W(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Vr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hr.setFromEuler(this),this.setFromQuaternion(Hr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ur.DEFAULT_ORDER=`XYZ`;var Wr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Gr=0,Kr=new q,qr=new ur,Jr=new Nr,Yr=new q,Xr=new q,Zr=new q,Qr=new ur,$r=new q(1,0,0),ei=new q(0,1,0),ti=new q(0,0,1),ni={type:`added`},ri={type:`removed`},ii={type:`childadded`,child:null},ai={type:`childremoved`,child:null},oi=class e extends Qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gr++}),this.uuid=nr(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new q,n=new Ur,r=new ur,i=new q(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Nr},normalMatrix:{value:new J}}),this.matrix=new Nr,this.matrixWorld=new Nr,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qr.setFromAxisAngle(e,t),this.quaternion.multiply(qr),this}rotateOnWorldAxis(e,t){return qr.setFromAxisAngle(e,t),this.quaternion.premultiply(qr),this}rotateX(e){return this.rotateOnAxis($r,e)}rotateY(e){return this.rotateOnAxis(ei,e)}rotateZ(e){return this.rotateOnAxis(ti,e)}translateOnAxis(e,t){return Kr.copy(e).applyQuaternion(this.quaternion),this.position.add(Kr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($r,e)}translateY(e){return this.translateOnAxis(ei,e)}translateZ(e){return this.translateOnAxis(ti,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Jr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Yr.copy(e):Yr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jr.lookAt(Xr,Yr,this.up):Jr.lookAt(Yr,Xr,this.up),this.quaternion.setFromRotationMatrix(Jr),r&&(Jr.extractRotation(r.matrixWorld),qr.setFromRotationMatrix(Jr),this.quaternion.premultiply(qr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(G(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ni),ii.child=e,this.dispatchEvent(ii),ii.child=null):G(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ri),ai.child=e,this.dispatchEvent(ai),ai.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Jr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Jr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Jr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ni),ii.child=e,this.dispatchEvent(ii),ii.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,e,Zr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,Qr,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};oi.DEFAULT_UP=new q(0,1,0),oi.DEFAULT_MATRIX_AUTO_UPDATE=!0,oi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var si=class extends oi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ci={type:`move`},li=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ci)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new si;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ui={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},fi={h:0,s:0,l:0};function pi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var mi=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Fn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_r.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=_r.workingColorSpace){return this.r=e,this.g=t,this.b=n,_r.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=_r.workingColorSpace){if(e=ir(e,1),t=rr(t,0,1),n=rr(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=pi(i,r,e+1/3),this.g=pi(i,r,e),this.b=pi(i,r,e-1/3)}return _r.colorSpaceToWorking(this,r),this}setStyle(e,t=Fn){function n(t){t!==void 0&&parseFloat(t)<1&&W(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:W(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);W(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Fn){let n=ui[e.toLowerCase()];return n===void 0?W(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vr(e.r),this.g=vr(e.g),this.b=vr(e.b),this}copyLinearToSRGB(e){return this.r=yr(e.r),this.g=yr(e.g),this.b=yr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Fn){return _r.workingToColorSpace(hi.copy(this),e),Math.round(rr(hi.r*255,0,255))*65536+Math.round(rr(hi.g*255,0,255))*256+Math.round(rr(hi.b*255,0,255))}getHexString(e=Fn){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_r.workingColorSpace){_r.workingToColorSpace(hi.copy(this),t);let n=hi.r,r=hi.g,i=hi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=_r.workingColorSpace){return _r.workingToColorSpace(hi.copy(this),t),e.r=hi.r,e.g=hi.g,e.b=hi.b,e}getStyle(e=Fn){_r.workingToColorSpace(hi.copy(this),e);let t=hi.r,n=hi.g,r=hi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(di),this.setHSL(di.h+e,di.s+t,di.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(di),e.getHSL(fi);let n=ar(di.h,fi.h,t),r=ar(di.s,fi.s,t),i=ar(di.l,fi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hi=new mi;mi.NAMES=ui;var gi=class extends oi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ur,this.environmentIntensity=1,this.environmentRotation=new Ur,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},_i=new q,vi=new q,yi=new q,bi=new q,xi=new q,Si=new q,Ci=new q,wi=new q,Ti=new q,Ei=new q,Di=new Or,Oi=new Or,ki=new Or,Ai=class e{constructor(e=new q,t=new q,n=new q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),_i.subVectors(e,t),r.cross(_i);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){_i.subVectors(r,t),vi.subVectors(n,t),yi.subVectors(e,t);let a=_i.dot(_i),o=_i.dot(vi),s=_i.dot(yi),c=vi.dot(vi),l=vi.dot(yi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,bi)!==null&&bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,bi)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,bi.x),s.addScaledVector(a,bi.y),s.addScaledVector(o,bi.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Di.setScalar(0),Oi.setScalar(0),ki.setScalar(0),Di.fromBufferAttribute(e,t),Oi.fromBufferAttribute(e,n),ki.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Di,i.x),a.addScaledVector(Oi,i.y),a.addScaledVector(ki,i.z),a}static isFrontFacing(e,t,n,r){return _i.subVectors(n,t),vi.subVectors(e,t),_i.cross(vi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),_i.cross(vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;xi.subVectors(r,n),Si.subVectors(i,n),wi.subVectors(e,n);let s=xi.dot(wi),c=Si.dot(wi);if(s<=0&&c<=0)return t.copy(n);Ti.subVectors(e,r);let l=xi.dot(Ti),u=Si.dot(Ti);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(xi,a);Ei.subVectors(e,i);let f=xi.dot(Ei),p=Si.dot(Ei);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Si,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Ci.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Ci,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(xi,a).addScaledVector(Si,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ji=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Ni):Ni.fromBufferAttribute(r,t),Ni.applyMatrix4(e.matrixWorld),this.expandByPoint(Ni);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Pi.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Pi.copy(e.boundingBox)),Pi.applyMatrix4(e.matrixWorld),this.union(Pi)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ni),Ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Vi),Hi.subVectors(this.max,Vi),Fi.subVectors(e.a,Vi),Ii.subVectors(e.b,Vi),Li.subVectors(e.c,Vi),Ri.subVectors(Ii,Fi),zi.subVectors(Li,Ii),Bi.subVectors(Fi,Li);let t=[0,-Ri.z,Ri.y,0,-zi.z,zi.y,0,-Bi.z,Bi.y,Ri.z,0,-Ri.x,zi.z,0,-zi.x,Bi.z,0,-Bi.x,-Ri.y,Ri.x,0,-zi.y,zi.x,0,-Bi.y,Bi.x,0];return!Gi(t,Fi,Ii,Li,Hi)||(t=[1,0,0,0,1,0,0,0,1],!Gi(t,Fi,Ii,Li,Hi))?!1:(Ui.crossVectors(Ri,zi),t=[Ui.x,Ui.y,Ui.z],Gi(t,Fi,Ii,Li,Hi))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mi)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Mi=[new q,new q,new q,new q,new q,new q,new q,new q],Ni=new q,Pi=new ji,Fi=new q,Ii=new q,Li=new q,Ri=new q,zi=new q,Bi=new q,Vi=new q,Hi=new q,Ui=new q,Wi=new q;function Gi(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Wi.fromArray(e,a);let o=i.x*Math.abs(Wi.x)+i.y*Math.abs(Wi.y)+i.z*Math.abs(Wi.z),s=t.dot(Wi),c=n.dot(Wi),l=r.dot(Wi);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Ki=new q,qi=new K,Ji=0,Yi=class extends Qn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ji++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Bn,this.updateRanges=[],this.gpuType=Dt,this.version=0,this._normalizationScale=e===void 0?void 0:sr(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)qi.fromBufferAttribute(this,t),qi.applyMatrix3(e),this.setXY(t,qi.x,qi.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ki.fromBufferAttribute(this,t),Ki.applyMatrix3(e),this.setXYZ(t,Ki.x,Ki.y,Ki.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ki.fromBufferAttribute(this,t),Ki.applyMatrix4(e),this.setXYZ(t,Ki.x,Ki.y,Ki.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ki.fromBufferAttribute(this,t),Ki.applyNormalMatrix(e),this.setXYZ(t,Ki.x,Ki.y,Ki.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ki.fromBufferAttribute(this,t),Ki.transformDirection(e),this.setXYZ(t,Ki.x,Ki.y,Ki.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?cr(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?lr(e,this.array):Math.round(e*t)}},Xi=class extends Yi{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Zi=class extends Yi{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Y=class extends Yi{constructor(e,t,n){super(new Float32Array(e),t,n)}},Qi=new ji,$i=new q,ea=new q,ta=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Qi.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$i.subVectors(e,this.center);let t=$i.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector($i,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ea.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($i.copy(e.center).add(ea)),this.expandByPoint($i.copy(e.center).sub(ea))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},na=0,ra=new Nr,ia=new oi,aa=new q,oa=new ji,sa=new ji,ca=new q,la=class e extends Qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:na++}),this.uuid=nr(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Hn(e)?Zi:Xi)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new J().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ra.makeRotationFromQuaternion(e),this.applyMatrix4(ra),this}rotateX(e){return ra.makeRotationX(e),this.applyMatrix4(ra),this}rotateY(e){return ra.makeRotationY(e),this.applyMatrix4(ra),this}rotateZ(e){return ra.makeRotationZ(e),this.applyMatrix4(ra),this}translate(e,t,n){return ra.makeTranslation(e,t,n),this.applyMatrix4(ra),this}scale(e,t,n){return ra.makeScale(e,t,n),this.applyMatrix4(ra),this}lookAt(e){return ia.lookAt(e),ia.updateMatrix(),this.applyMatrix4(ia.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(aa).negate(),this.translate(aa.x,aa.y,aa.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Y(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&W(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ji);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)G(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];oa.setFromBufferAttribute(n),this.morphTargetsRelative?(ca.addVectors(this.boundingBox.min,oa.min),this.boundingBox.expandByPoint(ca),ca.addVectors(this.boundingBox.max,oa.max),this.boundingBox.expandByPoint(ca)):(this.boundingBox.expandByPoint(oa.min),this.boundingBox.expandByPoint(oa.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&G(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ta);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)G(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new q,1/0);else if(e){let n=this.boundingSphere.center;if(oa.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];sa.setFromBufferAttribute(n),this.morphTargetsRelative?(ca.addVectors(oa.min,sa.min),oa.expandByPoint(ca),ca.addVectors(oa.max,sa.max),oa.expandByPoint(ca)):(oa.expandByPoint(sa.min),oa.expandByPoint(sa.max))}oa.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)ca.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(ca));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)ca.fromBufferAttribute(a,t),o&&(aa.fromBufferAttribute(e,t),ca.add(aa)),r=Math.max(r,n.distanceToSquared(ca))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&G(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){G(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Yi(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new q,s[e]=new q;let l=new q,u=new q,d=new q,f=new K,p=new K,m=new K,h=new q,g=new q;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new q,b=new q,x=new q,S=new q;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Yi(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new q,i=new q,a=new q,o=new q,s=new q,c=new q,l=new q,u=new q;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ca.fromBufferAttribute(e,t),ca.normalize(),e.setXYZ(t,ca.x,ca.y,ca.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Yi(a,r,i)}if(this.index===null)return W(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ua=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Bn,this.updateRanges=[],this.version=0,this.uuid=nr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=da(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=da(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function da(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=nr()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var fa=new q,pa=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:sr(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)fa.fromBufferAttribute(this,t),fa.applyMatrix4(e),this.setXYZ(t,fa.x,fa.y,fa.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fa.fromBufferAttribute(this,t),fa.applyNormalMatrix(e),this.setXYZ(t,fa.x,fa.y,fa.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fa.fromBufferAttribute(this,t),fa.transformDirection(e),this.setXYZ(t,fa.x,fa.y,fa.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){qn(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Yi(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){qn(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?cr(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?lr(e,this.data.array):Math.round(e*t)}},ma=new q,ha=new q,ga=new J,_a=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ma.subVectors(n,t).cross(ha.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ma),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ga.getNormalMatrix(e),r=this.coplanarPoint(ma).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},va=0,ya=class extends Qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:va++}),this.uuid=nr(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mi(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zn,this.stencilZFail=zn,this.stencilZPass=zn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){W(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?W(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new mi().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new _a().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new K().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new K().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ba=class extends ya{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new mi(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},xa,Sa=new q,Ca=new q,wa=new q,Ta=new K,Ea=new K,Da=new Nr,Oa=new q,ka=new q,Aa=new q,ja=new K,Ma=new K,Na=new K,Pa=class extends oi{constructor(e=new ba){if(super(),this.isSprite=!0,this.type=`Sprite`,xa===void 0){xa=new la;let e=new ua(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);xa.setIndex([0,1,2,0,2,3]),xa.setAttribute(`position`,new pa(e,3,0,!1)),xa.setAttribute(`uv`,new pa(e,2,3,!1))}this.geometry=xa,this.material=e,this.center=new K(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&G(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),Ca.setFromMatrixScale(this.matrixWorld),Da.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),wa.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ca.multiplyScalar(-wa.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;Fa(Oa.set(-.5,-.5,0),wa,a,Ca,r,i),Fa(ka.set(.5,-.5,0),wa,a,Ca,r,i),Fa(Aa.set(.5,.5,0),wa,a,Ca,r,i),ja.set(0,0),Ma.set(1,0),Na.set(1,1);let o=e.ray.intersectTriangle(Oa,ka,Aa,!1,Sa);if(o===null&&(Fa(ka.set(-.5,.5,0),wa,a,Ca,r,i),Ma.set(0,1),o=e.ray.intersectTriangle(Oa,Aa,ka,!1,Sa),o===null))return;let s=e.ray.origin.distanceTo(Sa);s<e.near||s>e.far||t.push({distance:s,point:Sa.clone(),uv:Ai.getInterpolation(Sa,Oa,ka,Aa,ja,Ma,Na,new K),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Fa(e,t,n,r,i,a){Ta.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Ea.copy(Ta):(Ea.x=a*Ta.x-i*Ta.y,Ea.y=i*Ta.x+a*Ta.y),e.copy(t),e.x+=Ea.x,e.y+=Ea.y,e.applyMatrix4(Da)}var Ia=new q,La=new q,Ra=new q,za=new q,Ba=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ia)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ia.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ia.copy(this.origin).addScaledVector(this.direction,t),Ia.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){La.copy(e).add(t).multiplyScalar(.5),Ra.copy(t).sub(e).normalize(),za.copy(this.origin).sub(La);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Ra),o=za.dot(this.direction),s=-za.dot(Ra),c=za.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(La).addScaledVector(Ra,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ia.subVectors(e.center,this.origin);let n=Ia.dot(this.direction),r=Ia.dot(Ia)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ia)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,N=C/w,P=1/w,ne=T-te*D,re=E-N*D,ie=O-te*A,ae=k-N*A,F=j-te*M,I=ee-N*M,oe=F*ae-I*ie,L=ne*I-re*F,R=ie*re-ae*ne;if(r){if(oe<0||L<0||R<0)return null}else if((oe<0||L<0||R<0)&&(oe>0||L>0||R>0))return null;let se=oe+L+R;if(se===0)return null;let ce=P*(oe*D+L*A+R*M);return(se>0?ce<0:ce>0)?null:this.at(ce/se,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Va=class extends ya{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new mi(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ur,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ha=new Nr,Ua=new Ba,Wa=new ta,Ga=new q,Ka=new q,qa=new q,Ja=new q,Ya=new q,Xa=new q,Za=new q,Qa=new q,$a=class extends oi{constructor(e=new la,t=new Va){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Xa.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Ya.fromBufferAttribute(s,e),a?Xa.addScaledVector(Ya,r):Xa.addScaledVector(Ya.sub(t),r))}t.add(Xa)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wa.copy(n.boundingSphere),Wa.applyMatrix4(i),Ua.copy(e.ray).recast(e.near),Wa.containsPoint(Ua.origin)===!1&&(Ua.intersectSphere(Wa,Ga)===null||Ua.origin.distanceToSquared(Ga)>(e.far-e.near)**2)||(Ha.copy(i).invert(),Ua.copy(e.ray).applyMatrix4(Ha),(n.boundingBox===null||Ua.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Ua)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=to(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=to(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=to(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=to(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function eo(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Qa.copy(s),Qa.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Qa);return l<n.near||l>n.far?null:{distance:l,point:Qa.clone(),object:e}}function to(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Ka),e.getVertexPosition(c,qa),e.getVertexPosition(l,Ja);let u=eo(e,t,n,r,Ka,qa,Ja,Za);if(u){let e=new q;Ai.getBarycoord(Za,Ka,qa,Ja,e),i&&(u.uv=Ai.getInterpolatedAttribute(i,s,c,l,e,new K)),a&&(u.uv1=Ai.getInterpolatedAttribute(a,s,c,l,e,new K)),o&&(u.normal=Ai.getInterpolatedAttribute(o,s,c,l,e,new q),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new q,materialIndex:0};Ai.getNormal(Ka,qa,Ja,t.normal),u.face=t,u.barycoord=e}return u}var no=class extends Dr{constructor(e=null,t=1,n=1,r,i,a,o,s,c=ht,l=ht,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ro=new ta,io=new K(.5,.5),ao=new q,oo=class{constructor(e=new _a,t=new _a,n=new _a,r=new _a,i=new _a,a=new _a){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Vn,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ro.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ro.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ro)}intersectsSprite(e){return ro.center.set(0,0,0),ro.radius=.7071067811865476+io.distanceTo(e.center),ro.applyMatrix4(e.matrixWorld),this.intersectsSphere(ro)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ao.x=r.normal.x>0?e.max.x:e.min.x,ao.y=r.normal.y>0?e.max.y:e.min.y,ao.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ao)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},so=new Nr,co=class e{constructor(){this.coordinateSystem=Vn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];so.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new oo),n[e].setFromProjectionMatrix(so,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new oo),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},lo=class extends ya{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new mi(16777215),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},uo=new q,fo=new q,po=new Nr,mo=new Ba,ho=new ta,go=new q,_o=new q,vo=class extends oi{constructor(e=new la,t=new lo){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)uo.fromBufferAttribute(t,e-1),fo.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=uo.distanceTo(fo);e.setAttribute(`lineDistance`,new Y(n,1))}else W(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(r),ho.radius+=i,e.ray.intersectsSphere(ho)===!1)return;po.copy(r).invert(),mo.copy(e.ray).applyMatrix4(po);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=yo(this,e,mo,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=yo(this,e,mo,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=yo(this,e,mo,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=yo(this,e,mo,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function yo(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(uo.fromBufferAttribute(s,i),fo.fromBufferAttribute(s,a),n.distanceSqToSegment(uo,fo,go,_o)>r)return;go.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(go);if(!(c<t.near||c>t.far))return{distance:c,point:_o.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var bo=new q,xo=new q,So=class extends vo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)bo.fromBufferAttribute(t,e),xo.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+bo.distanceTo(xo);e.setAttribute(`lineDistance`,new Y(n,1))}else W(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},Co=class extends Dr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},wo=class extends Dr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},To=class extends Dr{constructor(e,t,n=Et,r,i,a,o=ht,s=ht,c,l=Lt,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Eo=class extends To{constructor(e,t=Et,n=301,r,i,a=ht,o=ht,s,c=Lt){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Do=class extends Dr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Oo=class e extends la{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Y(c,3)),this.setAttribute(`normal`,new Y(l,3)),this.setAttribute(`uv`,new Y(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new q;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ko=class e extends la{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new Y(u,3)),this.setAttribute(`normal`,new Y(d,3)),this.setAttribute(`uv`,new Y(f,2));function _(){let a=new q,_=new q,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new K,m=new q,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ao=new q,jo=new q,Mo=new q,No=new Ai,Po=class extends la{constructor(e=null,t=1){if(super(),this.type=`EdgesGeometry`,this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=1e4,r=Math.cos(er*t),i=e.getIndex(),a=e.getAttribute(`position`),o=i?i.count:a.count,s=[0,0,0],c=[`a`,`b`,`c`],l=[,,,],u=new Map,d=[];for(let e=0;e<o;e+=3){i?(s[0]=i.getX(e),s[1]=i.getX(e+1),s[2]=i.getX(e+2)):(s[0]=e,s[1]=e+1,s[2]=e+2);let{a:t,b:o,c:f}=No;if(t.fromBufferAttribute(a,s[0]),o.fromBufferAttribute(a,s[1]),f.fromBufferAttribute(a,s[2]),No.getNormal(Mo),l[0]=`${Math.round(t.x*n)},${Math.round(t.y*n)},${Math.round(t.z*n)}`,l[1]=`${Math.round(o.x*n)},${Math.round(o.y*n)},${Math.round(o.z*n)}`,l[2]=`${Math.round(f.x*n)},${Math.round(f.y*n)},${Math.round(f.z*n)}`,l[0]!==l[1]&&l[1]!==l[2]&&l[2]!==l[0])for(let e=0;e<3;e++){let t=(e+1)%3,n=l[e],i=l[t],a=No[c[e]],o=No[c[t]],f=`${n}_${i}`,p=`${i}_${n}`,m=u.get(p);m?(Mo.dot(m.normal)<=r&&(d.push(a.x,a.y,a.z),d.push(o.x,o.y,o.z)),u.set(p,null)):u.has(f)||u.set(f,{index0:s[e],index1:s[t],normal:Mo.clone()})}}for(let e of u.values())if(e){let{index0:t,index1:n}=e;Ao.fromBufferAttribute(a,t),jo.fromBufferAttribute(a,n),d.push(Ao.x,Ao.y,Ao.z),d.push(jo.x,jo.y,jo.z)}this.setAttribute(`position`,new Y(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Fo=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){W(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new K:new q);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new q,r=[],i=[],a=[],o=new q,s=new Nr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new q)}i[0]=new q,a[0]=new q;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(rr(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(rr(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Io=class extends Fo{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new K){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Lo=class extends Io{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Ro(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var zo=new q,Bo=new q,Vo=new Ro,Ho=new Ro,Uo=new Ro,Wo=class extends Fo{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new q){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(Bo.subVectors(r[0],r[1]).add(r[0]),c=Bo);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(zo.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=zo),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Vo.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),Ho.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),Uo.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(Vo.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),Ho.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),Uo.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(Vo.calc(s),Ho.calc(s),Uo.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new q().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Go(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Ko(e,t){let n=1-e;return n*n*t}function qo(e,t){return 2*(1-e)*e*t}function Jo(e,t){return e*e*t}function Yo(e,t,n,r){return Ko(e,t)+qo(e,n)+Jo(e,r)}function Xo(e,t){let n=1-e;return n*n*n*t}function Zo(e,t){let n=1-e;return 3*n*n*e*t}function Qo(e,t){return 3*(1-e)*e*e*t}function $o(e,t){return e*e*e*t}function es(e,t,n,r,i){return Xo(e,t)+Zo(e,n)+Qo(e,r)+$o(e,i)}var ts=class extends Fo{constructor(e=new K,t=new K,n=new K,r=new K){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new K){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(es(e,r.x,i.x,a.x,o.x),es(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ns=class extends Fo{constructor(e=new q,t=new q,n=new q,r=new q){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new q){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(es(e,r.x,i.x,a.x,o.x),es(e,r.y,i.y,a.y,o.y),es(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},rs=class extends Fo{constructor(e=new K,t=new K){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new K){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new K){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},is=class extends Fo{constructor(e=new q,t=new q){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new q){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},as=class extends Fo{constructor(e=new K,t=new K,n=new K){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new K){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Yo(e,r.x,i.x,a.x),Yo(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},os=class extends Fo{constructor(e=new q,t=new q,n=new q){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new q){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Yo(e,r.x,i.x,a.x),Yo(e,r.y,i.y,a.y),Yo(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ss=class extends Fo{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new K){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Go(o,s.x,c.x,l.x,u.x),Go(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new K().fromArray(n))}return this}},cs=Object.freeze({__proto__:null,ArcCurve:Lo,CatmullRomCurve3:Wo,CubicBezierCurve:ts,CubicBezierCurve3:ns,EllipseCurve:Io,LineCurve:rs,LineCurve3:is,QuadraticBezierCurve:as,QuadraticBezierCurve3:os,SplineCurve:ss}),ls=class extends Fo{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new cs[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new cs[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},us=class extends ls{constructor(e){super(),this.type=`Path`,this.currentPoint=new K,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new rs(this.currentPoint.clone(),new K(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new as(this.currentPoint.clone(),new K(e,t),new K(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new ts(this.currentPoint.clone(),new K(e,t),new K(n,r),new K(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new ss([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Io(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ds=class extends us{constructor(e){super(e),this.uuid=nr(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new us().fromJSON(n))}return this}};function fs(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=ps(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=bs(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return hs(a,o,n,s,c,l,0),o}function ps(e,t,n,r,i){let a;if(i===Ws(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Vs(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Vs(i/r|0,e[i],e[i+1],a);return a&&Ns(a,a.next)&&(Hs(a),a=a.next),a}function ms(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Ns(n,n.next)||Ms(n.prev,n,n.next)===0)){if(Hs(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function hs(e,t,n,r,i,a,o){if(!e)return;!o&&a&&Ts(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?_s(e,r,i,a):gs(e))t.push(c.i,e.i,l.i),Hs(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=vs(ms(e),t),hs(e,t,n,r,i,a,2)):o===2&&ys(e,t,n,r,i,a):hs(ms(e),t,n,r,i,a,1);break}}}function gs(e){let t=e.prev,n=e,r=e.next;if(Ms(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&As(i,s,a,c,o,l,m.x,m.y)&&Ms(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function _s(e,t,n,r){let i=e.prev,a=e,o=e.next;if(Ms(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Ds(p,m,t,n,r),v=Ds(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&As(s,u,c,d,l,f,y.x,y.y)&&Ms(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&As(s,u,c,d,l,f,b.x,b.y)&&Ms(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&As(s,u,c,d,l,f,y.x,y.y)&&Ms(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&As(s,u,c,d,l,f,b.x,b.y)&&Ms(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function vs(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Ns(r,i)&&Ps(r,n,n.next,i)&&Rs(r,i)&&Rs(i,r)&&(t.push(r.i,n.i,i.i),Hs(n),Hs(n.next),n=e=i),n=n.next}while(n!==e);return ms(n)}function ys(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&js(o,e)){let s=Bs(o,e);o=ms(o,o.next),s=ms(s,s.next),hs(o,t,n,r,i,a,0),hs(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function bs(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=ps(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Os(o))}i.sort(xs);for(let e=0;e<i.length;e++)n=Ss(i[e],n);return n}function xs(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function Ss(e,t){let n=Cs(e,t);if(!n)return t;let r=Bs(n,e);return ms(r,r.next),ms(n,n.next)}function Cs(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Ns(e,n))return n;do{if(Ns(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&ks(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Rs(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&ws(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function ws(e,t){return Ms(e.prev,e,t.prev)<0&&Ms(t.next,e,e.next)<0}function Ts(e,t,n,r){let i=e;do i.z===0&&(i.z=Ds(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,Es(i)}function Es(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Ds(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Os(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function ks(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function As(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&ks(e,t,n,r,i,a,o,s)}function js(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Ls(e,t)&&(Rs(e,t)&&Rs(t,e)&&zs(e,t)&&(Ms(e.prev,e,t.prev)||Ms(e,t.prev,t))||Ns(e,t)&&Ms(e.prev,e,e.next)>0&&Ms(t.prev,t,t.next)>0)}function Ms(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Ns(e,t){return e.x===t.x&&e.y===t.y}function Ps(e,t,n,r){let i=Is(Ms(e,t,n)),a=Is(Ms(e,t,r)),o=Is(Ms(n,r,e)),s=Is(Ms(n,r,t));return!!(i!==a&&o!==s||i===0&&Fs(e,n,t)||a===0&&Fs(e,r,t)||o===0&&Fs(n,e,r)||s===0&&Fs(n,t,r))}function Fs(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Is(e){return e>0?1:e<0?-1:0}function Ls(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Ps(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Rs(e,t){return Ms(e.prev,e,e.next)<0?Ms(e,t,e.next)>=0&&Ms(e,e.prev,t)>=0:Ms(e,t,e.prev)<0||Ms(e,e.next,t)<0}function zs(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function Bs(e,t){let n=Us(e.i,e.x,e.y),r=Us(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Vs(e,t,n,r){let i=Us(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Hs(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Us(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ws(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var Gs=class{static triangulate(e,t,n=2){return fs(e,t,n)}},Ks=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];qs(e),Js(n,e);let a=e.length;t.forEach(qs);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,Js(n,t[e]);let o=Gs.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function qs(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Js(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Ys=class e extends la{constructor(e=new ds([new K(.5,.5),new K(-.5,.5),new K(-.5,-.5),new K(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++){let n=e[t];a(n)}this.setAttribute(`position`,new Y(r,3)),this.setAttribute(`uv`,new Y(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?Xs:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new q,b=new q,x=new q}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!Ks.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];Ks.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||G(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new K(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new K(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let ee=[],M,te=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];M=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),M[e]=A(t[e],t[r],t[i]);ee.push(M),te=te.concat(M)}let N;if(p===0)N=Ks.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);F(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];M=ee[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],M[e],a);F(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}N=Ks.triangulateShape(e,t)}let P=N.length,ne=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],te[e],ne):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),F(x.x,x.y,x.z)):F(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],te[t],ne):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),F(x.x,x.y,x.z)):F(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);F(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];M=ee[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],M[e],r);_?F(i.x,i.y+g[s-1].y,g[s-1].x+n):F(i.x,i.y,c+n)}}}re(),ie();function re(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<P;e++){let n=N[e];I(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<P;e++){let n=N[e];I(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<P;e++){let t=N[e];I(t[2],t[1],t[0])}for(let e=0;e<P;e++){let t=N[e];I(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)}function ie(){let e=r.length/3,t=0;ae(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ae(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function ae(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);oe(t+r+n,t+i+n,t+i+a,t+r+a)}}}function F(e,t,n){a.push(e),a.push(t),a.push(n)}function I(e,t,i){L(e),L(t),L(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);R(o[0]),R(o[1]),R(o[2])}function oe(e,t,i,a){L(e),L(t),L(a),L(t),L(i),L(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);R(s[0]),R(s[1]),R(s[3]),R(s[1]),R(s[2]),R(s[3])}function L(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function R(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Zs(t,n,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new cs[i.type]().fromJSON(i)),new e(r,t.options)}},Xs={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new K(a,o),new K(s,c),new K(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new K(o,1-c),new K(l,1-d),new K(f,1-m),new K(h,1-_)]:[new K(s,1-c),new K(u,1-d),new K(p,1-m),new K(g,1-_)]}};function Zs(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var Qs=class e extends la{constructor(e=[new K(0,-.5),new K(.5,0),new K(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=rr(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new q,d=new K,f=new q,p=new q,m=new q,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new Y(a,3)),this.setAttribute(`uv`,new Y(o,2)),this.setAttribute(`normal`,new Y(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},$s=class e extends la{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Y(p,3)),this.setAttribute(`normal`,new Y(m,3)),this.setAttribute(`uv`,new Y(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ec=class e extends la{constructor(e=new ds([new K(0,.5),new K(-.5,-.5),new K(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new Y(r,3)),this.setAttribute(`normal`,new Y(i,3)),this.setAttribute(`uv`,new Y(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;Ks.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];Ks.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=Ks.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return tc(t,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function tc(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var nc=class e extends la{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new q,d=new q,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Y(p,3)),this.setAttribute(`normal`,new Y(m,3)),this.setAttribute(`uv`,new Y(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},rc=class e extends la{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new q,f=new q,p=new q;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new Y(c,3)),this.setAttribute(`normal`,new Y(l,3)),this.setAttribute(`uv`,new Y(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},ic=class e extends la{constructor(e=new os(new q(-1,-1,0),new q(-1,1,0),new q(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new q,s=new q,c=new K,l=new q,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new Y(u,3)),this.setAttribute(`normal`,new Y(d,3)),this.setAttribute(`uv`,new Y(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new cs[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ac(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(sc(i))i.isRenderTargetTexture?(W(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(sc(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function oc(e){let t={};for(let n=0;n<e.length;n++){let r=ac(e[n]);for(let e in r)t[e]=r[e]}return t}function sc(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function cc(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function lc(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_r.workingColorSpace}var uc={clone:ac,merge:oc},dc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fc=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pc=class extends ya{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dc,this.fragmentShader=fc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ac(e.uniforms),this.uniformsGroups=cc(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new mi().setHex(r.value);break;case`v2`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new q().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Or().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new J().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Nr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},mc=class extends pc{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},hc=class extends ya{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new mi(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mi(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ur,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},gc=class extends ya{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Pn,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_c=class extends ya{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function vc(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function yc(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var bc=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},xc=class extends bc{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jn,endingEnd:jn}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Mn:i=e,o=2*t-n;break;case Nn:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Mn:a=e,s=2*n-t;break;case Nn:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Sc=class extends bc{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Cc=class extends bc{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},wc=class extends bc{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Dc(n,t,g,y,r);i[p]=Tc(x,o,_,b,m)}return i}};function Tc(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Ec(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Dc(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Tc(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Ec(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Oc=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=vc(t,this.TimeBufferType),this.values=vc(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:vc(e.times,Array),values:vc(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),yc(e.settings)&&(n.settings={inTangents:vc(e.settings.inTangents,Array),outTangents:vc(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Sc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new wc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Dn:t=this.InterpolantFactoryMethodDiscrete;break;case On:t=this.InterpolantFactoryMethodLinear;break;case kn:t=this.InterpolantFactoryMethodSmooth;break;case An:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return W(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Dn;case this.InterpolantFactoryMethodLinear:return On;case this.InterpolantFactoryMethodSmooth:return kn;case this.InterpolantFactoryMethodBezier:return An}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;yc(this.settings)&&(kc(this.settings.inTangents,e),kc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;yc(this.settings)&&(Ac(this.settings.inTangents,e),Ac(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(G(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(G(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){G(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){G(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Un(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){G(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===kn,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,yc(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function kc(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Ac(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Oc.prototype.ValueTypeName=``,Oc.prototype.TimeBufferType=Float32Array,Oc.prototype.ValueBufferType=Float32Array,Oc.prototype.DefaultInterpolation=On;var jc=class extends Oc{constructor(e,t,n){super(e,t,n)}};jc.prototype.ValueTypeName=`bool`,jc.prototype.ValueBufferType=Array,jc.prototype.DefaultInterpolation=Dn,jc.prototype.InterpolantFactoryMethodLinear=void 0,jc.prototype.InterpolantFactoryMethodSmooth=void 0;var Mc=class extends Oc{constructor(e,t,n,r){super(e,t,n,r)}};Mc.prototype.ValueTypeName=`color`;var Nc=class extends Oc{constructor(e,t,n,r){super(e,t,n,r)}};Nc.prototype.ValueTypeName=`number`;var Pc=class extends bc{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ur.slerpFlat(i,0,a,c-o,a,c,s);return i}},Fc=class extends Oc{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Pc(this.times,this.values,this.getValueSize(),e)}};Fc.prototype.ValueTypeName=`quaternion`,Fc.prototype.InterpolantFactoryMethodSmooth=void 0;var Ic=class extends Oc{constructor(e,t,n){super(e,t,n)}};Ic.prototype.ValueTypeName=`string`,Ic.prototype.ValueBufferType=Array,Ic.prototype.DefaultInterpolation=Dn,Ic.prototype.InterpolantFactoryMethodLinear=void 0,Ic.prototype.InterpolantFactoryMethodSmooth=void 0;var Lc=class extends Oc{constructor(e,t,n,r){super(e,t,n,r)}};Lc.prototype.ValueTypeName=`vector`;var Rc=class extends oi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new mi(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},zc=new Nr,Bc=new q,Vc=new q,Hc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new K(512,512),this.mapType=xt,this.map=null,this.mapPass=null,this.matrix=new Nr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new oo,this._frameExtents=new K(1,1),this._viewportCount=1,this._viewports=[new Or(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Bc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bc),Vc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){zc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(zc,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(zc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Uc=new q,Wc=new ur,Gc=new q,Kc=class extends oi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Nr,this.projectionMatrix=new Nr,this.projectionMatrixInverse=new Nr,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Uc,Wc,Gc),Gc.x===1&&Gc.y===1&&Gc.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uc,Wc,Gc.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Uc,Wc,Gc),Gc.x===1&&Gc.y===1&&Gc.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uc,Wc,Gc.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},qc=new q,Jc=new K,Yc=new K,Xc=class extends Kc{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=tr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(er*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tr*2*Math.atan(Math.tan(er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){qc.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qc.x,qc.y).multiplyScalar(-e/qc.z),qc.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qc.x,qc.y).multiplyScalar(-e/qc.z)}getViewSize(e,t){return this.getViewBounds(e,Jc,Yc),t.subVectors(Yc,Jc)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(er*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Zc=class extends Kc{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Qc=class extends Hc{constructor(){super(new Zc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$c=class extends Rc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(oi.DEFAULT_UP),this.updateMatrix(),this.target=new oi,this.shadow=new Qc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},el=-90,tl=1,nl=class extends oi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Xc(el,tl,e,t);r.layers=this.layers,this.add(r);let i=new Xc(el,tl,e,t);i.layers=this.layers,this.add(i);let a=new Xc(el,tl,e,t);a.layers=this.layers,this.add(a);let o=new Xc(el,tl,e,t);o.layers=this.layers,this.add(o);let s=new Xc(el,tl,e,t);s.layers=this.layers,this.add(s);let c=new Xc(el,tl,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},rl=class extends Xc{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},il=`\\[\\]\\.:\\/`,al=RegExp(`[\\[\\]\\.:\\/]`,`g`),ol=`[^\\[\\]\\.:\\/]`,sl=`[^`+il.replace(`\\.`,``)+`]`,cl=`((?:WC+[\\/:])*)`.replace(`WC`,ol),ll=`(WCOD+)?`.replace(`WCOD`,sl),ul=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ol),dl=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ol),fl=RegExp(`^`+cl+ll+ul+dl+`$`),pl=[`material`,`materials`,`bones`,`map`],ml=class{constructor(e,t,n){let r=n||hl.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},hl=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(al,``)}static parseTrackName(e){let t=fl.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);pl.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){W(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){G(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){G(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){G(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){G(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){G(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){G(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){G(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;G(`PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){G(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){G(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};hl.Composite=ml,hl.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},hl.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},hl.prototype.GetterByBindingType=[hl.prototype._getValue_direct,hl.prototype._getValue_array,hl.prototype._getValue_arrayElement,hl.prototype._getValue_toArray],hl.prototype.SetterByBindingTypeAndVersioning=[[hl.prototype._setValue_direct,hl.prototype._setValue_direct_setNeedsUpdate,hl.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[hl.prototype._setValue_array,hl.prototype._setValue_array_setNeedsUpdate,hl.prototype._setValue_array_setMatrixWorldNeedsUpdate],[hl.prototype._setValue_arrayElement,hl.prototype._setValue_arrayElement_setNeedsUpdate,hl.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[hl.prototype._setValue_fromArray,hl.prototype._setValue_fromArray_setNeedsUpdate,hl.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gl=new Nr,_l=class{constructor(e,t,n=0,r=1/0){this.ray=new Ba(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Wr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):G(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return gl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gl),this}intersectObject(e,t=!0,n=[]){return yl(e,this,n,t),n.sort(vl),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)yl(e[r],this,n,t);return n.sort(vl),n}};function vl(e,t){return e.distance-t.distance}function yl(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)yl(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function bl(e,t,n,r){let i=xl(r);switch(n){case Pt:return e*t;case zt:return e*t/i.components*i.byteLength;case Bt:return e*t/i.components*i.byteLength;case Vt:return e*t*2/i.components*i.byteLength;case Ht:return e*t*2/i.components*i.byteLength;case Ft:return e*t*3/i.components*i.byteLength;case It:return e*t*4/i.components*i.byteLength;case Ut:return e*t*4/i.components*i.byteLength;case Wt:case Gt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Kt:case qt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Yt:case Zt:return Math.max(e,16)*Math.max(t,8)/4;case Jt:case Xt:return Math.max(e,8)*Math.max(t,8)/2;case Qt:case $t:case tn:case nn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case en:case rn:case an:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case on:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case sn:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case cn:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ln:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case un:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case dn:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case fn:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case pn:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case mn:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case hn:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case gn:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case _n:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case vn:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case yn:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case bn:case xn:case Sn:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Cn:case wn:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Tn:case En:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function xl(e){switch(e){case xt:case St:return{byteLength:1,components:1};case wt:case Ct:case Ot:return{byteLength:2,components:1};case kt:case At:return{byteLength:2,components:4};case Et:case Tt:case Dt:return{byteLength:4,components:1};case Mt:case Nt:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?W(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Sl(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Cl(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var X={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Z={common:{diffuse:{value:new mi(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new J},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new J}},envmap:{envMap:{value:null},envMapRotation:{value:new J},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new J}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new J}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new J},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new J},normalScale:{value:new K(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new J},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new J}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new J}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new J}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mi(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new mi(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0},uvTransform:{value:new J}},sprite:{diffuse:{value:new mi(16777215)},opacity:{value:1},center:{value:new K(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new J},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0}}},wl={basic:{uniforms:oc([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:X.meshbasic_vert,fragmentShader:X.meshbasic_frag},lambert:{uniforms:oc([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new mi(0)},envMapIntensity:{value:1}}]),vertexShader:X.meshlambert_vert,fragmentShader:X.meshlambert_frag},phong:{uniforms:oc([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new mi(0)},specular:{value:new mi(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:X.meshphong_vert,fragmentShader:X.meshphong_frag},standard:{uniforms:oc([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new mi(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag},toon:{uniforms:oc([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new mi(0)}}]),vertexShader:X.meshtoon_vert,fragmentShader:X.meshtoon_frag},matcap:{uniforms:oc([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:X.meshmatcap_vert,fragmentShader:X.meshmatcap_frag},points:{uniforms:oc([Z.points,Z.fog]),vertexShader:X.points_vert,fragmentShader:X.points_frag},dashed:{uniforms:oc([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:X.linedashed_vert,fragmentShader:X.linedashed_frag},depth:{uniforms:oc([Z.common,Z.displacementmap]),vertexShader:X.depth_vert,fragmentShader:X.depth_frag},normal:{uniforms:oc([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:X.meshnormal_vert,fragmentShader:X.meshnormal_frag},sprite:{uniforms:oc([Z.sprite,Z.fog]),vertexShader:X.sprite_vert,fragmentShader:X.sprite_frag},background:{uniforms:{uvTransform:{value:new J},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:X.background_vert,fragmentShader:X.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new J}},vertexShader:X.backgroundCube_vert,fragmentShader:X.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:X.cube_vert,fragmentShader:X.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:X.equirect_vert,fragmentShader:X.equirect_frag},distance:{uniforms:oc([Z.common,Z.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:X.distance_vert,fragmentShader:X.distance_frag},shadow:{uniforms:oc([Z.lights,Z.fog,{color:{value:new mi(0)},opacity:{value:1}}]),vertexShader:X.shadow_vert,fragmentShader:X.shadow_frag}};wl.physical={uniforms:oc([wl.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new J},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new J},clearcoatNormalScale:{value:new K(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new J},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new J},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new J},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new J},sheen:{value:0},sheenColor:{value:new mi(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new J},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new J},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new J},transmissionSamplerSize:{value:new K},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new J},attenuationDistance:{value:0},attenuationColor:{value:new mi(0)},specularColor:{value:new mi(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new J},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new J},anisotropyVector:{value:new K},anisotropyMap:{value:null},anisotropyMapTransform:{value:new J}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag};var Tl={r:0,b:0,g:0},El=new Nr,Dl=new J;Dl.set(-1,0,0,0,1,0,0,0,1);function Ol(e,t,n,r,i,a){let o=new mi(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new $a(new Oo(1,1,1),new pc({name:`BackgroundCubeMaterial`,uniforms:ac(wl.backgroundCube.uniforms),vertexShader:wl.backgroundCube.vertexShader,fragmentShader:wl.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(El.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Dl),l.material.toneMapped=_r.getTransfer(i.colorSpace)!==Rn,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new $a(new $s(2,2),new pc({name:`BackgroundMaterial`,uniforms:ac(wl.background.uniforms),vertexShader:wl.background.vertexShader,fragmentShader:wl.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=_r.getTransfer(i.colorSpace)!==Rn,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Tl,lc(e)),n.buffers.color.setClear(Tl.r,Tl.g,Tl.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function kl(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Al(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function jl(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(W(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&W(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&W(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Ml(e){let t=this,n=null,r=0,i=!1,a=!1,o=new _a,s=new J,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Nl=class extends Ar{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Co(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Oo(5,5,5),i=new pc({name:`CubemapFromEquirect`,uniforms:ac(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new $a(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=vt),new nl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Pl=256,Fl=3,Il=20,Ll=256,Rl=16,zl=3,Bl=new q,Vl=new mi,Hl=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new nl(1,10,null),this._boxMesh=new $a(new Oo(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Bl}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Vl));let h=new nl(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Pl,or(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Pl:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ul(e,!1,!1),n=Math.log2(e)-Fl;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ul(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yl()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Jl()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Gl(),this._integrationMaterial=Kl());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Rl);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-zl)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Ll*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ql());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Ul(e,t,n){return new Nl(e,{minFilter:bt,generateMipmaps:t,type:Ot,colorSpace:In,depthBuffer:n})}function Wl(e,t,n){return new pc({name:e,uniforms:t,vertexShader:X.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Gl(){return Wl(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ll}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Kl(){return Wl(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Rl}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ql(){return Wl(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Il}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Jl(){return Wl(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Yl(){return Wl(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Xl(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new Nl(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Hl(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Hl(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Zl(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Yn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Ql(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Zi:Xi)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function $l(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function eu(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:G(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function tu(e,t,n){let r=new WeakMap,i=new Or;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new jr(h,p,m,u);g.type=Dt,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new K(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function nu(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var ru={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function iu(e,t,n,r,i,a){let o=new Ar(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new la;u.setAttribute(`position`,new Y([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Y([0,2,0,0,2,0],2));let d=new mc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new $a(u,d),p=new Zc(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Ar(t,n,{type:Ot,depthBuffer:!1,stencilBuffer:!1}),c=new Ar(t,n,{type:Ot,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new To(t,n),a===!0&&(l.format=Rt,l.type=jt)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},_r.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=ru[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var au=new Dr,ou=new To(1,1),su=new Eo(1),cu=new jr,lu=new Mr,uu=new Co,du=[],fu=[],pu=new Float32Array(16),mu=new Float32Array(9),hu=new Float32Array(4);function gu(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=du[i];if(a===void 0&&(a=new Float32Array(i),du[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function _u(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function vu(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function yu(e,t){let n=fu[t];n===void 0&&(n=new Int32Array(t),fu[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function bu(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function xu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_u(n,t))return;e.uniform2fv(this.addr,t),vu(n,t)}}function Su(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(_u(n,t))return;e.uniform3fv(this.addr,t),vu(n,t)}}function Cu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_u(n,t))return;e.uniform4fv(this.addr,t),vu(n,t)}}function wu(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_u(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),vu(n,t)}else{if(_u(n,r))return;hu.set(r),e.uniformMatrix2fv(this.addr,!1,hu),vu(n,r)}}function Tu(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_u(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),vu(n,t)}else{if(_u(n,r))return;mu.set(r),e.uniformMatrix3fv(this.addr,!1,mu),vu(n,r)}}function Eu(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_u(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),vu(n,t)}else{if(_u(n,r))return;pu.set(r),e.uniformMatrix4fv(this.addr,!1,pu),vu(n,r)}}function Du(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Ou(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_u(n,t))return;e.uniform2iv(this.addr,t),vu(n,t)}}function ku(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(_u(n,t))return;e.uniform3iv(this.addr,t),vu(n,t)}}function Au(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_u(n,t))return;e.uniform4iv(this.addr,t),vu(n,t)}}function ju(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Mu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_u(n,t))return;e.uniform2uiv(this.addr,t),vu(n,t)}}function Nu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(_u(n,t))return;e.uniform3uiv(this.addr,t),vu(n,t)}}function Pu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_u(n,t))return;e.uniform4uiv(this.addr,t),vu(n,t)}}function Fu(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Iu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Fu(ou):au,n.setTexture2D(t||a,i)}function Lu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||lu,i)}function Ru(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Fu(su):uu,n.setTextureCube(t||a,i)}function zu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||cu,i)}function Bu(e){switch(e){case 5126:return bu;case 35664:return xu;case 35665:return Su;case 35666:return Cu;case 35674:return wu;case 35675:return Tu;case 35676:return Eu;case 5124:case 35670:return Du;case 35667:case 35671:return Ou;case 35668:case 35672:return ku;case 35669:case 35673:return Au;case 5125:return ju;case 36294:return Mu;case 36295:return Nu;case 36296:return Pu;case 35678:case 36198:case 36298:case 36306:case 35682:return Iu;case 35679:case 36299:case 36307:return Lu;case 35680:case 36300:case 36308:case 36293:return Ru;case 36289:case 36303:case 36311:case 36292:return zu}}function Vu(e,t){e.uniform1fv(this.addr,t)}function Hu(e,t){let n=gu(t,this.size,2);e.uniform2fv(this.addr,n)}function Uu(e,t){let n=gu(t,this.size,3);e.uniform3fv(this.addr,n)}function Wu(e,t){let n=gu(t,this.size,4);e.uniform4fv(this.addr,n)}function Gu(e,t){let n=gu(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Ku(e,t){let n=gu(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function qu(e,t){let n=gu(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Ju(e,t){e.uniform1iv(this.addr,t)}function Yu(e,t){e.uniform2iv(this.addr,t)}function Xu(e,t){e.uniform3iv(this.addr,t)}function Zu(e,t){e.uniform4iv(this.addr,t)}function Qu(e,t){e.uniform1uiv(this.addr,t)}function $u(e,t){e.uniform2uiv(this.addr,t)}function ed(e,t){e.uniform3uiv(this.addr,t)}function td(e,t){e.uniform4uiv(this.addr,t)}function nd(e,t,n){let r=this.cache,i=t.length,a=yu(n,i);_u(r,a)||(e.uniform1iv(this.addr,a),vu(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Fu(ou):au;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function rd(e,t,n){let r=this.cache,i=t.length,a=yu(n,i);_u(r,a)||(e.uniform1iv(this.addr,a),vu(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||lu,a[e])}function id(e,t,n){let r=this.cache,i=t.length,a=yu(n,i);_u(r,a)||(e.uniform1iv(this.addr,a),vu(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Fu(su):uu;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function ad(e,t,n){let r=this.cache,i=t.length,a=yu(n,i);_u(r,a)||(e.uniform1iv(this.addr,a),vu(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||cu,a[e])}function od(e){switch(e){case 5126:return Vu;case 35664:return Hu;case 35665:return Uu;case 35666:return Wu;case 35674:return Gu;case 35675:return Ku;case 35676:return qu;case 5124:case 35670:return Ju;case 35667:case 35671:return Yu;case 35668:case 35672:return Xu;case 35669:case 35673:return Zu;case 5125:return Qu;case 36294:return $u;case 36295:return ed;case 36296:return td;case 35678:case 36198:case 36298:case 36306:case 35682:return nd;case 35679:case 36299:case 36307:return rd;case 35680:case 36300:case 36308:case 36293:return id;case 36289:case 36303:case 36311:case 36292:return ad}}var sd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Bu(t.type)}},cd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=od(t.type)}},ld=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ud=/(\w+)(\])?(\[|\.)?/g;function dd(e,t){e.seq.push(t),e.map[t.id]=t}function fd(e,t,n){let r=e.name,i=r.length;for(ud.lastIndex=0;;){let a=ud.exec(r),o=ud.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){dd(n,l===void 0?new sd(s,e,t):new cd(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new ld(s),dd(n,e)),n=e}}}var pd=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);fd(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function md(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var hd=37297,gd=0;function _d(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var vd=new J;function yd(e){_r._getMatrix(vd,_r.workingColorSpace,e);let t=`mat3( ${vd.elements.map(e=>e.toFixed(4))} )`;switch(_r.getTransfer(e)){case Ln:return[t,`LinearTransferOETF`];case Rn:return[t,`sRGBTransferOETF`];default:return W(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function bd(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+_d(e.getShaderSource(t),r)}return i}function xd(e,t){let n=yd(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Sd={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Cd(e,t){let n=Sd[t];return n===void 0?(W(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var wd=new q;function Td(){return _r.getLuminanceCoefficients(wd),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${wd.x.toFixed(4)}, ${wd.y.toFixed(4)}, ${wd.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Ed(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(kd).join(`
`)}function Dd(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Od(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function kd(e){return e!==``}function Ad(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function jd(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Md=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nd(e){return e.replace(Md,Pd)}function Pd(e,t){let n=X[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Nd(n)}var Fd=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Id(e){return e.replace(Fd,Ld)}function Ld(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Rd(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var zd={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Bd(e){return zd[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Vd={302:`ENVMAP_MODE_REFRACTION`};function Hd(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Vd[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Ud={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Wd(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Ud[e.combine]||`ENVMAP_BLENDING_NONE`}function Gd(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Bd(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Hd(n),d=Wd(n),f=Ed(n),p=Dd(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(kd).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(kd).join(`
`),g.length>0&&(g+=`
`)):(h=[Rd(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(kd).join(`
`),g=[Rd(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:X.tonemapping_pars_fragment,n.toneMapping===0?``:Cd(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,X.colorspace_pars_fragment,xd(`linearToOutputTexel`,n.outputColorSpace),Td(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(kd).join(`
`)),o=Nd(o),o=Ad(o,n),o=jd(o,n),s=Nd(s),s=Ad(s,n),s=jd(s,n),o=Id(o),s=Id(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=md(i,i.VERTEX_SHADER,v),x=md(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=bd(i,b,`vertex`),n=bd(i,x,`fragment`);G(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):W(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new pd(i,m),w=Od(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,hd)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=gd++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Kd=0,qd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Jd(e),t.set(e,n)),n}},Jd=class{constructor(e){this.id=Kd++,this.code=e,this.usedTimes=0}};function Yd(e){return e===1030||e===37490||e===36285}function Xd(e,t,n,r,i,a){let o=new Wr,s=new qd,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&W(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=wl[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),ee=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,te=!!i.map,N=!!i.matcap,P=!!b,ne=P&&b.isPMREMTexture===!0,re=!!i.aoMap,ie=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,F=!!i.normalMap,I=!!i.displacementMap,oe=!!i.emissiveMap,L=!!i.metalnessMap,R=!!i.roughnessMap,se=i.anisotropy>0,ce=i.clearcoat>0,le=i.diffuseRoughness>0,ue=i.dispersion>0,de=i.retroreflectivity>0,fe=i.iridescence>0,pe=i.sheen>0,me=i.transmission>0,z=se&&!!i.anisotropyMap,he=ce&&!!i.clearcoatMap,ge=ce&&!!i.clearcoatNormalMap,_e=ce&&!!i.clearcoatRoughnessMap,ve=le&&!!i.diffuseRoughnessMap,B=fe&&!!i.iridescenceMap,ye=fe&&!!i.iridescenceThicknessMap,be=pe&&!!i.sheenColorMap,xe=pe&&!!i.sheenRoughnessMap,V=!!i.specularMap,Se=!!i.specularColorMap,H=!!i.specularIntensityMap,U=me&&!!i.transmissionMap,Ce=me&&!!i.thicknessMap,we=!!i.gradientMap,Te=!!i.alphaMap,Ee=i.alphaTest>0,De=!!i.alphaHash,Oe=!!i.extensions,ke=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ke=e.toneMapping);let Ae=ne?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,je={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:ee,instancingColor:ee&&m.instanceColor!==null,instancingMorph:ee&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:_r.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:N,envMap:P,envMapMode:P&&b.mapping,envMapPMREM:ne,envMapMaxLod:ne?Ae.length-1:null,envMapSize:ne?Ae[0].width:null,aoMap:re,lightMap:ie,bumpMap:ae,normalMap:F,displacementMap:I,emissiveMap:oe,normalMapObjectSpace:F&&i.normalMapType===1,normalMapTangentSpace:F&&i.normalMapType===0,packedNormalMap:F&&i.normalMapType===0&&Yd(i.normalMap.format),metalnessMap:L,roughnessMap:R,anisotropy:se,anisotropyMap:z,clearcoat:ce,clearcoatMap:he,clearcoatNormalMap:ge,clearcoatRoughnessMap:_e,diffuseRoughness:le,diffuseRoughnessMap:ve,dispersion:ue,retroreflection:de,iridescence:fe,iridescenceMap:B,iridescenceThicknessMap:ye,sheen:pe,sheenColorMap:be,sheenRoughnessMap:xe,specularMap:V,specularColorMap:Se,specularIntensityMap:H,transmission:me,transmissionMap:U,thicknessMap:Ce,gradientMap:we,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Te,alphaTest:Ee,alphaHash:De,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:F&&p(i.normalMap.channel),displacementMapUv:I&&p(i.displacementMap.channel),emissiveMapUv:oe&&p(i.emissiveMap.channel),metalnessMapUv:L&&p(i.metalnessMap.channel),roughnessMapUv:R&&p(i.roughnessMap.channel),anisotropyMapUv:z&&p(i.anisotropyMap.channel),clearcoatMapUv:he&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ge&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ve&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:B&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:be&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:xe&&p(i.sheenRoughnessMap.channel),specularMapUv:V&&p(i.specularMap.channel),specularColorMapUv:Se&&p(i.specularColorMap.channel),specularIntensityMapUv:H&&p(i.specularIntensityMap.channel),transmissionMapUv:U&&p(i.transmissionMap.channel),thicknessMapUv:Ce&&p(i.thicknessMap.channel),alphaMapUv:Te&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(F||se),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(te||Te),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&F===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ke,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&_r.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&_r.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Oe&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Oe&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return je.vertexUv1s=c.has(1),je.vertexUv2s=c.has(2),je.vertexUv3s=c.has(3),c.clear(),je}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=wl[t];n=uc.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Gd(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Zd(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Qd(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function $d(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ef(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Qd),r.length>1&&r.sort(t||$d),i.length>1&&i.sort(t||$d)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function tf(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new ef,e.set(t,[i])):n>=r.length?(i=new ef,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function nf(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new q,color:new mi};break;case`SpotLight`:n={position:new q,direction:new q,color:new mi,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new q,color:new mi,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new q,skyColor:new mi,groundColor:new mi};break;case`RectAreaLight`:n={color:new mi,position:new q,halfWidth:new q,halfHeight:new q}}return e[t.id]=n,n}}}function rf(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var af=0;function of(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function sf(e){let t=new nf,n=rf(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new q);let i=new q,a=new Nr,o=new Nr;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(of);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Z.LTC_FLOAT_1,r.rectAreaLTC2=Z.LTC_FLOAT_2):(r.rectAreaLTC1=Z.LTC_HALF_1,r.rectAreaLTC2=Z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=af++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function cf(e){let t=new sf(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function lf(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new cf(e),t.set(n,[a])):r>=i.length?(a=new cf(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var uf=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,df=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,ff=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],pf=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],mf=new Nr,hf=new q,gf=new q;function _f(e,t,n){let r=new oo,i=new K,a=new K,o=new Or,s=new gc,c=new _c,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new pc({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new K},radius:{value:4}},vertexShader:uf,fragmentShader:df}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new la;m.setAttribute(`position`,new Yi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new $a(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(W(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){W(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){W(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Ar(i.x,i.y,{format:Vt,type:Ot,minFilter:vt,magFilter:vt,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new To(i.x,i.y,Dt),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=Lt,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ht,d.map.depthTexture.magFilter=ht}else l.isPointLight?(d.map=new Nl(i.x),d.map.depthTexture=new Eo(i.x,Et)):(d.map=new Ar(i.x,i.y),d.map.depthTexture=new To(i.x,i.y,Et)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=Lt,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=vt,d.map.depthTexture.magFilter=vt):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ht,d.map.depthTexture.magFilter=ht);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&4294967294?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),hf.setFromMatrixPosition(l.matrixWorld),e.position.copy(hf),gf.copy(e.position),gf.add(ff[t]),e.up.copy(pf[t]),e.lookAt(gf),e.updateMatrixWorld(),n.makeTranslation(-hf.x,-hf.y,-hf.z),mf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(mf,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new Ar(i.x,i.y,{format:Vt,type:Ot}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function vf(e,t){function n(){let t=!1,n=new Or,r=null,i=new Or(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?L(e.DEPTH_TEST):R(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Zn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?L(e.STENCIL_TEST):R(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new mi(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,te=0,N=e.getParameter(e.VERSION);N.indexOf(`WebGL`)===-1?N.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),M=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(N)[1]),M=te>=1);let P=null,ne={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new Or().fromArray(re),F=new Or().fromArray(ie);function I(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=I(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=I(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=I(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=I(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),L(e.DEPTH_TEST),o.setFunc(3),me(!1),z(1),L(e.CULL_FACE),fe(0);function L(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function R(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function se(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function ce(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function le(t){return h!==t&&(e.useProgram(t),h=t,!0)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(R(e.BLEND),g=!1);else if(g===!1&&(L(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:G(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:G(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:G(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:G(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(ue[n],ue[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function pe(t,n){t.side===2?R(e.CULL_FACE):L(e.CULL_FACE);let r=t.side===1;n&&(r=!r),me(r),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ge(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?L(e.SAMPLE_ALPHA_TO_COVERAGE):R(e.SAMPLE_ALPHA_TO_COVERAGE)}function me(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function z(t){t===0?R(e.CULL_FACE):(L(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function he(t){t!==k&&(M&&e.lineWidth(t),k=t)}function ge(t,n,r){t?(L(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):R(e.POLYGON_OFFSET_FILL)}function _e(t){t?L(e.SCISSOR_TEST):R(e.SCISSOR_TEST)}function ve(t){t===void 0&&(t=e.TEXTURE0+ee-1),P!==t&&(e.activeTexture(t),P=t)}function B(t,n,r){r===void 0&&(r=P===null?e.TEXTURE0+ee-1:P);let i=ne[r];i===void 0&&(i={type:void 0,texture:void 0},ne[r]=i),(i.type!==t||i.texture!==n)&&(P!==r&&(e.activeTexture(r),P=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)}function ye(){let t=ne[P];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function be(){try{e.compressedTexImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}}function xe(){try{e.compressedTexImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}}function V(){try{e.texSubImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}}function Se(){try{e.texSubImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}}function H(){try{e.compressedTexSubImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}}function U(){try{e.compressedTexSubImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}}function Ce(){try{e.texStorage2D(...arguments)}catch(e){G(`WebGLState:`,e)}}function we(){try{e.texStorage3D(...arguments)}catch(e){G(`WebGLState:`,e)}}function Te(){try{e.texImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}}function Ee(){try{e.texImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}}function De(t){return d[t]===void 0?e.getParameter(t):d[t]}function Oe(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function ke(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))}function Ae(t){F.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),F.copy(t))}function je(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Me(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Ne(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},P=null,ne={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new mi(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ae.set(0,0,e.canvas.width,e.canvas.height),F.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:L,disable:R,bindFramebuffer:se,drawBuffers:ce,useProgram:le,setBlending:fe,setMaterial:pe,setFlipSided:me,setCullFace:z,setLineWidth:he,setPolygonOffset:ge,setScissorTest:_e,activeTexture:ve,bindTexture:B,unbindTexture:ye,compressedTexImage2D:be,compressedTexImage3D:xe,texImage2D:Te,texImage3D:Ee,pixelStorei:Oe,getParameter:De,updateUBOMapping:je,uniformBlockBinding:Me,texStorage2D:Ce,texStorage3D:we,texSubImage2D:V,texSubImage3D:Se,compressedTexSubImage2D:H,compressedTexSubImage3D:U,scissor:ke,viewport:Ae,reset:Ne}}function yf(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new K,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):Wn(`canvas`)}function v(e,t,n){let r=1,i=Ce(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),W(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&W(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];W(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||W(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Ln:_r.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,W(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),ee(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),te(e)}function j(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}function ee(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function te(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let N=0;function P(){N=0}function ne(){return N}function re(e){N=e}function ie(){let e=N;return e>=i.maxTextures&&W(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),N+=1,e}function ae(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function F(t,i){let a=r.get(t);if(t.isVideoTexture&&H(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)W(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)W(`WebGLRenderer: Texture marked for update but image is incomplete`);else{pe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function I(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))}function oe(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)}function L(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?me(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let R={[ft]:e.REPEAT,[pt]:e.CLAMP_TO_EDGE,[mt]:e.MIRRORED_REPEAT},se={[ht]:e.NEAREST,[gt]:e.NEAREST_MIPMAP_NEAREST,[_t]:e.NEAREST_MIPMAP_LINEAR,[vt]:e.LINEAR,[yt]:e.LINEAR_MIPMAP_NEAREST,[bt]:e.LINEAR_MIPMAP_LINEAR},ce={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function le(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&W(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,R[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,R[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,R[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,se[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,se[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ce[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ue(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=ae(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function de(e,t,n){return Math.floor(Math.floor(e/n)/t)}function fe(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=de(n.start,r.width,4),c=de(t.start,r.width,4);n.start<=i+1&&a===c&&de(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function pe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ue(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=_r.getPrimaries(_r.workingColorSpace),r=o.colorSpace===``?null:_r.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=U(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);le(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===Rt,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&fe(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=bl(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=bl(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=Ce(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=Ce(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function me(t,o,s){if(o.image.length!==6)return;let c=ue(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=_r.getPrimaries(_r.workingColorSpace),r=o.colorSpace===``?null:_r.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=U(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h);le(e.TEXTURE_CUBE_MAP,o);let k;if(o.isDepthTexture){if(x=C(o.format===Rt,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=Ce(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function z(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Se(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,V(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function he(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Se(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,V(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,V(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);Se(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,V(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,V(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ge(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?L(i.depthTexture,0):F(i.depthTexture,0);let u=c.__webglTexture,d=V(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Se(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Se(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function _e(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ge(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ge(i.__webglFramebuffer[0],t,0):ge(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),he(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),he(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function ve(t,n,i){let a=r.get(t);n!==void 0&&z(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&_e(t)}function B(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Se(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=V(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),he(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),le(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)z(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else z(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),le(c,a),z(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),le(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)z(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else z(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&_e(t)}function ye(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}}let be=[];function xe(t){if(t.samples>0){if(Se(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(be.length=0,be.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&be.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,be))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function V(e){return Math.min(i.maxSamples,e.samples)}function Se(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function H(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function U(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(_r.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&W(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):G(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ce(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=ie,this.resetTextureUnits=P,this.getTextureUnits=ne,this.setTextureUnits=re,this.setTexture2D=F,this.setTexture2DArray=I,this.setTexture3D=oe,this.setTextureCube=L,this.rebindTextures=ve,this.setupRenderTarget=B,this.updateRenderTargetMipmap=ye,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=z,this.useMultisampledRTT=Se,this.dispose=j}function bf(e,t){function n(n,r=``){let i,a=_r.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var xf=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sf=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Cf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Do(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new pc({vertexShader:xf,fragmentShader:Sf,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $a(new $s(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wf=class extends Qn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new Cf,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new K,C=null,w=null,T=new Xc;T.viewport=new Or;let E=new Xc;E.viewport=new Or;let D=[T,E],O=new rl,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new li,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new li,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new li,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&W(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&W(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?Rt:Lt,a=_.stencil?jt:Et);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Ar(d.textureWidth,d.textureHeight,{format:It,type:xt,depthTexture:new To(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Ar(f.framebufferWidth,f.framebufferHeight,{format:It,type:xt,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),re.setContext(r),re.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),N(e,O,i)};function N(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=tr*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let P=null;function ne(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new Xc,o.layers.enable(n),o.viewport=new Or,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Do,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}P&&P(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let re=new Sl;re.setAnimationLoop(ne),this.setAnimationLoop=function(e){P=e},this.dispose=function(){}}},Tf=new Nr,Ef=new J;Ef.set(-1,0,0,0,1,0,0,0,1);function Df(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,lc(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Tf.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Ef),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Of(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=o[e],r=h(t,s),i=n%16,a=i%r.boundary,l=i+a;n+=a,l!==0&&16-l<r.storage&&(n+=16-l),e===0&&(c=n),n+=r.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?W(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):W(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var kf=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Af=null;function jf(){return Af===null&&(Af=new no(kf,16,16,Vt,Ot),Af.name=`DFG_LUT`,Af.minFilter=vt,Af.magFilter=vt,Af.wrapS=pt,Af.wrapT=pt,Af.generateMipmaps=!1,Af.needsUpdate=!0),Af}var Mf=class{constructor(e={}){let{canvas:t=Gn(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=xt}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([Ut,Ht,Bt]),g=new Set([xt,Et,wt,jt,kt,At]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=Fn;let j=0,ee=0,M=null,te=-1,N=null,P=new Or,ne=new Or,re=null,ie=new mi(0),ae=0,F=t.width,I=t.height,oe=1,L=null,R=null,se=new Or(0,0,F,I),ce=new Or(0,0,F,I),le=!1,ue=new oo,de=new co,fe=!1,pe=!1,me=new Nr,z=new q,he=new Or,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_e=!1;function ve(){return M===null?oe:1}let B=n;function ye(e,n){return t.getContext(e,n)}let be,xe,V,Se,H,U,Ce,we,Te,Ee,De,Oe,ke,Ae,je,Me,Ne,Pe,Fe,Ie,Le,Re,ze;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,He,!1),t.addEventListener(`webglcontextrestored`,Ue,!1),t.addEventListener(`webglcontextcreationerror`,We,!1),B===null){let t=`webgl2`;if(B=ye(t,e),B===null)throw ye(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}Be()}catch(e){throw t.removeEventListener(`webglcontextlost`,He,!1),t.removeEventListener(`webglcontextrestored`,Ue,!1),t.removeEventListener(`webglcontextcreationerror`,We,!1),G(`WebGLRenderer: `+e.message),e}function Be(){be=new Zl(B),be.init(),Le=new bf(B,be),xe=new jl(B,be,e,Le),V=new vf(B,be),xe.reversedDepthBuffer&&d&&V.buffers.depth.setReversed(!0),O=B.createFramebuffer(),k=B.createFramebuffer(),A=B.createFramebuffer(),Se=new eu(B),H=new Zd,U=new yf(B,be,V,H,xe,Le,Se),Ce=new Xl(T),we=new Cl(B),Re=new kl(B,we),Te=new Ql(B,we,Se,Re),Ee=new nu(B,Te,we,Re,Se),Pe=new tu(B,xe,U),je=new Ml(H),De=new Xd(T,Ce,be,xe,Re,je),Oe=new Df(T,H),ke=new tf,Ae=new lf(be),Ne=new Ol(T,Ce,V,Ee,p,s),Me=new _f(T,Ee,xe),ze=new Of(B,Se,xe,V),Fe=new Al(B,be,Se),Ie=new $l(B,be,Se),Se.programs=De.programs,T.capabilities=xe,T.extensions=be,T.properties=H,T.renderLists=ke,T.shadowMap=Me,T.state=V,T.info=Se}m!==1009&&(w=new iu(m,t.width,t.height,o,r,i));let Ve=new wf(T,B);this.xr=Ve,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let e=be.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=be.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(e){e!==void 0&&(oe=e,this.setSize(F,I,!1))},this.getSize=function(e){return e.set(F,I)},this.setSize=function(e,n,r=!0){Ve.isPresenting?W(`WebGLRenderer: Can't change size while VR device is presenting.`):(F=e,I=n,t.width=Math.floor(e*oe),t.height=Math.floor(n*oe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(F*oe,I*oe).floor()},this.setDrawingBufferSize=function(e,n,r){F=e,I=n,oe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)G(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){W(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(P)},this.getViewport=function(e){return e.copy(se)},this.setViewport=function(e,t,n,r){e.isVector4?se.set(e.x,e.y,e.z,e.w):se.set(e,t,n,r),V.viewport(P.copy(se).multiplyScalar(ve()).round())},this.getScissor=function(e){return e.copy(ce)},this.setScissor=function(e,t,n,r){e.isVector4?ce.set(e.x,e.y,e.z,e.w):ce.set(e,t,n,r),V.scissor(ne.copy(ce).multiplyScalar(ve()).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(e){V.setScissorTest(le=e)},this.setOpaqueSort=function(e){L=e},this.setTransparentSort=function(e){R=e},this.getClearColor=function(e){return e.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=Ne.getClearColor(),r=Ne.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,B.clearBufferuiv(B.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,B.clearBufferiv(B.COLOR,0,v))}else r|=B.COLOR_BUFFER_BIT}t&&(r|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&B.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,He,!1),t.removeEventListener(`webglcontextrestored`,Ue,!1),t.removeEventListener(`webglcontextcreationerror`,We,!1),Ne.dispose(),ke.dispose(),Ae.dispose(),U.dispose(),H.dispose(),Ce.dispose(),Ee.dispose(),Te.dispose(),Re.dispose(),ze.dispose(),De.dispose(),Ve.dispose(),Ve.removeEventListener(`sessionstart`,Ze),Ve.removeEventListener(`sessionend`,Qe),$e.stop()};function He(e){e.preventDefault(),qn(`WebGLRenderer: Context Lost.`),E=!0}function Ue(){qn(`WebGLRenderer: Context Restored.`),E=!1;let e=Se.autoReset,t=Me.enabled,n=Me.autoUpdate,r=Me.needsUpdate,i=Me.type;Be(),Se.autoReset=e,Me.enabled=t,Me.autoUpdate=n,Me.needsUpdate=r,Me.type=i}function We(e){G(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Ge(e){let t=e.target;t.removeEventListener(`dispose`,Ge),Ke(t)}function Ke(e){qe(e),H.remove(e)}function qe(e){let t=H.get(e).programs;t!==void 0&&(t.forEach(function(e){De.releaseProgram(e)}),e.isShaderMaterial&&De.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ge);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=ut(e,t,n,r,i);V.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Te.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Re.setup(i,r,s,n,c);let h,g=Fe;if(c!==null&&(h=we.get(c),g=Ie,g.setIndex(h)),i.isMesh)r.wireframe===!0?(V.setLineWidth(r.wireframeLinewidth*ve()),g.setMode(B.LINES)):g.setMode(B.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),V.setLineWidth(e*ve()),i.isLineSegments?g.setMode(B.LINES):i.isLineLoop?g.setMode(B.LINE_LOOP):g.setMode(B.LINE_STRIP)}else i.isPoints?g.setMode(B.POINTS):i.isSprite&&g.setMode(B.TRIANGLES);if(i.isBatchedMesh){if(be.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?we.get(c).bytesPerElement:1,o=H.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(B,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function Je(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),fe===!0&&je.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,ot(e,t,r),e.side=0,e.needsUpdate=!0,ot(e,t,r),e.side=2):ot(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=Ae.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),pe=this.localClippingEnabled,fe=je.init(this.clippingPlanes,pe),fe===!0&&je.setGlobalState(this.clippingPlanes,t),D!==null&&Me.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];Je(o,n,t,e),r.add(o)}else Je(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=H.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}be.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Ye=null;function Xe(e){Ye&&Ye(e)}function Ze(){$e.stop()}function Qe(){$e.start()}let $e=new Sl;$e.setAnimationLoop(Xe),typeof self<`u`&&$e.setContext(self),this.setAnimationLoop=function(e){Ye=e,Ve.setAnimationLoop(e),e===null?$e.stop():$e.start()},Ve.addEventListener(`sessionstart`,Ze),Ve.addEventListener(`sessionend`,Qe),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){G(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=Ve.enabled===!0&&Ve.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Ve.enabled===!0&&Ve.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(Ve.cameraAutoUpdate===!0&&Ve.updateCamera(t),t=Ve.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=Ae.get(e,C.length),x.init(t),x.state.textureUnits=U.getTextureUnits(),C.push(x),me.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?de.setFromArrayCamera(t):ue.setFromProjectionMatrix(me,Vn,t.reversedDepth),pe=this.localClippingEnabled,fe=je.init(this.clippingPlanes,pe),b=ke.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,Ve.enabled===!0&&Ve.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&et(e,t,-1/0,T.sortObjects)}et(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(L,R),_e=Ve.enabled===!1||Ve.isPresenting===!1||Ve.hasDepthSensing()===!1,_e&&Ne.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),fe===!0&&je.beginShadows();let i=x.state.shadowsArray;if(Me.render(i,e,t),fe===!0&&je.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];nt(n,r,e,a)}_e&&Ne.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];tt(b,e,n,n.viewport)}}else r.length>0&&nt(n,r,e,t),_e&&Ne.render(e),tt(b,e,t)}M!==null&&ee===0&&(U.updateMultisampleRenderTarget(M),U.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),Re.resetDefaultState(),te=-1,N=null,C.pop(),C.length>0?(x=C[C.length-1],U.setTextureUnits(x.state.textureUnits),fe===!0&&je.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function et(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?de:ue;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&he.setFromMatrixPosition(e.matrixWorld).applyMatrix4(me);let i=Ee.update(e),a=e.material;a.visible&&b.push(e,i,a,n,he.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?de:ue;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ee.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),he.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),he.copy(e.boundingSphere.center)),he.applyMatrix4(e.matrixWorld).applyMatrix4(me)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,he.z,s,t)}}else a.visible&&b.push(e,i,a,n,he.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)et(i[e],t,n,r)}function tt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),fe===!0&&je.setGlobalState(T.clippingPlanes,n),r&&V.viewport(P.copy(r)),i.length>0&&rt(i,t,n),a.length>0&&rt(a,t,n),o.length>0&&rt(o,t,n),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function nt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=be.has(`EXT_color_buffer_half_float`)||be.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new Ar(1,1,{generateMipmaps:!0,type:e?Ot:xt,minFilter:bt,samples:Math.max(4,xe.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_r.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||P;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ie),ae=T.getClearAlpha(),ae<1&&T.setClearColor(16777215,.5),T.clear(),_e&&Ne.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),fe===!0&&je.setGlobalState(T.clippingPlanes,r),rt(e,n,r),U.updateMultisampleRenderTarget(a),U.updateRenderTargetMipmap(a),be.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,it(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(U.updateMultisampleRenderTarget(a),U.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ie,ae),d!==void 0&&(r.viewport=d),T.toneMapping=u}function rt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&it(o,t,n,s,l,c)}}function it(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function at(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function ot(e,t,n){t.isScene!==!0&&(t=ge);let r=H.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=De.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=De.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ce.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Ge),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return lt(e,s),d}else s.uniforms=De.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=De.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=je.uniform),lt(e,s),r.needsLights=ft(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=at(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function st(e,t,n,r,i){let a=H.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=ot(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function ct(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=pd.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function lt(e,t){let n=H.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ut(e,t,n,r,i){t.isScene!==!0&&(t=ge),U.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:_r.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ce.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=H.get(r),b=x.state.lights;if(fe===!0&&(pe===!0||e!==N)){let t=e===N&&r.id===te;je.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==je.numPlanes||v.numIntersection!==je.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===at(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?st(r,t,i,s,h):ot(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(V.useProgram(w.program)&&(E=!0,O=!0,k=!0),r.id!==te&&(te=r.id,O=!0),E||N!==e){V.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(B,`projectionMatrix`,e.projectionMatrix),A.setValue(B,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(B,z.setFromMatrixPosition(e.matrixWorld)),xe.logarithmicDepthBuffer&&A.setValue(B,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(B,`isOrthographic`,e.isOrthographicCamera===!0),N!==e&&(N=e,O=!0,k=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(B,`sunShadowMap`,b.state.sunShadowMap,U),b.state.directionalShadowMap.length>0&&A.setValue(B,`directionalShadowMap`,b.state.directionalShadowMap,U),b.state.spotShadowMap.length>0&&A.setValue(B,`spotShadowMap`,b.state.spotShadowMap,U),b.state.pointShadowMap.length>0&&A.setValue(B,`pointShadowMap`,b.state.pointShadowMap,U)),i.isSkinnedMesh){A.setOptional(B,i,`bindMatrix`),A.setOptional(B,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(B,`boneTexture`,e.boneTexture,U))}i.isBatchedMesh&&(A.setOptional(B,i,`batchingTexture`),A.setValue(B,`batchingTexture`,i._matricesTexture,U),A.setOptional(B,i,`batchingIdTexture`),A.setValue(B,`batchingIdTexture`,i._indirectTexture,U),A.setOptional(B,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(B,`batchingColorTexture`,i._colorsTexture,U));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&Pe.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(B,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=jf()),O){if(A.setValue(B,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&dt(j,k),a&&r.fog===!0&&Oe.refreshFogUniforms(j,a),Oe.refreshMaterialUniforms(j,r,oe,I,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}pd.upload(B,ct(v),j,U)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(pd.upload(B,ct(v),j,U),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(B,`center`,i.center),A.setValue(B,`modelViewMatrix`,i.modelViewMatrix),A.setValue(B,`normalMatrix`,i.normalMatrix),A.setValue(B,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ze.update(n,w),ze.bind(n,w)}}return w}function dt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function ft(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=H.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),H.get(e.texture).__webglTexture=t,H.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=H.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=H.get(e);if(o.__useDefaultFramebuffer!==void 0){V.bindFramebuffer(B.FRAMEBUFFER,o.__webglFramebuffer),P.copy(e.viewport),ne.copy(e.scissor),re=e.scissorTest,V.viewport(P),V.scissor(ne),V.setScissorTest(re),te=-1;return}if(o.__webglFramebuffer===void 0)U.setupRenderTarget(e);else if(o.__hasExternalTextures)U.rebindTextures(e,H.get(e.texture).__webglTexture,H.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&H.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);U.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=H.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&U.useMultisampledRTT(e)===!1?H.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,P.copy(e.viewport),ne.copy(e.scissor),re=e.scissorTest}else P.copy(se).multiplyScalar(oe).floor(),ne.copy(ce).multiplyScalar(oe).floor(),re=le;if(n!==0&&(r=O),V.bindFramebuffer(B.FRAMEBUFFER,r)&&V.drawBuffers(e,r),V.viewport(P),V.scissor(ne),V.setScissorTest(re),i){let r=H.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=H.get(e.textures[t]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=H.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,t.__webglTexture,n)}te=-1};function pt(e){let t=H.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=xe.textureFormatReadable(e.format),t.__typeReadable=xe.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){V.bindFramebuffer(B.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let u=pt(o);if(u.__formatReadable===!1){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&B.readPixels(t,n,r,i,Le.convert(c),Le.convert(l),a)}finally{let e=M===null?null:H.get(M).__webglFramebuffer;V.bindFramebuffer(B.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){V.bindFramebuffer(B.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let d=pt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,f),B.bufferData(B.PIXEL_PACK_BUFFER,a.byteLength,B.STREAM_READ),B.readPixels(t,n,r,i,Le.convert(l),Le.convert(u),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let p=M===null?null:H.get(M).__webglFramebuffer;V.bindFramebuffer(B.FRAMEBUFFER,p);let m=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Xn(B,m,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,f),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,a),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(f),B.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;U.setTexture2D(e,0),B.copyTexSubImage2D(B.TEXTURE_2D,n,0,0,o,s,i,a),V.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Le.convert(t.format),_=Le.convert(t.type),v;t.isData3DTexture?(U.setTexture3D(t,0),v=B.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(U.setTexture2DArray(t,0),v=B.TEXTURE_2D_ARRAY):(U.setTexture2D(t,0),v=B.TEXTURE_2D),V.activeTexture(B.TEXTURE0),V.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,t.flipY),V.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),V.pixelStorei(B.UNPACK_ALIGNMENT,t.unpackAlignment);let y=V.getParameter(B.UNPACK_ROW_LENGTH),b=V.getParameter(B.UNPACK_IMAGE_HEIGHT),x=V.getParameter(B.UNPACK_SKIP_PIXELS),S=V.getParameter(B.UNPACK_SKIP_ROWS),C=V.getParameter(B.UNPACK_SKIP_IMAGES);V.pixelStorei(B.UNPACK_ROW_LENGTH,h.width),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,h.height),V.pixelStorei(B.UNPACK_SKIP_PIXELS,l),V.pixelStorei(B.UNPACK_SKIP_ROWS,u),V.pixelStorei(B.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=H.get(e),r=H.get(t),h=H.get(n.__renderTarget),g=H.get(r.__renderTarget);V.bindFramebuffer(B.READ_FRAMEBUFFER,h.__webglFramebuffer),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(e).__webglTexture,i,d+n),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(t).__webglTexture,a,m+n)),B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.DEPTH_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||H.has(e)){let n=H.get(e),r=H.get(t);V.bindFramebuffer(B.READ_FRAMEBUFFER,k),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,n.__webglTexture,i),T?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,r.__webglTexture,a),i===0?T?B.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):B.copyTexSubImage2D(v,a,f,p,l,u,o,s):B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.COLOR_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?B.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h);V.pixelStorei(B.UNPACK_ROW_LENGTH,y),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,b),V.pixelStorei(B.UNPACK_SKIP_PIXELS,x),V.pixelStorei(B.UNPACK_SKIP_ROWS,S),V.pixelStorei(B.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&B.generateMipmap(v),V.unbindTexture()},this.initRenderTarget=function(e){H.get(e).__webglFramebuffer===void 0&&U.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?U.setTextureCube(e,0):e.isData3DTexture?U.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?U.setTexture2DArray(e,0):U.setTexture2D(e,0),V.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,V.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=_r._getDrawingBufferColorSpace(e),t.unpackColorSpace=_r._getUnpackColorSpace()}},Q=.0254,Nf=e=>-e,Pf=(e,t)=>Math.atan2(-e,-t),Ff=(e,t,n)=>new q(e,t,n),If=(e,t,n)=>{let r=Math.sin(e*12.9898+t*78.233+n*37.719)*43758.5453;return r-Math.floor(r)},Lf=.05,Rf={S:0,E:Math.PI/2,N:Math.PI,W:-Math.PI/2},zf=class{constructor(){this.buckets=new Map,this.charts=[],this.parts=[null],this.proxies=[],this.items=new Map,this.colliders=[],this.lights=[],this.portals=[],this.mirrors=[],this.room=`living`,this.layer=`structure`,this.item=null}bucket(e,t){let n=`${this.room}|${this.layer}|${e}|${t}`,r=this.buckets.get(n);return r||this.buckets.set(n,r={key:n,room:this.room,layer:this.layer,mat:e,kind:t,pos:[],nor:[],uv:[],uv1:[],part:[],inner:[],idx:[],chartOf:[]}),r}lmRect(e,t,n,r,i={}){let a=this.bucket(e,`lm`),o=n.length(),s=r.length();if(o<.001||s<.001)return;let c=n.clone().cross(r).normalize(),l=a.pos.length/3,u=n.clone().divideScalar(o),d=r.clone().divideScalar(s),f=this.chart(t,u,d,o,s,c,i);for(let[e,l]of[[0,0],[1,0],[1,1],[0,1]]){let u=t.clone().addScaledVector(n,e).addScaledVector(r,l);this.vert(a,u,c,i.uv?i.uv(e*o,l*s,u):[e*o,l*s],i),a.uv1.push(e,l),a.chartOf.push(f)}a.idx.push(l,l+1,l+2,l,l+2,l+3)}lmPoly(e,t,n,r,i,a,o,s=[],c={}){let l=this.bucket(e,`lm`),u=n.clone().cross(r).normalize(),d=o.map(([e,t])=>new K(e,t)),f=s.map(e=>e.map(([e,t])=>new K(e,t)));Ks.area(d)<0&&d.reverse(),f.forEach(e=>{Ks.area(e)>0&&e.reverse()});let p=Ks.triangulateShape(d,f),m=[...d,...f.flat()],h=l.pos.length/3,g=this.chart(t,n,r,i,a,u,c);for(let e of m){let o=t.clone().addScaledVector(n,e.x).addScaledVector(r,e.y);this.vert(l,o,u,c.uv?c.uv(e.x,e.y,o):[e.x,e.y],c),l.uv1.push(e.x/i,e.y/a),l.chartOf.push(g)}for(let e of p)l.idx.push(h+e[0],h+e[1],h+e[2])}chart(e,t,n,r,i,a,o){let s=Math.max(2,Math.ceil(r/Lf)+1),c=Math.max(2,Math.ceil(i/Lf)+1);return this.charts.push({p0:e.clone(),eU:t.clone(),eV:n.clone(),w:r,h:i,n:a.clone(),cw:s,ch:c,layer:this.layer}),this.charts.length-1}vert(e,t,n,r,i){e.pos.push(t.x,t.y,t.z),e.nor.push(n.x,n.y,n.z),e.uv.push(r[0],r[1]),e.part.push(i.part||0),e.inner.push(+!!i.inner)}packCharts(){let e=1024,t=this.charts.map((e,t)=>t).sort((e,t)=>this.charts[t].ch-this.charts[e].ch),n=0,r=0,i=0;for(let a of t){let t=this.charts[a];n+t.cw>e&&(n=0,r+=i,i=0),t.x=n,t.y=r,n+=t.cw,i=Math.max(i,t.ch)}this.atlas={w:e,h:r+i};for(let e of this.buckets.values())for(let t=0;t<e.chartOf.length;t++){let n=this.charts[e.chartOf[t]];e.uv1[t*2]=(n.x+.5+e.uv1[t*2]*(n.cw-1))/this.atlas.w,e.uv1[t*2+1]=(n.y+.5+e.uv1[t*2+1]*(n.ch-1))/this.atlas.h}}collide(e,t,n,r,i={}){this.colliders.push({x0:Math.min(e,n),y0:Math.min(t,r),x1:Math.max(e,n),y1:Math.max(t,r),layer:this.layer,...i})}frame(e,t,n){return new Bf(this,new Nr().makeRotationY(Rf[n]).setPosition(e*Q,0,t*Q))}itemFrame(e){let[t,n,r,i]=e.bbox,a=e.facing,o=a===`S`?[t,i]:a===`N`?[r,n]:a===`E`?[r,i]:[t,n];return this.frame(o[0],o[1],a)}},Bf=class e{constructor(e,t){this.k=e,this.m=t,this.nm=new J().setFromMatrix4(t)}p(e,t,n){return Ff(e*Q,t*Q,-n*Q).applyMatrix4(this.m)}sub(t,n,r,i=0,a=0,o=0){let s=new Nr().makeRotationFromEuler(new Ur(a,i,o,`YXZ`)).setPosition(t*Q,n*Q,-r*Q);return new e(this.k,this.m.clone().multiply(s))}box(e,t,n,r,i,a,o,s={}){let c=[Math.min(t,n),Math.min(r,i),-Math.max(a,o)],l=[Math.max(t,n),Math.max(r,i),-Math.min(a,o)],u=l.map((e,t)=>e-c[t]);if(Math.min(...u)<=0)return;let d=Math.min(s.r??.07,Math.min(...u)*.3),f=s.seg??14,p=this.k.bucket(e,`vx`),m=If(c[0]+this.m.elements[12]*9,c[1],c[2]+this.m.elements[14]*7),h=s.nouvoff?[0,0]:[m*3,If(m,1,2)*3],g=Ff(0,0,0),_=Ff(0,0,0),v={},y=s.skip||``;for(let[e,t,n]of[[0,1,`R`],[0,-1,`L`],[1,1,`T`],[1,-1,`B`],[2,1,`F`],[2,-1,`K`]]){let r=e===0?2:0,i=e===1?2:1,a=y.includes(n),o=Math.max(1,Math.ceil(u[r]/f)),m=Math.max(1,Math.ceil(u[i]/f)),b=p.pos.length/3;if(a)continue;let x=s.innerF?.includes(n)?{...s,inner:!0}:s,S=[0,0,0];S[e]=t,_.set(...S).applyMatrix3(this.nm).normalize();for(let n=0;n<=m;n++)for(let a=0;a<=o;a++){let f=[0,0,0];f[e]=t>0?l[e]:c[e],f[r]=c[r]+d+(u[r]-2*d)*a/o,f[i]=c[i]+d+(u[i]-2*d)*n/m,g.set(f[0]*Q,f[1]*Q,f[2]*Q).applyMatrix4(this.m);let v=[f[r]*Q,f[i]*Q];s.grain===`h`&&(v=[v[1],v[0]]),s.uvfit&&(v=[(f[r]-c[r])/u[r],(f[i]-c[i])/u[i]]),this.k.vert(p,g,_,s.uvfit?v:[v[0]+h[0],v[1]+h[1]],x)}let C=o+1,w=e===0||e===1?t<0:t>0;for(let e=0;e<m;e++)for(let t=0;t<o;t++){let n=b+e*C+t;w?p.idx.push(n,n+1,n+C+1,n,n+C+1,n+C):p.idx.push(n,n+C+1,n+1,n,n+C,n+C+1)}v[n]={base:b,n1:o,n2:m,W:C,a1:r,a2:i}}d>.02&&this._chamfer(p,v)}_chamfer(e,t){let n=(e,n)=>{let r=t[e];if(!r)return null;let{base:i,n1:a,n2:o,W:s}=r;return n===`a0`?[i,i+o*s]:n===`a1`?[i+a,i+o*s+a]:n===`b0`?[i,i+a]:[i+o*s,i+o*s+a]},r=(t,n)=>{if(!t||!n)return;let r=t=>Ff(e.pos[t*3],e.pos[t*3+1],e.pos[t*3+2]),i=Ff(e.nor[t[0]*3]+e.nor[n[0]*3],e.nor[t[0]*3+1]+e.nor[n[0]*3+1],e.nor[t[0]*3+2]+e.nor[n[0]*3+2]),a=r(t[0]);r(t[1]).sub(a).cross(r(n[0]).sub(a)).dot(i)>0?e.idx.push(t[0],t[1],n[1],t[0],n[1],n[0]):e.idx.push(t[0],n[1],t[1],t[0],n[0],n[1])};r(n(`F`,`a1`),n(`R`,`a1`)),r(n(`F`,`a0`),n(`L`,`a1`)),r(n(`K`,`a1`),n(`R`,`a0`)),r(n(`K`,`a0`),n(`L`,`a0`)),r(n(`F`,`b1`),n(`T`,`b1`)),r(n(`F`,`b0`),n(`B`,`b1`)),r(n(`K`,`b1`),n(`T`,`b0`)),r(n(`K`,`b0`),n(`B`,`b0`)),r(n(`R`,`b1`),n(`T`,`a1`)),r(n(`R`,`b0`),n(`B`,`a1`)),r(n(`L`,`b1`),n(`T`,`a0`)),r(n(`L`,`b0`),n(`B`,`a0`))}panel(e,t,n,r,i,a,o={}){let s=this.p(t,r,a);this.k.lmRect(e,s,this.p(n,r,a).sub(s),this.p(t,i,a).sub(s),o)}geom(e,t,n={}){if(n.at&&t.translate(n.at[0],n.at[1],-n.at[2]),!t.index){let e=t.attributes.position.count;t.setIndex([...Array(e).keys()])}let r=this.k.bucket(e,`vx`),i=r.pos.length/3,a=t.attributes.position,o=t.attributes.normal,s=t.attributes.uv,c=n.uvs??1,l=Ff(0,0,0),u=Ff(0,0,0);for(let e=0;e<a.count;e++)l.fromBufferAttribute(a,e).multiplyScalar(Q).applyMatrix4(this.m),u.fromBufferAttribute(o,e).applyMatrix3(this.nm).normalize(),this.k.vert(r,l,u,s?[s.getX(e)*c,s.getY(e)*c]:[0,0],n.innerF&&o.getZ(e)<-.5?{...n,inner:!0}:n);for(let e=0;e<t.index.count;e++)r.idx.push(i+t.index.getX(e));t.dispose()}cyl(e,t,n,r,i,a,o=`y`,s={}){let c=new ko(s.r2??i,i,a,s.seg??14,s.hseg??Math.max(1,Math.round(a/14)),!!s.open);o===`x`&&c.rotateZ(-Math.PI/2),o===`z`&&c.rotateX(Math.PI/2),this.geom(e,c,{...s,at:[t,n,r]})}lathe(e,t,n,r,i,a={}){let o=new Qs(t.map(([e,t])=>new K(e,t)),a.seg??24);this.geom(e,o,{...a,at:[n,r,i]})}ball(e,t,n,r,i,a={}){let o=new nc(i,a.seg??14,a.seg2??10);a.s&&o.scale(...a.s),this.geom(e,o,{...a,at:[t,n,r]})}tube(e,t,n,r={}){let i=new Wo(t.map(([e,t,n])=>Ff(e,t,-n)),!1,`catmullrom`,r.tension??.3);this.geom(e,new ic(i,r.n??t.length*5,n,r.seg??8),r)}soft(e,t,n,r,i,a,o,s,c={}){let l=n-t,u=i-r,d=o-a,f=c.n??8,p=new Oo(l,u,d,f,f,f),m=p.attributes.position,h=p.attributes.normal,g=p.attributes.uv,_=[l/2,u/2,d/2],v=Math.min(s,..._),y=Ff(0,0,0),b=Ff(0,0,0);for(let e=0;e<m.count;e++){b.fromBufferAttribute(m,e);let t=[b.x/_[0],b.y/_[1],b.z/_[2]].map(e=>Math.sign(e)*Math.abs(e)**.6);b.set(t[0]*_[0],t[1]*_[1],t[2]*_[2]),y.set(Math.max(-_[0]+v,Math.min(_[0]-v,b.x)),Math.max(-_[1]+v,Math.min(_[1]-v,b.y)),Math.max(-_[2]+v,Math.min(_[2]-v,b.z)));let n=b.clone().sub(y),r=n.lengthSq()>1e-9?n.normalize():Ff(h.getX(e),h.getY(e),h.getZ(e));if(n.lengthSq()>1e-9&&b.copy(y).addScaledVector(r,v),c.puff){let e=(1-(b.x/_[0])**2)*(1-(b.z/_[2])**2);Math.abs(r.y)>.5&&(b.y+=Math.sign(r.y)*c.puff*e)}if(c.puffz){let e=(1-(b.x/_[0])**2)*(1-(b.y/_[1])**2);b.z+=Math.sign(b.z)*c.puffz*e}let i=[Math.abs(r.x),Math.abs(r.y),Math.abs(r.z)],a=i.indexOf(Math.max(...i));g.setXY(e,(a===0?b.z:b.x)*Q,(a===1?b.z:b.y)*Q),m.setXYZ(e,b.x,b.y,b.z),h.setXYZ(e,r.x,r.y,r.z)}this.geom(e,p,{...c,at:[(t+n)/2,(r+i)/2,(a+o)/2]})}hinge(e,t,n,r,i,a={}){let o=a.d??0,s=this.p(i===`L`?e:t,n,o),c=(a.angle??95)*Math.PI/180*(i===`L`?-1:1);return this._part({type:`hinge`,pivot:s,axis:Ff(0,1,0),amount:c,open0:+!!a.open,label:a.label,door:a.door},e,t,n,r,o,a.th??.75)}flap(e,t,n,r,i={}){let a=Ff(1,0,0).applyMatrix3(this.nm).normalize();return this._part({type:`hinge`,pivot:this.p(e,n,0),axis:a,amount:Math.PI*.45,open0:0,label:i.label},e,t,n,r,0,.75)}roll(e,t,n,r,i={}){return this._part({type:`roll`,pivot:this.p(e,r,0),amount:.94,open0:+!!i.open,label:i.label},e,t,n,r,i.d??0,.5)}slide(e,t,n,r,i,a={}){let o=(a.along===`u`?Ff(Math.sign(i),0,0):Ff(0,0,1)).applyMatrix3(this.nm).normalize();return this._part({type:`slide`,dir:o,amount:Math.abs(i)*Q,open0:+!!a.open,label:a.label,door:a.door},e,t,n,r,a.d??0,a.th??.75,a.boxes)}_part(e,t,n,r,i,a,o,s=[[t,n,r,i,a,a+o]]){let c=this.k,l=c.parts.length;Object.assign(e,{i:l,item:c.item?.id??null,room:c.room,layer:c.layer}),c.parts.push(e);for(let[e,t,n,r,i,a]of s)c.proxies.push({part:l,m:this.m.clone().multiply(new Nr().makeTranslation((e+t)/2*Q,(n+r)/2*Q,-(i+a)/2*Q)),size:[(t-e)*Q,(r-n)*Q,(a-i)*Q]});return l}};function Vf(e,t,n=new Nr){if(e.type===`slide`)return n.makeTranslation(e.dir.x*e.amount*t,e.dir.y*e.amount*t,e.dir.z*e.amount*t);if(e.type===`roll`){let r=1-e.amount*t;return n.makeScale(1,r,1).setPosition(0,e.pivot.y*(1-r),0)}let r=new Nr().makeRotationAxis(e.axis,e.amount*t);return n.makeTranslation(e.pivot.x,e.pivot.y,e.pivot.z).multiply(r).multiply(new Nr().makeTranslation(-e.pivot.x,-e.pivot.y,-e.pivot.z))}var Hf={s:`switch`,S:`socket`,d:`dimmer`,k:`fan regulator`,t:`TV point`,n:`network point`,g:`indicator`,o:`wall outlet`,B:`distribution board`},Uf={s:1,S:2,d:1,k:2,t:1,n:1,g:2},Wf=[[`foyer`,431,200,`W`,47,`ss`,`foyer1`],[`foyer`,329,211.8,`N`,49,`ssskg`,`foyer1`],[`foyer`,399,153,`S`,70,`B`,`foyer4`],[`foyer`,416,153,`S`,70,`B`,`foyer4`],[`living`,81,153,`S`,13,`sS`,`reference`],[`living`,195.8,153,`S`,47,`s`,`living_dining_3`],[`living`,203,153,`S`,47,`ksdss`,`living_dining_3`],[`living`,197.8,153,`S`,14,`nn`,`living_dining_3`],[`living`,202.6,153,`S`,14,`Ss`,`living_dining_3`],[`living`,75,284,`E`,47,`ss`,`living_dining_14`],[`living`,137,153,`S`,87,`o`,`living_dining_3`],[`living`,75,210,`E`,102,`o`,`reference`],[`living`,235,349.3,`N`,14,`Ss`,`living_dining_12`],[`living`,179.5,340.5,`E`,47,`ss`,`living_dining_11`],[`living`,129.5,289.5,`N`,38,`t`,`living_dining_14`],[`living`,123,289.5,`N`,38,`SssS`,`living_dining_14`],[`living`,113.6,289.5,`N`,14,`s`,`living_dining_14`,`bare`],[`living`,109,289.5,`N`,14,`Ss`,`living_dining_14`,`bare`],[`living`,113.6,289.08,`N`,14,`s`,`living_dining_14`,`builtin`],[`living`,109,289.08,`N`,14,`Ss`,`living_dining_14`,`builtin`],[`passage`,221,393,`W`,47,`ss`,`kids_bedroom_3`],[`kitchen`,431,317,`W`,47,`SsS`,`kitchen_1`],[`kitchen`,399.5,217.8,`S`,47,`SS`,`kitchen_2`],[`kitchen`,355,217.8,`S`,46,`S`,`kitchen_8`],[`kitchen`,369.4,347.9,`N`,47,`ss`,`kitchen_3`],[`kitchen`,431,281,`W`,79,`S`,`reference`],[`kitchen`,431,281,`W`,23,`S`,`reference`],[`kitchen`,431,337,`W`,76,`Ss`,`kitchen_7`,`bare`],[`kitchen`,430.58,337,`W`,76,`Ss`,`kitchen_7`,`builtin`],[`kitchen`,379,218.22,`S`,44,`Ss`,`kitchen_8`,`builtin`,`15 A`],[`utility`,431,378.5,`W`,43,`SSg`,`utility_3`],[`utility`,423,353.9,`S`,50,`sss`,`utility_2`],[`utility`,423,353.9,`S`,100,`Ss`,`utility_2`],[`gbd`,207.3,147,`N`,46,`s`,`guest_bedroom_6`],[`gbd`,193.8,147,`N`,22,`s`,`guest_bedroom_6`],[`gbd`,186,147,`N`,22,`Sd`,`guest_bedroom_6`],[`gbd`,98,147,`N`,22,`S`,`reference`],[`gbd`,93.8,147,`N`,22,`s`,`reference`],[`gbd`,75,133,`E`,47,`ss`,`guest_bedroom_6`],[`gbd`,75,65,`E`,94,`o`,`guest_bedroom_6`],[`gbd`,133,147,`N`,88,`o`,`guest_bedroom_6`],[`gbd`,139,9,`S`,88,`o`,`guest_bedroom_6`],[`gbd`,138,9,`S`,35,`t`,`reference`],[`gbd`,144.5,9,`S`,35,`SsS`,`reference`],[`gbd`,84,9,`S`,10,`SS`,`reference`],[`gbd`,89.6,9,`S`,10,`s`,`reference`],[`gbd`,275,75,`N`,47,`ss`,`guest_bedroom_8`],[`gbd`,406,9,`S`,47,`Ss`,`reference`],[`kids`,173.5,338,`W`,48,`ss`,`kids_bedroom_1`],[`kids`,166,360.7,`N`,38,`S`,`kids_bedroom_1`,`builtin`,`new point`],[`kids`,73.5,295.5,`S`,39,`t`,`kids_bedroom_3`],[`kids`,80,295.5,`S`,39,`SssS`,`kids_bedroom_3`],[`kids`,26,295.5,`S`,11,`SS`,`kids_bedroom_3`],[`kids`,31,420.7,`N`,26,`sSs`,`kids_bedroom_3`],[`kids`,121,420.7,`N`,26,`SsS`,`kids_bedroom_1`],[`kids`,128,420.7,`N`,26,`s`,`kids_bedroom_1`],[`kids`,74,295.5,`S`,88,`o`,`kids_bedroom_3`],[`kids`,75,420.7,`N`,90,`o`,`kids_bedroom_3`],[`master`,179,564.7,`N`,44,`ss`,`master_bedroom_4`],[`master`,137.8,564.7,`N`,23,`s`,`master_bedroom_4`],[`master`,131,564.7,`N`,23,`SsS`,`master_bedroom_4`],[`master`,43.5,564.7,`N`,23,`s`,`master_bedroom_6`],[`master`,38,564.7,`N`,23,`SS`,`master_bedroom_6`],[`master`,175,426.7,`S`,47,`ss`,`master_bedroom_6`],[`master`,120,426.7,`S`,41,`SssS`,`master_bedroom_6`],[`master`,113,426.7,`S`,41,`t`,`master_bedroom_6`],[`master`,29,426.7,`S`,10,`SS`,`master_bedroom_6`],[`master`,115,426.7,`S`,88,`o`,`master_bedroom_6`],[`master`,90,564.7,`N`,88,`o`,`master_bedroom_6`],[`master`,221,474,`W`,87,`o`,`master_bedroom_6`],[`master`,221,456,`W`,98,`o`,`master_bedroom_6`],[`master`,242.5,498.7,`S`,47,`ss`,`master_bedroom_8`],[`toilet9`,279.5,81,`S`,49,`Ss`,`guest_bedroom_1`],[`toilet9`,255,103,`E`,79.5,`o`,`guest_bedroom_1`],[`toilet11`,227,394,`E`,49,`Ss`,`common_bathroom_1`],[`toilet11`,238,420.7,`N`,79.5,`o`,`common_bathroom_1`],[`toilet14`,244.5,492.7,`N`,49,`Ss`,`master_bedroom_1`],[`toilet14`,227,478,`E`,81,`o`,`master_bedroom_1`]].map(([e,t,n,r,i,a,o,s=`structure`,c],l)=>{let u=[...a],d=a===`o`,f=a===`B`,p=d?3:f?14:Math.max(3.4,u.reduce((e,t)=>e+Uf[t],0)*.984+.9),m={};for(let e of u)m[e]=(m[e]||0)+1;let h=Object.entries(m).map(([e,t])=>t>1?`${t} ${Hf[e].replace(/switch$/,`switches`).replace(/(socket|point)$/,`$1s`)}`:Hf[e]).join(`, `);return{id:`el_${l}`,room:e,x:t,y:n,facing:r,z:i,mods:u,source:o,layer:s,w:p,h:d?3:f?14:3.4,round:d,board:f,name:h[0].toUpperCase()+h.slice(1)+(c?` (${c})`:``)}}),Gf={master:`floorWood`,toilet9:`bathTile`,toilet11:`bathTile`,toilet14:`bathTile`,utility:`stoneTile`,balcony15:`stoneTile`,balcony3:`stoneTile`},Kf={living:`wallCream`,foyer:`wallCream`,passage:`wallCream`,toilet9:`marbleTile`,toilet11:`marbleTile`,toilet14:`marbleTile`},qf={master:`woodSkirt`,utility:`darkSkirt`,balcony15:`darkSkirt`,balcony3:`darkSkirt`,toilet9:null,toilet11:null,toilet14:null},Jf=109.5,Yf=e=>e.frame(0,0,`S`),Xf=(e,t,n,r,i,a,o,s,c)=>Yf(e).box(t,n,r,o,s,-a,-i,c),Zf=(e,t)=>e>0?`E`:e<0?`W`:t>0?`S`:`N`,Qf={S:{W:`L`,E:`R`},N:{E:`L`,W:`R`},E:{S:`L`,N:`R`},W:{N:`L`,S:`R`}};function $f(e){let t=e.polygon;return t.map(([e,n],r)=>{let[i,a]=t[(r+1)%t.length],o=Math.sign(i-e);return{x0:e,y0:n,x1:i,y1:a,nx:-Math.sign(a-n),ny:o,horiz:n===a,len:Math.abs(i-e)+Math.abs(a-n)}})}function ep(e,t,n){return e.openings.filter(e=>e.rooms.includes(t.id)&&e.axis===`x`===n.horiz&&Math.abs((n.horiz?e.y:e.x)-(n.horiz?n.y0:n.x0))<7.5&&(n.horiz?e.x:e.y)>Math.min(n.horiz?n.x0:n.y0,n.horiz?n.x1:n.y1)&&(n.horiz?e.x:e.y)<Math.max(n.horiz?n.x0:n.y0,n.horiz?n.x1:n.y1))}function tp(e,t){let n=Zf(t.nx,t.ny),r=n===`S`?[Math.min(t.x0,t.x1),t.y0]:n===`N`?[Math.max(t.x0,t.x1),t.y0]:n===`E`?[t.x0,Math.max(t.y0,t.y1)]:[t.x0,Math.min(t.y0,t.y1)];return{F:e.frame(r[0],r[1],n),f:n,u:(e,t)=>n===`S`?e-r[0]:n===`N`?r[0]-e:n===`E`?r[1]-t:t-r[1]}}var np=(e,t)=>e.id.startsWith(`balcony`)&&t.nx>0;function rp(e,t){let n=t.meta.ceilingHeight.value;e.layer=`structure`;for(let r of t.rooms){if(r.exterior)continue;e.room=r.id;let i=r.polygon.map(e=>e[0]),a=r.polygon.map(e=>e[1]),o=Math.min(...i),s=Math.max(...i),c=Math.min(...a),l=Math.max(...a),u=(s-o)*Q,d=(l-c)*Q;e.lmPoly(Gf[r.id]||`floorTile`,Ff(o*Q,0,l*Q),Ff(1,0,0),Ff(0,0,-1),u,d,r.polygon.map(([e,t])=>[(e-o)*Q,(l-t)*Q]),[],{uv:(e,t,n)=>[n.x,-n.z]}),e.lmPoly(`ceiling`,Ff(o*Q,n*Q,c*Q),Ff(1,0,0),Ff(0,0,1),u,d,r.polygon.map(([e,t])=>[(e-o)*Q,(t-c)*Q]));for(let i of $f(r)){let{F:a,f:o,u:s}=tp(e,i);if(np(r,i)){ip(e,a,i.len,n);continue}let c=ep(t,r,i).map(e=>{let t=s(e.x,e.y);return{o:e,a:Math.max(0,t-e.width/2),b:Math.min(i.len,t+e.width/2),z0:e.sill,z1:Math.min(n,e.sill+e.height)}}).sort((e,t)=>e.a-t.a),l=0,u=[];for(let e of c.filter(e=>e.z0===0&&e.z1>=n-.1))u.push([l,e.a]),l=e.b;u.push([l,i.len]);for(let[t,i]of u){if(i-t<.2)continue;let o=c.filter(e=>e.a>=t-.05&&e.b<=i+.05&&e.z1<n-.1),s=[],l=o.filter(e=>e.z0===0);l.some(e=>e.a-t<.05)||s.push([0,0]);for(let e of l)e.a-t>.05&&s.push([e.a-t,0]),s.push([Math.max(0,e.a-t),e.z1],[Math.min(i-t,e.b-t),e.z1]),i-e.b>.05&&s.push([e.b-t,0]);l.some(e=>i-e.b<.05)||s.push([i-t,0]),s.push([i-t,n],[0,n]);let u=([e,t])=>[e*Q,t*Q],d=a.p(1,0,0).sub(a.p(0,0,0)).normalize();e.lmPoly(Kf[r.id]||`wallWhite`,a.p(t,0,0),d,Ff(0,1,0),(i-t)*Q,n*Q,s.map(u),o.filter(e=>e.z0>0).map(e=>[[e.a-t,e.z0],[e.b-t,e.z0],[e.b-t,e.z1],[e.a-t,e.z1]].map(u)),{uv:(e,n)=>[e+t*Q,n]});let f=qf[r.id]===void 0?`tileSkirt`:qf[r.id];if(f){let e=t;for(let t of[...l,{a:i,b:i}]){let n=t.o&&/door|sliding/.test(t.o.type)?2:0;t.a-n-e>.5&&a.box(f,e,t.a-n,-.3,4,-.4,0,{skip:`KB`,seg:20}),e=t.b+n}}}}}for(let r of t.openings)op(e,t,r,n);for(let n of t.walls)ap(e,t,n);hp(e,n),dp(e,t,n),pp(e,t,n);for(let r of t.walls){e.room=`caps`,e.layer=`caps`;let i=r.y1-r.y0>r.x1-r.x0,a=(e,n)=>t.rooms.some(r=>!r.exterior&&t.helpers.pointInPoly(e,n,r.polygon))?0:6,o=(r.x0+r.x1)/2,s=(r.y0+r.y1)/2;Xf(e,`wenge`,r.x0-(i?0:a(r.x0-4,s)),r.x1+(i?0:a(r.x1+4,s)),r.y0-(i?a(o,r.y0-4):0),r.y1+(i?a(o,r.y1+4):0),n+.2,n+.6,{seg:99,r:0})}e.layer=`structure`}function ip(e,t,n,r){t.box(`wallWhite`,0,n,0,5,-.2,8.8,{skip:`B`}),t.box(`wallWhite`,0,n,r-14,r,-.2,8.8,{skip:`T`}),t.box(`rail`,0,n,40.5,42,3.2,5.2),t.box(`rail`,0,n,7.5,8.5,3.6,4.8);for(let e=2;e<n;e+=4)t.box(`rail`,e-.25,e+.25,8.4,40.6,3.95,4.45,{seg:40,r:.02,skip:`TB`});let i=t.p(0,0,0),a=t.p(n,0,9);e.collide(i.x/Q,i.z/Q,a.x/Q,a.z/Q)}function ap(e,t,n){let r=n.y1-n.y0>n.x1-n.x0||n.rooms.length&&Math.abs(n.x1-n.x0-n.thickness)<.01&&!(Math.abs(n.y1-n.y0-n.thickness)<.01),i=[r?[n.y0,n.y1]:[n.x0,n.x1]];for(let e of t.openings){if(e.sill>0||e.height<70||e.axis===`y`!==r)continue;let t=r?e.x:e.y,a=r?e.y:e.x;if(t<(r?n.x0:n.y0)-1||t>(r?n.x1:n.y1)+1)continue;let o=a-e.width/2,s=a+e.width/2;i=i.flatMap(([e,t])=>s<=e||o>=t?[[e,t]]:[[e,o],[s,t]].filter(([e,t])=>t-e>.1))}for(let[t,a]of i)r?e.collide(n.x0,t,n.x1,a):e.collide(t,n.y0,a,n.y1)}function op(e,t,n,r){let i=t.rooms.find(e=>e.id===(n.swingInto||n.rooms[0])),a=t.rooms.find(e=>e.id===n.rooms.find(e=>e!==i.id));e.room=i.id,e.layer=`structure`;let o=$f(i).find(e=>ep(t,i,e).includes(n));if(!o)throw Error(`no edge for `+n.id);let{F:s,f:c,u:l}=tp(e,o),u=l(n.x,n.y),d=u-n.width/2,f=u+n.width/2,p=n.sill,m=Math.min(r,n.sill+n.height),h=Math.abs(o.horiz?n.y-o.y0:n.x-o.x0)*2;if(h<.1)return;let g=n.type===`opening`?`wallCream`:`wallWhite`,_=(t,n,r,i=g,a)=>e.lmRect(i,t,r,n,a),v=(e,t,n)=>s.p(e,t,n),y=(e,t)=>t.clone().sub(e);_(v(d,p,0),y(v(d,p,0),v(d,m,0)),y(v(d,p,0),v(d,p,h)),g),_(v(f,p,0),y(v(f,p,0),v(f,p,h)),y(v(f,p,0),v(f,m,0)),g),_(v(d,m,0),y(v(d,m,0),v(f,m,0)),y(v(d,m,0),v(d,m,h)),m>=r-.1?`ceiling`:g);let b=p>0?g:Gf[n.type===`opening`?`living`:a?.id??i.id]||`floorTile`;_(v(d,p,h),y(v(d,p,h),v(f,p,h)),y(v(d,p,h),v(d,p,0)),b,{uv:(e,t,n)=>[n.x,-n.z]}),(n.type===`window`||n.type===`sliding`)&&e.portals.push({c:v((d+f)/2,(p+m)/2,h/2),u:y(v(d,p,0),v(f,p,0)),v:y(v(d,p,0),v(d,m,0)),n:v(0,0,0).sub(v(0,0,1)).normalize()}),n.type===`door`?sp(e,s,n,d,f,m,h,Qf[c][n.hinge]):n.type===`sliding`||n.type===`window`?lp(e,s,n,d,f,p,m,h):n.type===`shutter`&&cp(s,d,f,p,m,h)}function sp(e,t,n,r,i,a,o,s){let c=2.2,l=`wenge`;t.box(l,r,r+c,0,a,-.4,o+.4,{skip:`B`}),t.box(l,i-c,i,0,a,-.4,o+.4,{skip:`B`}),t.box(l,r+c,i-c,a-c,a,-.4,o+.4);for(let e of[-.7,o])t.box(l,r-1.4,r+.6,0,a+1.4,e,e+.7,{skip:`B`}),t.box(l,i-.6,i+1.4,0,a+1.4,e,e+.7,{skip:`B`}),t.box(l,r+.6,i-.6,a-.6,a+1.4,e,e+.7);let u=r+c+.12,d=i-c-.12,f=a-c-.12,p=n.id===`op_main_door`,m=t.hinge(u,d,.3,f,s,{open:!p,angle:88,th:1.5,label:p?`main door`:`door`,door:!0}),h={part:m};e.proxies[e.proxies.length-1].door=!0,t.box(l,u,d,.3,f,.25,1.25,{...h,seg:20});let g=5.2;for(let e of[0,1.25]){t.box(l,u,u+g,.3,f,e,e+.25,h),t.box(l,d-g,d,.3,f,e,e+.25,h);for(let[n,r]of[[.3,7],[34.5,41.5],[f-5.5,f]])t.box(l,u+g,d-g,n,r,e,e+.25,{...h,grain:`h`})}let _=s===`L`?1:-1,v=s===`L`?d-2.4:u+2.4;for(let[e,n]of[[0,-1],[1.5,1]])t.box(`steel`,v-.8,v+.8,33.5,42.5,e,e+n*.2,h),t.cyl(`steel`,v,39.6,e+n*1.1,.32,1.9,`z`,h),t.box(`steel`,v-_*4.8,v+_*.35,39.2,40,e+n*1.7,e+n*2.2,{...h,r:.15}),t.box(`steel`,Math.min(u,d)+g+1,d-g-1,37.45,38.55,e,e+n*.09,h);let y=t.p(r,0,0),b=t.p(i,0,1.5);e.collide(y.x/Q,y.z/Q,b.x/Q,b.z/Q,{part:m})}function cp(e,t,n,r,i,a){let o=1.9,s=(t,n,r,i,a,o,s)=>e.box(`upvc`,t,n,r,i,a,o,{seg:24,...s}),c=t+o,l=n-o,u=r+o,d=i-o,f=(u+d)/2+1.5;s(t-.1,c,r-.1,i+.1,-.3,2.6),s(l,n+.1,r-.1,i+.1,-.3,2.6),s(c,l,d,i+.1,-.3,2.6),s(c,l,r-.1,u,-.3,2.6),s(t,n,r,i,a-.7,a-.1);let p={part:e.hinge(c,l,u,d,`R`,{d:-.1,th:1.3,angle:88,label:`cable shutter`})};s(c+.08,l-.08,u+.08,d-.08,0,1.2,p),s(c+.8,c+1.7,f-.4,f+1.6,-.35,0,{...p,r:.15}),s(c+1,c+1.5,f+.4,f+.9,-1.1,-.3,p),s(c+.95,c+1.55,f-2.6,f+1,-1.5,-1,{...p,r:.22})}function lp(e,t,n,r,i,a,o,s){let c=1.8,l=s/2,u=n.type===`sliding`&&a===0,d=/vent/.test(n.id),f=(e,n,r,i,a,o,s)=>t.box(`upvc`,e,n,r,i,a,o,{seg:24,...s});if(f(r-.1,r+c,a,o,l-2,l+2),f(i-c,i+.1,a,o,l-2,l+2),f(r+c,i-c,o-c,o+.1,l-2,l+2),f(r+c,i-c,a,a+(u?.9:c),l-2,l+2),a>0){let e=d?.4:1;t.box(`granite`,r-0,i+0,a,a+.7,-e,l-2,{seg:24})}let p=(e,n,r,i,a,o=0,s=`glass`)=>t.box(s,e,n,r,i,a-.1,a+.1,{part:o,r:0,seg:99,skip:`TBLR`});if(d){let e=Math.round((o-a-4)/3.6);for(let n=0;n<e;n++)t.sub((r+i)/2,a+3.6+n*3.6,l,0,-.7).box(`frosted`,-(i-r)/2+c,(i-r)/2-c,-2,2,-.12,.12,{r:0,seg:99});return}let m=r+c,h=i-c,g=a+(u?.9:c),_=o-c,v=(e,t,n,r)=>{let i=u?2.6:1.9,a={part:r};f(e,e+i,g,_,n-.7,n+.7,a),f(t-i,t,g,_,n-.7,n+.7,a),f(e+i,t-i,g,g+i,n-.7,n+.7,a),f(e+i,t-i,_-i,_,n-.7,n+.7,a),p(e+i,t-i,g+i,_-i,n,r)},y=(m+h)/2;v(y-1.2,h,l+.9,0);let b=t.slide(m,y+1.2,g,_,y-m-3,{along:`u`,d:l-1.6,label:u?`balcony door`:`window`});v(m,y+1.2,l-.8,b);let x=u?40:(g+_)/2;if(t.box(u?`upvc`:`steel`,m+.8,m+1.7,x-4,x+4,l-2.6,l-1.5,{part:b,r:.25}),u){let n=t.p(m,0,l-1),r=t.p(y,0,l+1);e.collide(n.x/Q,n.z/Q,r.x/Q,r.z/Q,{part:b});let i=t.p(y,0,l-1),a=t.p(h,0,l+1);e.collide(i.x/Q,i.z/Q,a.x/Q,a.z/Q)}}function up(e,t,n){let r=e.length,i=[],a=[];for(let n=0;n<r;n++){let[a,o]=e[(n+r-1)%r],[s,c]=e[n],[l,u]=e[(n+1)%r],d=[Math.sign(s-a),Math.sign(c-o)],f=[Math.sign(l-s),Math.sign(u-c)];i.push({p:[s+(-d[1]-f[1])*t,c+(d[0]+f[0])*t],d0:d,d1:f})}for(let{p:e,d0:t,d1:r}of i){let i=[e[0]-t[0]*n,e[1]-t[1]*n],o=[i[0]+r[0]*n,i[1]+r[1]*n];for(let e=0;e<=10;e++){let i=e/10*Math.PI/2;a.push([o[0]-r[0]*n*Math.cos(i)+t[0]*n*Math.sin(i),o[1]-r[1]*n*Math.cos(i)+t[1]*n*Math.sin(i)])}}return a}function dp(e,t,n){e.layer=`builtin`;let r=Jf,i=Yf(e);for(let[a,o,s]of[[`living`,10,16],[`foyer`,10,16]]){e.room=a;let c=t.rooms.find(e=>e.id===a).polygon,l=c.map(e=>e[0]),u=c.map(e=>e[1]),d=Math.min(...l),f=Math.min(...u),p=Math.max(...l),m=Math.max(...u),h=([e,t])=>[(e-d)*Q,(t-f)*Q],g=up(c,o,s);e.lmPoly(`ceiling`,Ff(d*Q,r*Q,f*Q),Ff(1,0,0),Ff(0,0,1),(p-d)*Q,(m-f)*Q,c.map(h),[g.map(h)]);let _=(e,t,n,r,a)=>{let o=[],s=[],c=[];for(let e=0;e<=t.length;e++){let i=t[(e+t.length-1)%t.length],a=t[e%t.length],l=t[(e+1)%t.length],u=-(l[1]-i[1]),d=l[0]-i[0],f=Math.hypot(u,d)||1;u/=f,d/=f;for(let e of[n,r])o.push(a[0],e,a[1]),s.push(u,0,d);if(e<t.length){let t=e*2;c.push(t,t+2,t+3,t,t+3,t+1)}}let l=new la;l.setAttribute(`position`,new Y(o,3)),l.setAttribute(`normal`,new Y(s,3)),l.setIndex(c),i.geom(e,l)},v=g.flatMap((e,t)=>{let n=g[(t+1)%g.length],r=Math.max(1,Math.ceil(Math.hypot(n[0]-e[0],n[1]-e[1])/14));return Array.from({length:r},(t,i)=>[e[0]+(n[0]-e[0])*i/r,e[1]+(n[1]-e[1])*i/r])});_(`ceiling`,v,r,111.7),_(`led`,up(c,o-1.2,s+1.2),111.7,n);for(let t=0;t<v.length;t+=3){let n=v[t],r=v[(t+3)%v.length],i=Math.hypot(r[0]-n[0],r[1]-n[1]);i<4||e.lights.push({kind:`cove`,layer:`builtin`,p:Ff((n[0]+r[0])/2*Q,112.5*Q,(n[1]+r[1])/2*Q),area:i*1.2*Q*Q,n:Ff(-(r[1]-n[1])/i,.35,(r[0]-n[0])/i).normalize(),col:[1,.78,.42],pow:26})}}e.room=`living`,e.lmRect(`ceiling`,Ff(179.5*Q,r*Q,349.3*Q),Ff(41.5*Q,0,0),Ff(0,(n-r)*Q,0));for(let[t,n]of[[80,158],[130,158],[190,158],[250,158],[317,158],[317,225],[317,285],[317,344],[250,344],[184.5,344],[184.5,294.5],[130,284.5],[80,284.5],[80,221]])fp(e,`living`,t,n,r,5.5);for(let t of[349,404])fp(e,`foyer`,t,182.4,n,9)}function fp(e,t,n,r,i,a){e.room=t;let o=Yf(e);o.cyl(`upvc`,n,i-.12,-r,2.1,.24,`y`,{seg:20}),o.cyl(`lamp`,n,i-.26,-r,1.5,.06,`y`,{seg:18}),e.lights.push({kind:`down`,layer:e.layer,p:Ff(n*Q,(i-.5)*Q,r*Q),area:.006,n:Ff(0,-1,0),col:[1,.86,.68],pow:a*34})}function pp(e,t,n){for(let[t,r,i,a,o]of[[`living`,130,221,`bare`,1.5],[`living`,252,250,`bare`,1.5],[`foyer`,376,182,`bare`,.9],[`kitchen`,372,283,`structure`,1.35],[`utility`,379,384,`structure`,.75],[`passage`,200,385,`structure`,.6],[`gbd`,160,78,`structure`,1.5],[`gbd`,335,52,`structure`,.9],[`kids`,85,358,`structure`,1.5],[`master`,118,480,`structure`,1.6],[`master`,262,520,`structure`,.9],[`toilet9`,298,114,`structure`,.7],[`toilet11`,274,385,`structure`,.7],[`toilet14`,266,460,`structure`,.7],[`balcony3`,39,221,`structure`,.4],[`balcony15`,39,78,`structure`,.4]]){e.room=t,e.layer=a;let s=Yf(e);s.cyl(`upvc`,r,n-.7,-i,6.6,1.4,`y`,{seg:32}),s.cyl(`lamp`,r,n-1.45,-i,6,.1,`y`,{seg:32}),e.lights.push({kind:`lamp`,layer:a,p:Ff(r*Q,(n-1.8)*Q,i*Q),area:.073,n:Ff(0,-1,0),col:[1,.87,.72],pow:o*42})}e.layer=`structure`}function mp(e){let t=.984,n={skip:`K`,r:.05,seg:99};for(let r of Wf){e.room=r.room,e.layer=r.layer;let i=e.frame(r.x,r.y,r.facing),{z:a,w:o,h:s}=r,c=(e,t,n,r=`black`,a=-.43)=>i.cyl(r,e,t,a,n,.06,`z`,{seg:10});if(r.round){i.cyl(`plate`,0,a,-.2,1.5,.4,`z`,{seg:24}),i.cyl(`plateDark`,0,a,-.41,.35,.04,`z`,{seg:12});continue}if(i.box(`plateDark`,-o/2-.07,o/2+.07,a-s/2-.07,a+s/2+.07,-.08,0,{skip:`K`,r:0,seg:99}),i.box(`plate`,-o/2,o/2,a-s/2,a+s/2,r.board?-.6:-.32,0,{skip:`K`,r:.1,seg:99}),r.board){i.box(`plate`,-o/2+.8,o/2-.8,a-s/2+.8,a+s/2-.8,-.85,-.6,n),i.box(`plateDark`,o/2-2.2,o/2-1.5,a-.9,a+.9,-.95,-.85,n);continue}let l=-r.mods.reduce((e,t)=>e+(/[Skg]/.test(t)?2:1),0)*t/2;for(let e of r.mods){let r=(/[Skg]/.test(e)?2:1)*t,o=l+.05,s=l+r-.05,u=l+r/2;if(l+=r,i.box(`plate`,o,s,a-.95,a+.95,e===`s`?-.5:-.4,-.32,n),e===`s`)i.box(`plateDark`,o+.12,s-.12,a-.02,a+.02,-.51,-.5,{skip:`K`,r:0,seg:99});else if(e===`S`)c(u,a+.42,.19),c(u-.42,a-.36,.14),c(u+.42,a-.36,.14);else if(e===`k`||e===`d`)i.cyl(`plate`,u,a,-.6,e===`k`?.72:.4,.4,`z`,{seg:18}),i.box(`plateDark`,u-.05,u+.05,a+.1,a+(e===`k`?.62:.36),-.83,-.8,{r:0,seg:99});else if(e===`t`)i.cyl(`steel`,u,a,-.5,.3,.2,`z`,{seg:12}),c(u,a,.12,`black`,-.6);else if(e===`n`)i.box(`black`,u-.27,u+.27,a-.2,a+.25,-.42,-.4,{r:0,seg:99});else if(e===`g`)for(let e=-2;e<=2;e++)i.box(`black`,o+.25,s-.25,a+e*.3-.05,a+e*.3+.05,-.42,-.4,{r:0,seg:99})}}e.layer=`structure`}function hp(e,t){e.layer=`structure`,mp(e);let n=(t,n,r,i)=>{e.room=t,Yf(e).tube(n,i.map(([e,t,n])=>[e,n,-t]),r,{tension:.02,n:i.length*16})};n(`foyer`,`fireOrange`,.6,[[429,155,112.4],[429,210,112.4]]),n(`kitchen`,`fireOrange`,.6,[[332,243,111],[332,347,111]]),n(`gbd`,`fireOrange`,.6,[[105,145,109],[252,145,109]]),n(`passage`,`fireOrange`,.6,[[180,418.6,109],[220,418.6,109]]),n(`kids`,`fireOrange`,.6,[[60,418.6,112],[152,418.6,112]]),n(`kitchen`,`gasYellow`,.35,[[430,346,58.6],[430,312,58.6],[430,311,57.6],[430,311,42]]),n(`utility`,`gasYellow`,.35,[[430.2,355,90],[430.2,412,90]]);for(let[t,n,r]of[[`toilet9`,340,90],[`toilet11`,310,412],[`toilet14`,312,486],[`utility`,424,395]])e.room=t,Xf(e,`steel`,n-2.4,n+2.4,r-2.4,r+2.4,0,.12,{skip:`B`});e.room=`kitchen`,e.frame(431,217.8,`W`).panel(`dado`,0,130.1,33.4,61.1,-.18),e.frame(431,217.8,`S`).panel(`dado`,-46.9,0,33.4,61.1,-.18);let r=e.frame(431,347.9,`N`);r.panel(`dado`,0,19,33.4,57,-.18),r.panel(`dado`,57,63.8,33.4,57,-.18),r.panel(`dado`,19,57,33.4,44.5,-.18)}function gp(e,t=Math.PI/3){let n=e.index?e.toNonIndexed():e,r=n.attributes.position,i=r.count,a;if(r.isBufferAttribute===!0&&r.itemSize===3&&r.normalized===!1)a=r.array;else{a=new Float64Array(i*3);for(let e=0;e<i;e++)a[3*e+0]=r.getX(e),a[3*e+1]=r.getY(e),a[3*e+2]=r.getZ(e)}let o=Math.cos(t),s=(1+1e-10)*100,c=i/3,l=new Float64Array(c*3);for(let e=0;e<c;e++){let t=9*e,n=a[t+0],r=a[t+1],i=a[t+2],o=a[t+3],s=a[t+4],c=a[t+5],u=a[t+6],d=a[t+7],f=a[t+8],p=u-o,m=d-s,h=f-c,g=n-o,_=r-s,v=i-c,y=m*v-h*_,b=h*g-p*v,x=p*_-m*g,S=1/(Math.sqrt(y*y+b*b+x*x)||1);l[3*e+0]=y*S,l[3*e+1]=b*S,l[3*e+2]=x*S}let u=new Int32Array(i),d=new Float64Array(i*3),f=1;for(;f<i*2;)f<<=1;let p=f-1,m=new Int32Array(f),h=0;for(let e=0;e<i;e++){let t=3*e,n=Math.trunc(a[t+0]*s),r=Math.trunc(a[t+1]*s),i=Math.trunc(a[t+2]*s),o=(Math.imul(n,73856093)^Math.imul(r,19349663)^Math.imul(i,83492791))&p;for(;;){let t=m[o];if(t===0){let t=3*h;d[t+0]=n,d[t+1]=r,d[t+2]=i,m[o]=h+1,u[e]=h++;break}let a=3*(t-1);if(d[a+0]===n&&d[a+1]===r&&d[a+2]===i){u[e]=t-1;break}o=o+1&p}}let g=new Int32Array(h+1);for(let e=0;e<i;e++)g[u[e]+1]++;for(let e=0;e<h;e++)g[e+1]+=g[e];let _=new Int32Array(i),v=g.slice(0,h);for(let e=0;e<c;e++){let t=3*e;_[v[u[t+0]]++]=e,_[v[u[t+1]]++]=e,_[v[u[t+2]]++]=e}let y=new Float32Array(i*3);for(let e=0;e<c;e++){let t=3*e,n=l[t+0],r=l[t+1],i=l[t+2];for(let e=0;e<3;e++){let a=t+e,s=u[a],c=0,d=0,f=0;for(let e=g[s],t=g[s+1];e<t;e++){let t=3*_[e],a=l[t+0],s=l[t+1],u=l[t+2];n*a+r*s+i*u>o&&(c+=a,d+=s,f+=u)}let p=1/(Math.sqrt(c*c+d*d+f*f)||1);y[3*a+0]=c*p,y[3*a+1]=d*p,y[3*a+2]=f*p}}return n.setAttribute(`normal`,new Yi(y,3,!1)),n}var _p=.05;function vp(e,t,n,r,i,a=`copper`,o=!0){e.box(a,t-.3,t+.3,n,r,-1.25,-.8,{part:i,r:.14});for(let o of[n+1,r-1])e.box(a,t-.22,t+.22,o-.25,o+.25,-.85,0,{part:i,r:.04});o&&e.cyl(`black`,t,n-1.6,-.04,.38,.12,`z`,{part:i,seg:12})}var yp=(e,t,n,r,i=`copper`)=>i===`black`?e.box(`black`,t-.5,t+.5,n-.5,n+.5,-.9,0,{part:r,r:.1}):e.cyl(i,t,n,-.45,.62,.9,`z`,{part:r,r2:.5,seg:16}),bp=(e,t,n,r,i=5,a=1)=>{e.box(`carcass`,t-i/2,t+i/2,n-.55,n+.55,-.14,.02,{part:r,r:.06}),e.box(`plateDark`,t-i/2+.3,t+i/2-.3,n-.3*a,n-.05,-.16,-.13,{part:r,r:0})};function xp(e,t,n,r,i,a,o){let s=i-r,c=s>60?4:s>36?3:2,l=Math.min(4,s*.18),u=a===`L`?1:-1,d=a===`L`?t:n,f={part:o,inner:!0,r:.06};for(let t=0;t<c;t++){let n=r+l+(s-2*l)*t/(c-1);e.box(`clamp`,d+u*.85,d+u*2.3,n-.95,n+.95,.74,.92,f),e.box(`clamp`,d+u*.8,d+u*2,n-.32,n+.32,.9,1.5,f)}}function Sp(e,t,n,r,i,a,o={}){o.ext&&(r-=.2);let s=e.hinge(t,n,r,i,a,{label:o.label||`shutter`,angle:o.angle}),c={part:s,innerF:`K`},l=t+_p,u=n-_p,d=o.mat||`cream`;if(o.glass){let t=1.1;e.box(`black`,l,l+t,r+_p,i-_p,0,.75,c),e.box(`black`,u-t,u,r+_p,i-_p,0,.75,c),e.box(`black`,l+t,u-t,r+_p,r+_p+t,0,.75,c),e.box(`black`,l+t,u-t,i-_p-t,i-_p,0,.75,c),e.box(`smoke`,l+t,u-t,r+t,i-t,.3,.45,{part:s,r:0,seg:99,skip:`LRTB`})}else o.band?(e.box(o.band[1],l,u,r+_p,o.band[0],0,.75,c),e.box(d,l,u,o.band[0],i-_p,0,.75,c)):e.box(d,l,u,r+_p,i-_p,0,.75,c);xp(e,t,n,r,i,a,s);let f=a===`L`?u:l,p=a===`L`?-1:1;if(o.bar&&vp(e,f+p*1.3,o.bar[0],o.bar[1],s,o.barMat,o.lock!==!1),o.knob&&yp(e,f+p*1.6,o.knob,s,o.knobMat),o.lip)for(let t of[o.lip,o.lip2])t&&bp(e,f+p*1.35,t,s,2.6,t===o.lip2?-1:1);return s}function Cp(e,t,n,r,i,a,o={}){let s=(n-t)/a;for(let n=0;n<a;n++)Sp(e,t+n*s,t+(n+1)*s,r,i,n%2&&!(o.lastAlone&&n===a-1)?`R`:n===a-1&&a%2?o.lastSide||`R`:`L`,o.bar?{...o,lock:o.lock!==!1&&n%2==1}:o)}function wp(e,t,n,r,i,a){let o=n;for(let[n,s,c]of t)s===1?Sp(e,o,o+n,r,i,c||`R`,a):Cp(e,o,o+n,r,i,s,a),o+=n}function Tp(e,t,n,r,i,a,o={}){let s=e.slide(t,n,r,i,a*.72,{label:`drawer`}),c={part:s},l={part:s,inner:!0,r:.03},u=o.mat||`cream`;e.box(u,t+_p,n-_p,r+_p,i-_p,0,.75,{part:s,innerF:`K`,grain:o.grain});let d=t+.9,f=n-.9,p=r+.8,m=i-1.2,h=a-1.5;if(!o.shallow){let t=o.inside||`carcass`;e.box(t,d,d+.5,p,m,.75,h,l),e.box(t,f-.5,f,p,m,.75,h,l),e.box(t,d,f,p,p+.4,.75,h,l),e.box(t,d,f,p,m,h-.5,h,l)}return o.lip&&bp(e,(t+n)/2,i-.7,s,5),o.profile&&e.box(`copper`,t+_p,n-_p,i-.75,i-_p,-.18,.02,c),s}function Ep(e,t,n,r,i,a,o={}){let s=.7,c=o.mat||`carcass`,l=o.inside||c,u=o.d0??.8,d=o.closed!==!1,f=Math.max(3,Math.min(12,(n-t)/3)),p=l===c?0:.06,m={inner:d,r:.03,seg:f},h=o.noL?t:t+s,g=o.noR?n:n-s;if(o.noL||e.box(c,t,t+s,r,i,u,a,{innerF:d?`RF`:``,r:.04}),o.noR||e.box(c,n-s,n,r,i,u,a,{innerF:d?`LF`:``,r:.04}),o.noT||e.box(c,h,g,i-s,i,u,a,{innerF:d?`BF`:``,r:.04}),e.box(c,h,g,r,r+s,u,a,{innerF:d?`TF`:``,r:.04}),l!==c){let t=.05,n={inner:d,r:0,seg:12},c=u+.12,f=a-.4;o.noL||e.box(l,h,h+t,r+s,i-s,c,f,{...n,skip:`LKTB`}),o.noR||e.box(l,g-t,g,r+s,i-s,c,f,{...n,skip:`RKTB`}),e.box(l,h,g,i-s-t,i-s,c,f,{...n,skip:`TKLR`}),e.box(l,h,g,r+s,r+s+t,c,f,{...n,skip:`BKLR`})}e.box(l,h+p,g-p,r+s+p,i-s-p,a-.4,a,{...m,skip:`K`});for(let t of o.shelves||[]){let[n,r=h,i=g]=Array.isArray(t)?t:[t];e.box(o.shelfMat||l,r+p,i-p,n,n+s,u+.6,a-.4,m)}for(let[t,n=r+s,c=i-s]of(o.div||[]).map(e=>Array.isArray(e)?e:[e]))e.box(l,t-s/2,t+s/2,n,c,u+.2,a-.4,m)}function Dp(e,t,n,r,i,a,o,s={}){let c=.7,l=s.mat||`linenGrey`,u={inner:!0,r:.03,seg:Math.max(3,Math.min(12,(n-t)/3))},d=1.4,f=i;t+=.06,n-=.06,o.forEach((i,p)=>{let m=typeof i==`number`?{h:i}:i,h=p===o.length-1,g=h?r:f-m.h;if(h||e.box(l,t,n,g-c,g,s.f??d,a-.4,u),m.rod&&(e.cyl(`steel`,(t+n)/2,f-2.6,a/2,.45,n-t,`x`,{inner:!0,seg:10}),[t+.15,n-.15].forEach(t=>e.cyl(`clamp`,t,f-2.6,a/2,.85,.3,`x`,{inner:!0,seg:14}))),m.split){let r=(t+n)/2;e.box(l,r-c/2,r+c/2,g,f,d,a-.4,u),Dp(e,t,r-c/2,g,f,a,m.split[0],s),Dp(e,r+c/2,n,g,f,a,m.split[1],s)}m.drawer&&Op(e,t,n,g,f,a,m,l),f=g-c})}function Op(e,t,n,r,i,a,o,s){let c=Math.max(.1,(n-t-o.drawer)/2),l=t+c,u=n-c,d=i-(o.lock?.15:.9),f=1.4,p={inner:!0,r:.03};e.box(s,t,l-.06,r,i,1.5,a-.4,p),e.box(s,u+.06,n,r,i,1.5,a-.4,p);let m=e.slide(l,u,r,d,14,{label:`drawer`,d:f}),h={...p,part:m},g=(l+u)/2;e.box(s,l,u,r+.1,d,f,2.0999999999999996,h);for(let[t,n]of[[l,l+.5],[u-.5,u]])e.box(s,t,n,r+.3,d-.8,2.0999999999999996,a-2,h);e.box(s,l,u,r+.3,r+.7,2.0999999999999996,a-2,h),e.box(s,l,u,r+.3,d-.8,a-2.5,a-2,h),o.lock?(e.box(`black`,g-1.9,g+1.9,(r+d)/2-.9,(r+d)/2+.1,.7999999999999999,f,{...h,r:.12}),e.cyl(`black`,g,(r+d)/2+1.2,1.3499999999999999,.4,.14,`z`,{inner:!0,part:m,seg:12})):e.box(`plateDark`,g-3,g+3,d-1.1,d+.02,1.3699999999999999,1.7,{...h,r:0})}var kp=e=>()=>((e=e*16807%2147483647)-1)/2147483646,Ap=(e,t,n)=>new q(e,t,n),jp=class{constructor(){this.p=[],this.n=[],this.i=[]}add(e,t,n,r,i,a=.15){let o=t.clone().cross(i).normalize().multiplyScalar(r/2),s=o.clone().cross(t).normalize();s.y<0&&s.negate();let c=e.clone().addScaledVector(t,n*.45),l=e.clone().addScaledVector(t,n).addScaledVector(s,-n*a),u=this.p.length/3;for(let t of[e,c.clone().add(o),l,c.clone().sub(o)]){this.p.push(t.x,t.y,t.z);let e=s.clone().addScaledVector(Ap(0,1,0),.4).normalize();this.n.push(e.x,e.y,e.z)}this.i.push(u,u+1,u+2,u,u+2,u+3)}geo(){let e=new la;return e.setAttribute(`position`,new Y(this.p,3)),e.setAttribute(`normal`,new Y(this.n,3)),e.setIndex(this.i),e}};function Mp(e,t,n,r,i,a,o){let s=Yf(e);s.lathe(o,[[0,0],[i*.8,0],[i,a],[i*.9,a],[i*.88,a-1]],t,r,-n,{seg:28}),s.cyl(`soil`,t,r+a-1.2,-n,i*.88,.4,`y`,{seg:20})}function Np(e,t,n,r,i,a){let o=Yf(e),s=kp(11),c=new jp;for(let e=0;e<17;e++){let l=e*2.4+s()*.4,u=.45+s()*.55,d=i*(.72+.35*u),f=a*(1.12-u*.72),p=[];for(let e=0;e<=8;e++){let i=e/8,a=f*i*i*.95+f*i*.12;p.push([t+Math.cos(l)*a,r+d*(Math.sin(i*1.75)/.985)*(.6+.4*u),-(n+Math.sin(l)*a)])}if(p.some(e=>-e[2]<154))for(let e of p)e[2]=Math.min(e[2],-154.5);o.tube(`leaf`,p,.22,{n:12,seg:4});let m=new Wo(p.map(e=>Ap(e[0],e[1],-e[2])));for(let e=5;e<24;e++){let t=e/24,n=m.getPoint(t),r=m.getTangent(t),i=r.clone().cross(Ap(0,1,0)).normalize(),a=9.5*Math.sin(Math.PI*(.18+t*.78))+1.5;for(let e of[-1,1])c.add(n,i.clone().multiplyScalar(e).addScaledVector(r,.75).addScaledVector(Ap(0,1,0),.1).normalize(),a,.9,Ap(0,1,0),.22)}}o.geom(`leaf`,c.geo())}function Pp(e,t,n,r,i,a){let o=Yf(e),s=kp(29),c=new jp,l=(e,t,n)=>{for(let r=0;r<t;r++){let t=Ap(s()-.5,s()*.7-.15,s()-.5).normalize();c.add(e.clone().add(Ap((s()-.5)*n,(s()-.5)*n,(s()-.5)*n)),t,1.7+s(),.75,Ap(0,1,0))}};for(let e=0;e<4;e++){let c=e*1.57+s(),u=[[t+Math.cos(c),r-1,-(n+Math.sin(c))]];for(let e=1;e<=4;e++){let o=a*.16*e*(.6+s()*.5);u.push([t+Math.cos(c)*o,r+i*e/4*(.86+.14*s()),Math.max(-347.5,-(n+Math.sin(c)*o))])}o.tube(`stem`,u,.32,{n:14,seg:5});let d=new Wo(u.map(e=>Ap(e[0],e[1],-e[2])));for(let e=0;e<11;e++){let t=.3+.7*e/11,n=d.getPoint(t),r=s()*6.28,i=a*(.34+.45*s())*(1.15-t*.6),c=Ap(n.x+Math.cos(r)*i,n.y+i*.55,Math.min(347,n.z+Math.sin(r)*i));o.tube(`stem`,[[n.x,n.y,-n.z],[c.x,c.y,-c.z]],.13,{n:3,seg:4});for(let e=.35;e<=1;e+=.16)l(n.clone().lerp(c,e),9,4.4)}}o.geom(`leafOlive`,c.geo())}function Fp(e,t,n,r,i,a,o,s=18){let c=Yf(e),l=kp(Math.round(t*7+r)),u=new jp,d=r;a&&(c.lathe(a,[[0,0],[1.7,0],[2.2,2.4],[1.7,5],[0,5]],t,r,-n),d=r+4.6);for(let e=0;e<s;e++){let r=e*2.4,a=.25+.75*l(),o=Ap(Math.cos(r)*(1.05-a*.75),a,Math.sin(r)*(1.05-a*.75)).normalize(),s=Ap(t,d,n);if(u.add(s,o,i*(.6+.4*l()),i*.16,Ap(0,1,0),.12),i>8)for(let e=1;e<4;e++)u.add(s.clone().addScaledVector(o,i*.2*e),Ap(Math.cos(r+e*2),.5,Math.sin(r+e*2)).normalize(),i*.24,i*.13,Ap(0,1,0))}c.geom(o,u.geo())}function Ip(e,t,n,r,i){let a=Yf(e),o=kp(5);for(let e=0;e<12;e++){let s=e*2.4,c=2.6*Math.sqrt(e/12),l=[t+Math.cos(s)*c,r+i*(1-.12*c),-(n+Math.sin(s)*c)];a.tube(`stem`,[[t,r-1,-n],l],.1,{n:3,seg:4}),a.ball(`flower`,l[0],l[1],l[2],.95+o()*.35,{seg:8,seg2:6,s:[1,.75,1]})}}function Lp(e,t,n,r){let i=Yf(e),a=kp(17),o=new jp;i.lathe(`ceramic`,[[0,0],[2.4,0],[3,4],[2.6,4],[2.4,3.4]],t,r,-n);for(let e=0;e<13;e++){let s=e*2.4,c=6+a()*15,l=[Ap(t,r+4,n),Ap(t+Math.cos(s)*3.4,r+5.4,n+Math.sin(s)*2.2-.8),Ap(t+Math.cos(s)*4.6,r+1,Math.min(n+1,n-4.6+Math.sin(s)*1.2)),Ap(t+Math.cos(s)*4.8,r+1-c,Math.min(n+1,n-4.9+Math.sin(s)))],u=new Wo(l);i.tube(`leaf`,l.map(e=>[e.x,e.y,-e.z]),.08,{n:10,seg:4});for(let e=2;e<20;e++){let t=u.getPoint(e/20),n=a()*6.28;o.add(t,Ap(Math.cos(n),-.35,Math.sin(n)).normalize(),1.9,1.35,Ap(0,1,0))}}i.geom(`leaf`,o.geo())}function Rp(e,t,n,r,i){let a=Yf(e),o=kp(3),s=new jp;for(let e=0;e<9;e++){let c=e*2.4,l=5*(.4+.6*o()),u=Ap(t+Math.cos(c)*l,r+i*(.8+.2*o()),Math.min(288,n+Math.sin(c)*l*.6)),d=Ap(t,r,n);a.tube(`stem`,[[d.x,d.y,-d.z],[u.x,u.y,-u.z]],.07,{n:4,seg:4});for(let e=0;e<34;e++){let t=.5+.5*e/34,n=o()*6.28;s.add(d.clone().lerp(u,t),Ap(Math.cos(n)*.5,.9,Math.sin(n)*.5).normalize(),2.4*(1.25-t*.6),.35,Ap(0,1,0),.3)}}a.geom(`pampas`,s.geo())}var zp=new Set([`mirror`,`decal`,`wallPanel`,`light`,`rug`,`ac`,`curtain`,`art`,`archArt`,`decor`,`loft`,`wallUnit`,`shower`,`sink`,`glass`]);function Bp(e,t){e.flat=t;for(let n of t.furniture){e.room=n.room,e.layer=n.layer,e.item=n;let t=ym[n.id]||mm[n.type];t?(t(e.itemFrame(n),n,e),!zp.has(n.type)&&n.elevation<60&&n.h>8&&n.id!==`liv_tv`&&e.collide(...n.bbox,{item:n.id})):console.warn(`no builder for`,n.id,n.type)}e.item=null,e.layer=`structure`}var Vp=[15.2,15.2,15.2,15.2,15.2],Hp=[12,{h:38,rod:1},{h:6,drawer:26.1,lock:1},9.9,9.9],Up=[36,48],Wp=(e,t={})=>(n,r)=>{let i=r.w,a=r.d,o=r.h,s=i/e.reduce((e,t)=>e+t[0],0),c=3.9,l=t.ext??21,u=t.corner===`L`,d=t.corner===`R`,f=t.open===`L`,p=t.open===`R`,m=t.band??24.3;n.box(`wood`,0,i,0,c,.6,a,{skip:`BK`,grain:`h`});let h=4.6,g=o-.7,_=[],v=0;if(e.forEach(([r,i,l,y,b,x],S)=>{let C=r*s,w=!S,T=S===e.length-1,E=w?u?0:f?-.8:.7:v+.35,D=T?v+C-(d?0:p?-.8:.7):v+C-.35;w||_.push(v),Dp(n,E,D,h,g,a,y);let O={mat:`cream`,band:[m,`wood`],bar:b?null:t.bar??Up,lock:!x&&t.lock};wp(n,[[C,i,l]],v,c,o,O),v+=C}),Ep(n,u?-l:f?-.8:0,d?i+l:p?i+.8:i,c,o,a,{div:_,inside:`linenGrey`,mat:`cream`,noL:f,noR:p}),d&&Dp(n,i,i+l-.7,h,g,a,e[e.length-1][3],{f:.8}),u&&Dp(n,.7-l,0,h,g,a,e[0][3],{f:.8}),t.fill){let[e,r]=t.open===`L`?[i,i+t.fill]:[-t.fill,0];n.box(`wood`,e,r,0,c,.6,1.4,{grain:`h`}),n.box(`wood`,e,r,c,m,0,.75),n.box(`cream`,e,r,m,o,0,.75)}if(t.side){let e=t.side===`L`?-.06:i;n.box(`wood`,e,e+.06,0,114.4,0,a,{r:0})}},Gp=(e,t={})=>(n,r)=>{let i=r.w,a=r.d,o=r.elevation,s=o+r.h,c=e.reduce((e,t)=>e+t[0],0),l=e.map(([e,t,n])=>[e*i/c,t,n]),u=t.ext??21,d=t.open===`L`,f=t.open===`R`,p=t.mat||`cream`;Ep(n,t.corner===`L`?-u:d?-.8:0,t.corner===`R`?i+u:f?i+.8:i,o,s,a,{mat:p,inside:t.mat?`carcass`:`linenGrey`,noL:d,noR:f}),t.fill&&n.box(p,...d?[i,i+t.fill]:[-t.fill,0],o,s,0,.75),wp(n,l,0,o,s,{mat:p,knob:o+(t.kz??2.2),knobMat:t.knobMat})},Kp=(e,t,n,r,i)=>{for(let a of i||[3,t-3])for(let t of[3,n-3])e.cyl(`black`,a,r/2,t,.8,r,`y`),e.cyl(`black`,a,.4,t,1.3,.8,`y`)};function qp(e,t,n,r,i,a,o,s,c,l={}){let u={r:0,seg:6,nouvoff:!0,...l},d=n;for(let[n,r,l,f]of c)e.box(t,d,n,i,a,o,s,{...u}),e.box(t,n,r,i,a,o,l,{...u,skip:`LR`}),e.box(t,n,r,i,a,f,s,{...u,skip:`LR`}),d=r;e.box(t,d,r,i,a,o,s,u)}function Jp(e,t,[n,r,i,a],o,s,c={}){let l=c.r??2,u=c.slope??.9,d=c.flange??.7,f=(n+r)/2,p=c.drain??(i+a)/2,m=(e,t)=>{let o=n+e,s=r-e,c=i+e,l=a-e,u=[],d=(e,n,r)=>{for(let i=0;i<=5;i++){let a=r+i/5*Math.PI/2;u.push([e+t*Math.cos(a),n+t*Math.sin(a)])}},f=e=>{let t=u[u.length-1];for(let n=1;n<4;n++)u.push([t[0]+(e[0]-t[0])*n/4,t[1]+(e[1]-t[1])*n/4])};return d(s-t,l-t,0),f([o+t,l]),d(o+t,l-t,Math.PI/2),f([o,c+t]),d(o+t,c+t,Math.PI),f([s-t,c]),d(s-t,c+t,1.5*Math.PI),f([s,l-t]),u},h=(t,n,r,i)=>{let a=t[0].pts.length,o=[],s=[];for(let e of t)for(let[t,n]of e.pts)o.push(t,e.z,-n);for(let e=0;e<t.length-1;e++)for(let t=0;t<a;t++){let n=e*a+t,i=e*a+(t+1)%a,o=n+a,c=i+a;r?s.push(n,i,c,n,c,o):s.push(n,c,i,n,o,c)}let c=new la;c.setAttribute(`position`,new Y(o,3)),c.setIndex(s),c.computeVertexNormals(),e.geom(n,c,i)},g=o-s,_=m(u+2.4,Math.max(.4,l-.6)),v=_.map(([e,t])=>{let n=Math.hypot(e-f,t-p)||1;return[f+(e-f)/n*1.5,p+(t-p)/n*1.5]}),y=_.map(([e,t],n)=>[(e+v[n][0])/2,(t+v[n][1])/2]);h([{pts:m(-d,.3),z:o},{pts:m(-.05,l),z:o},{pts:m(.05,l),z:o-.12},{pts:m(.14,l),z:o-.6},{pts:m(u*.5,l),z:o-s*.45},{pts:m(u,l),z:g+1.5},{pts:m(u+.35,l),z:g+.65},{pts:m(u+1.1,l),z:g+.25},{pts:_,z:g+.14},{pts:y,z:g+.06},{pts:v,z:g}],t,!0,{}),h([{pts:m(-.35,l),z:o-.1},{pts:m(u*.5-.35,l),z:o-s*.45},{pts:m(u-.3,l),z:g+1.2},{pts:m(u+.9,l),z:g-.2},{pts:v,z:g-.4}],t,!1,{inner:!0}),e.cyl(`steel`,f,g+.02,p,1.6,.12,`y`,{seg:20}),e.cyl(`darkSteel`,f,g+.1,p,1.1,.04,`y`,{seg:16});for(let t=0;t<6;t++){let n=t/6*Math.PI*2;e.cyl(`black`,f+.62*Math.cos(n),g+.13,p+.62*Math.sin(n),.16,.03,`y`,{seg:6})}if(c.overflow&&(e.cyl(`steel`,f,o-1.7,a-.3,.5,.16,`z`,{seg:14}),e.cyl(`black`,f,o-1.7,a-.4,.26,.04,`z`,{seg:10})),c.wall){let t={inner:!0};e.cyl(`steel`,f,g-2,p,.75,3.6,`y`,t),e.cyl(`steel`,f,g-5,p,1.3,2.6,`y`,t),e.cyl(`steel`,f,g-4.6,(p+c.wall)/2,.6,c.wall-p,`z`,t)}}var Yp=(e,t)=>{let[n,r,i,a]=e.bbox,[o,s,c,l]=t,u=e.facing;return u===`S`?[o-n,c-n,a-l,a-s]:u===`N`?[i-c,i-o,s-r,l-r]:u===`E`?[a-l,a-s,i-c,i-o]:[s-r,l-r,o-n,c-n]};function Xp(e,t,n,r,i,a,o,s=0,c=!0){let l=Yp(t,n.flat.furniture.find(e=>e.id===r).bbox).map((e,t)=>e+(t%2?-s:s)),u=t.w,d=t.d,f=()=>qp(e,`granite`,0,u,i,a,o,d,[l]);if(f(),!c)return;let p=n.layer;n.layer=`bare`,f();for(let t of[3,u-3])e.box(`steel`,t-.6,t+.6,i-1.2,i,1.5,d,{}),e.box(`steel`,t-.6,t+.6,i-11,i-1.2,d-.5,d,{}),e.tube(`steel`,[[t,i-1.3,5],[t,i-10,d-.6]],.35,{n:1,seg:6});n.collide(...t.bbox,{item:t.id}),n.layer=p}var Zp=(e,t,n,r,i,a,o,s)=>e.box(t,n,r,i,a,o,s,{r:.12,seg:10});function Qp(e){let t=new ds;return e.forEach(([e,n],r)=>r?t.lineTo(e,n):t.moveTo(e,n)),t}function $p(e,t,n,r,i,a=8){let o=Array.isArray(i)?i:[i,i,i,i],s=[],c=(e,t,n,r)=>{for(let i=0;i<=a;i++){let o=r+i/a*Math.PI/2;s.push([e+n*Math.cos(o),t+n*Math.sin(o)])}};return c(t-o[1],r-o[1],o[1],0),c(e+o[0],r-o[0],o[0],Math.PI/2),c(e+o[3],n+o[3],o[3],Math.PI),c(t-o[2],n+o[2],o[2],1.5*Math.PI),s}function em(e,t,n,r,i,a={}){let o=Qp(n);a.hole&&o.holes.push(new us(a.hole.map(([e,t])=>new K(e,t))));let s=new Ys(o,{depth:i,bevelEnabled:!!a.bevel,bevelSize:a.bevel||0,bevelThickness:a.bevel||0,bevelSegments:2,curveSegments:12});s.translate(0,0,-r-i),e.geom(t,s,{uvs:Q,...a})}function tm(e,t,n,r,i,a={}){let o=new Ys(Qp(n.map(([e,t])=>[e,t])),{depth:i-r,bevelEnabled:!0,bevelSize:.12,bevelThickness:.12,bevelSegments:2});o.rotateX(-Math.PI/2),o.translate(0,r,0),e.geom(t,gp(o,.7),{uvs:Q,...a})}function nm(e,t={}){return(n,r)=>{let i=r.w,a=r.d,o=r.h,s=e[e.length-1][1]===`cylinder`?e[e.length-1][0]:0,c=i-s,l=[];n.box(`kcream`,0,c,0,3.9,1.6,a,{skip:`BK`}),n.box(`copper`,0,i,o-1.2,o-.1,.05,.8,{r:.05});let u=0;for(let[r,i,a]of e){if(u&&u<c&&!t.clear&&l.push(u),i!==`blind`){let e=Sp(n,u,u+r,3.9,o-1.3,a,{mat:`kcream`});i===`cylinder`&&n.box(`kcream`,u+.05,u+r-.05,.3,3.8,1.6,2.35,{part:e})}u+=r}if(Ep(n,0,c,3.9,o,a,{shelves:t.clear?[]:[17.5],div:l,noT:t.clear}),s&&(n.box(`carcass`,c,i,o-2,o-1.3,.8,a,{inner:!0}),n.box(`carcass`,c,i,0,o-2,a-.4,a,{inner:!0,skip:`K`}),n.box(`carcass`,c-.02,c+.02,0,4,1.7,a-.4,{inner:!0,r:0})),t.clear)for(let[e,t]of[[10,18],[17,18],[13.5,15.6]])n.cyl(t>16?`steel`:`upvc`,e,t,a-1.4,.8,2,`z`,{inner:!0})}}var rm=(e,t,n,r,i,a,o)=>{Ep(e,t,n,r,i,a,{mat:`ivory`,shelves:[r+11.9],closed:!1}),Sp(e,t,n,r,i,o,{glass:!0})},im=(e,t)=>{let n=t.elevation,r=t.w;Ep(e,0,r,n,n+t.h,t.d,{mat:`wood`,d0:0,closed:!1})},am=(e,t,n,r=3)=>(i,a,o)=>{let s=a.w,c=a.d,l=a.h,u=l-1.6,[d,f]=e;Kp(i,s,c,4,[3,s/2,s-3]),Xp(i,a,o,a.id.replace(`vanity`,`basin`),u,l,-.6);let p=u-r;i.box(`wood`,.3,s-.3,p,u,0,.75,{grain:`h`,innerF:`K`});for(let e of[.3,s-1])i.box(`wood`,e,e+.7,p,u,.75,c,{inner:!0,grain:`h`});f>d&&Ep(i,d,f,4,p,c,{mat:`wood`,d0:.2,closed:!1,shelves:[4.7+n]});let[m,h]=t;Ep(i,m,h,4,p,c,{noT:!0});for(let e of[m+.7,h-6.7])i.box(`carcass`,e,e+6,4.7+n,5.4+n,c-18.2,c-.4,{inner:!0});let g=(m+h)/2;Sp(i,m,g,4,p,`L`,{});let _=Sp(i,g,h,4,p,`R`,{});i.box(`plateDark`,g-.05,g+1.2,p-8,p-.3,-.05,.05,{part:_,r:.02})};function om(e,t){let n=t.w,r=t.d,i=t.elevation+t.h-.1;Jp(e,`ceramic`,[0,n,0,r],i-1.6,t.h-1.8,{r:1.7,slope:1.3,flange:.9,drain:r*.62,overflow:!0,wall:r+4.4}),sm(e,n/2,i,r+2)}function sm(e,t,n,r){e.cyl(`steel`,t,n+.12,r,1.05,.24,`y`,{seg:24}),e.cyl(`steel`,t,n+2.4,r,.82,4.6,`y`,{r2:.74,seg:24});let i=e.sub(t,n+3.6,r,0,.16);i.box(`steel`,-.55,.55,-.35,.4,-5,.3,{r:.16}),i.cyl(`darkSteel`,0,-.42,-4.4,.36,.2,`y`,{seg:14}),e.cyl(`steel`,t,n+4.95,r,.8,.6,`y`,{r2:.62,seg:24}),e.sub(t,n+5.3,r,0,.22).box(`steel`,-.42,.42,-.12,.16,-3.4,.5,{r:.08})}function cm(e,t,n,r){e.cyl(`steel`,t,n+.6,r,.9,1.2,`y`),e.tube(`steel`,[[t,n,r],[t,n+8,r],[t,n+11.4,r-1.6],[t,n+12,r-4],[t,n+10.6,r-6.4],[t,n+9,r-6.8]],.42,{n:30}),e.box(`steel`,t+.6,t+2.6,n+2,n+2.5,r-.25,r+.25,{r:.12})}function lm(e,t,n,r,i,a){qp(e,`steel`,0,t,r,r+.14,0,n,i,{seg:8});for(let[i,a,o,s]of[[0,t,0,.35],[0,t,n-.35,n],[0,.35,.35,n-.35],[t-.35,t,.35,n-.35]])e.box(`steel`,i,a,r+.1,r+.26,o,s,{r:.06});i.forEach(t=>Jp(e,`steel`,t,r+.06,a,{r:2,slope:.5,flange:.5,wall:n+3}))}var um=(e,t,n)=>{let r=t.w,i=t.elevation,a=t.h;e.box(`steel`,0,r,i,i+a,-.25,t.d,{skip:`K`}),e.box(`mirror`,.4,r-.4,i+.4,i+a-.4,-.3,-.2,{r:0,seg:99,skip:`KTBLR`}),n.mirrors.push({F:e,u0:.4,u1:r-.4,z0:i+.4,z1:i+a-.4,d:-.32,room:t.room,layer:t.layer})},dm=(e,t,n)=>{let r=t.w,i=t.elevation,a=t.h;em(e,`creamMatt`,$p(0,r,i,i+a,[4,4,.2,.2]),0,t.d,{hole:$p(1.5,r-1.5,i+1.5,i+a-1.5,[2.8,2.8,.2,.2])}),em(e,`mirror`,$p(1.5,r-1.5,i+1.5,i+a-1.5,[2.8,2.8,.2,.2]),.3,.1),n.mirrors.push({F:e,outline:$p(1.5,r-1.5,i+1.5,i+a-1.5,[2.8,2.8,.2,.2]),d:.28,room:t.room,layer:t.layer})},fm=(e,t)=>{let n=t.w,r=t.d,i=t.h,a=16.4;e.box(`wood`,0,n,0,3.9,.6,r,{skip:`B`,grain:`h`}),Ep(e,0,n,3.9,i-.7,r,{mat:`wood`,inside:`linenBeige`}),e.box(`wood`,0,n,i-.7,i,0,r,{grain:`h`}),Tp(e,0,n,3.9,a,r,{mat:`wood`,lip:!0,inside:`linenBeige`}),Tp(e,0,n,a,i-.8,r,{mat:`wood`,inside:`linenBeige`})};function pm(e,t){let n=t.w,r=t.elevation,i=t.h,a=t.d,o=new Ys(Qp([[.3,r+1.2],[0,r+3.4],[0,r+i-1.6],[.7,r+i],[a,r+i],[a,r],[2.6,r]].map(([e,t])=>[e,t])),{depth:n,bevelEnabled:!0,bevelSize:.25,bevelThickness:.25,bevelSegments:3});o.rotateY(Math.PI/2),e.geom(`acWhite`,o),e.box(`plateDark`,1.5,n-1.5,r+.5,r+1.1,.9,2.6,{r:0}),e.box(`plateDark`,.6,n-.6,r+3.2,r+3.28,-.3,-.2,{r:0})}var mm={ac:pm,wc(e,t){let n=t.w/2,r=t.d,i=[[0,.62,.74,12.8],[1.4,.6,.72,12.8],[5,.6,.72,12.6],[9.5,.76,.86,12.1],[13.5,.98,1,11.2],[15,1,1,11]],a=[],o=[];i.forEach(([e,t,r,i])=>{for(let o=0;o<=28;o++){let s=o/28*Math.PI*2;a.push(n+7.2*t*Math.cos(s),e,-(i+10*r*Math.sin(s)))}});for(let e=0;e<i.length-1;e++)for(let t=0;t<28;t++){let n=e*29+t;o.push(n,n+1,n+28+2,n,n+28+2,n+28+1)}let s=new la;s.setAttribute(`position`,new Y(a,3)),s.setIndex(o),s.computeVertexNormals(),e.geom(`ceramic`,s),e.box(`ceramic`,n-6.6,n+6.6,7,15,18,r+.1,{r:1});let c=Array.from({length:40},(e,t)=>{let r=t/40*Math.PI*2,i=Math.sin(r);return[n+7.4*Math.cos(r)*1,11+10.2*(i>0?Math.min(i,.82):i)]});tm(e,`ceramic`,c,15.2,15.7),tm(e,`ceramic`,c.map(([e,t])=>[n+(e-n)*.98,11+(t-11)*.98]),15.95,16.7)},ledge(e,t,n){let r=t.w,i=t.h,a=t.d;e.panel(`marbleTile`,0,r,0,i-1,0);let o=(t,r,a)=>{let o=e.p(t,0,r),s=e.p(t,0,a).sub(o);n.lmRect(`marbleTile`,o,s,e.p(t,i-1,r).sub(o))};o(0,a,0),o(r,0,a),Zp(e,`granite`,-.3,r+.3,i-1,i,-.4,a);let s=r/2;e.box(`steel`,s-3.2,s+3.2,33.5,38,-.35,0,{r:.1}),e.box(`plate`,s-2.6,s-.1,34.1,37.4,-.5,-.3),e.box(`plate`,s+.1,s+2.6,34.1,37.4,-.5,-.3);let c=r-4;e.box(`steel`,c-.8,c+.8,24,26.6,-1.4,0,{r:.2}),e.cyl(`steel`,c,27.6,-1.6,.5,4,`y`),e.tube(`steel`,[[c,25.6,-1.6],[c-.8,17,-2.4],[c-1.8,11,-1.8],[c-2.4,17,-1.2],[c-1.2,24,-1]],.24,{n:30})},glass(e,t,n){let r=t.w,i=t.h,a=t.details.door===`N`,o=1.5,s=a?r*.52:r*.48,[c,l]=a?[s-o,r]:[0,s+o],[u,d]=a?[.4,s+o]:[s-o,r-.4],f=(t,n,r,a)=>e.box(`glass`,t,n,.6,i-1,r,r+.35,{r:0,seg:99,...a}),p=(t,n,r)=>e.box(`frosted`,t-.18,t+.18,.6,i-1,n-.05,n+.4,{r:0,...r});e.cyl(`steel`,r/2,i,.9,.5,r,`x`,{seg:16});for(let t of[.35,r-.35])e.cyl(`steel`,t,i,.9,1,.7,`x`,{seg:16});e.box(`steel`,c,l,0,.6,.1,.65,{}),f(c,l,.2),p(a?c:l,.2);for(let t of[14,i-14]){let n=a?r:0;e.box(`steel`,Math.min(n,a?n-1.6:1.6),Math.max(n,a?n-1.6:1.6),t-.9,t+.9,.05,.7,{})}for(let t of[c+5,l-5])e.box(`steel`,t-.5,t+.5,i-3,i+.2,0,.6,{});let m=e.slide(u,d,.6,i,(a?1:-1)*(d-u-3.4),{along:`u`,d:1.4,th:.5,label:`shower door`}),h={part:m};n.proxies[n.proxies.length-1].door=!0,f(u,d,1.4,h),p(u+.18,1.4,h),p(d-.18,1.4,h);for(let t of[u+5,d-5])e.box(`steel`,t-.55,t+.55,i-3.4,i+.9,1.35,1.85,h),e.cyl(`steel`,t,i+.75,1.1,.75,.5,`z`,{part:m,seg:18});let g=a?u+3:d-3;for(let t of[-.5,2.6])e.box(`steel`,g-.35,g+.35,34,44,t+(t<0?.2:0),t+(t<0?.75:.5),{part:m,r:.15});for(let t of[35,43])e.cyl(`steel`,g,t,1.4,.25,2.8,`z`,{part:m,seg:10});let _=(r,i,a)=>{let o=e.p(r,0,0),s=e.p(i,0,1.6);n.collide(o.x/Q,o.z/Q,s.x/Q,s.z/Q,{item:t.id,...a})};_(c,l),_(u,d,{part:m})},curtain(e,t){let n=t.w,r=t.elevation,i=t.h,a=t.d,o=r+i;e.cyl(`darkSteel`,n/2,o+.4,a/2,.5,n,`x`);let s=(t,n,a,o,s,c)=>{let l=Math.round((a-n)/s*10),u=[],d=[],f=[],p=[];for(let e=0;e<=7;e++)for(let t=0;t<=l;t++){let m=n+(a-n)*t/l,h=m/s*Math.PI*2,g=Math.sin(m*.13+e*.35)*.35,_=o*(.75+.35*e/7),v=c+_*Math.sin(h)+g,y=_*Math.cos(h)*Math.PI*2/s,b=Math.hypot(1,y);if(u.push(m,r+i*(1-e/7),-v),d.push(y/b,0,1/b),f.push(m*Q*1.6,e*.4),t<l&&e<7){let n=e*(l+1)+t;p.push(n,n+l+1,n+1,n+1,n+l+1,n+l+2)}}let m=new la;m.setAttribute(`position`,new Y(u,3)),m.setAttribute(`normal`,new Y(d,3)),m.setAttribute(`uv`,new Y(f,2)),m.setIndex(p),e.geom(t,m)};s(`drape`,0,19,1.35,3.6,a/2-1.2),s(`drape`,n-19,n,1.35,3.6,a/2-1.2),s(`sheer`,14,n-14,.8,4.4,a/2+1.4)},appliance(){},light(e,t){let n=t.w/2,r=t.elevation+t.h/2;e.cyl(`upvc`,n,r,-.9,3.4,2,`z`,{seg:32}),e.cyl(`lamp`,n,r,-1.95,3,.12,`z`,{seg:32})}},hm=e=>(t,n,r)=>{let i=e??n.w/2,a=n.d;t.cyl(`steel`,i,60,a-2,.42,48,`y`),t.tube(`steel`,[[i,83,a-2],[i,86,a-3],[i,86.6,a-8],[i,86,a-13],[i,84.5,a-13.6]],.42,{n:24}),t.cyl(`steel`,i,84,a-13.6,4.6,.5,`y`,{seg:32}),t.cyl(`steel`,i,37,a-2.2,1.1,9,`x`);for(let e of[-5,5])t.cyl(`steel`,i+e,37,a-2.2,1.35,1.8,`x`);t.cyl(`steel`,i+1.8,68,a-3.4,.5,7,`y`),t.cyl(`steel`,i+1.8,72,a-4.6,1.9,.7,`z`,{seg:20}),t.tube(`steel`,[[i+1.8,65,a-3.2],[i+4.6,48,a-3],[i+5,30,a-3],[i+2.6,24,a-3],[i+.6,30,a-3]],.3,{n:40}),t.cyl(`steel`,i+6,20,a-1.4,.6,2.4,`z`)};function gm(e,t,n,r,i={}){let a=n.length,o=r.length,s=[],c=[],l=r.reduce((e,t)=>e+t[0],0)/o,u=r.reduce((e,t)=>e+t[1],0)/o,d=0,f=n.map((e,t)=>d+=t?Math.hypot(e[0]-n[t-1][0],e[1]-n[t-1][1]):0),p=[],m=0,h=r.map((e,t)=>m+=t?Math.hypot(e[0]-r[t-1][0],e[1]-r[t-1][1]):0);for(let e=0;e<a;e++){let t=n[Math.max(0,e-1)],m=n[Math.min(a-1,e+1)],g=Math.hypot(m[0]-t[0],m[1]-t[1]),_=(m[1]-t[1])/g,v=-(m[0]-t[0])/g,y=Math.min(f[e],d-f[e]),b=i.end??2,x=y>=b?1:1-(1-Math.sqrt(1-(1-y/b)**2))*(i.pinch??.22);for(let t=0;t<=o;t++){let i=r[t%o],d=l+(i[0]-l)*x,m=u+(i[1]-u)*x;if(s.push(n[e][0]+_*d,m,n[e][1]+v*d),p.push(f[e]*Q,h[t%o]*Q),e<a-1&&t<o){let n=e*(o+1)+t;c.push(n,n+1,n+o+2,n,n+o+2,n+o+1)}}}for(let e of[0,a-1]){let t=s.length/3,n=0,r=0,i=0;for(let t=0;t<o;t++){let a=(e*(o+1)+t)*3;n+=s[a],r+=s[a+1],i+=s[a+2]}s.push(n/o,r/o,i/o),p.push(0,0);for(let n=0;n<o;n++){let r=e*(o+1)+n;e?c.push(t,r,r+1):c.push(t,r+1,r)}}let g=new la;g.setAttribute(`position`,new Y(s,3)),g.setAttribute(`uv`,new Y(p,2)),g.setIndex(c),g.computeVertexNormals();let _=g.attributes.position,v=g.attributes.normal,y=0;for(let e=0;e<a;e++)for(let t=0;t<o;t++){let n=e*(o+1)+t,r=e*(o+1),i=0,a=0,s=0;for(let e=0;e<o;e++)i+=_.getX(r+e)/o,a+=_.getY(r+e)/o,s+=_.getZ(r+e)/o;y+=(_.getX(n)-i)*v.getX(n)+(_.getY(n)-a)*v.getY(n)+(_.getZ(n)-s)*v.getZ(n)}if(y<0){let e=g.index.array;for(let t=0;t<e.length;t+=3){let n=e[t];e[t]=e[t+1],e[t+1]=n}for(let e=0;e<v.array.length;e++)v.array[e]*=-1}Yf(e).geom(t,g)}var _m=(e,t,n,r,i)=>$p(e,t,n,r,i,5);function vm(e,t,n){let r=[],i=(e,t)=>r.push([e,t]);for(let e=190;e>139;e-=3)i(e,154);for(let e=0;e<=14;e++){let t=e/14*Math.PI/2;i(139-44*Math.sin(t),198-44*Math.cos(t))}for(let e=201;e<=222;e+=3)i(95,e);let a=(e,t)=>{let n=[0];for(let e=1;e<r.length;e++)n.push(n[e-1]+Math.hypot(r[e][0]-r[e-1][0],r[e][1]-r[e-1][1]));let i=n[n.length-1],a=e=>{let t=1;for(;t<n.length-1&&n[t]<e;)t++;let i=(e-n[t-1])/(n[t]-n[t-1]);return[r[t-1][0]+(r[t][0]-r[t-1][0])*i,r[t-1][1]+(r[t][1]-r[t-1][1])*i]},o=Math.max(8,Math.round((t-e)*i/2.4)),s=[];for(let n=0;n<=o;n++){let r=n/o;r=r<.12?r*r/.12:r>.88?1-(1-r)**2/.12:r,s.push(a((e+(t-e)*r)*i))}return s},o=(e,t,n,r,i)=>_m(Math.min(1*e,1*t),Math.max(1*e,1*t),n,r,i);gm(n,`sofa`,a(.02,.98),o(1,34,2.4,10.5,1.2),{end:1,pinch:.05}),gm(n,`sofa`,a(.02,.98),o(0,8,9,30,3),{end:1,pinch:.05});let s=[.065,.265,.44,.62,.78,.935];for(let e=0;e<5;e++)gm(n,`sofa`,a(s[e]+.001,s[e+1]-.001),o(8,35,10.5,18,2.6),{end:2.2,pinch:.12}),gm(n,`sofa`,a(s[e]+.002,s[e+1]-.002),o(5.5,13,17.4,33.5,3.2),{end:3,pinch:.22});let c=(e,t,r)=>{let i=n.frame(e,t,r);i.soft(`sofa`,-3.5,3.5,2.4,20,0,35,1.4),i.cyl(`sofa`,0,20.6,17.4,4.5,34.4,`z`,{seg:24}),i.cyl(`sofa`,0,20.6,-.1,3.6,.9,`z`,{seg:24})};c(188.5,189,`S`),c(130,222,`E`);let l=(e,t,r,i,a,o=16,s=-.35)=>n.frame(e,t,`S`).sub(0,r,0,i,s).soft(a,-o/2,o/2,-o/2,o/2,-2.2,2.2,1.6,{puffz:2.2,n:8});l(174,171,25.4,-.2,`cushion`),l(158,171,25.4,.12,`linen`,15),l(118,174,25.4,.8,`cushion`),l(113,205,25.4,1.5,`linen`,15);for(let[e,t]of[[184,158],[184,184],[99,214],[126,214],[104,166]])Xf(n,`woodDark`,e-1,e+1,t-1,t+1,0,2.6)}var ym={foy_bench(e,t){let n=t.w,r=t.d,i=t.h;e.box(`wood`,0,n,0,3.9,.5,r,{skip:`BK`,grain:`h`}),Ep(e,0,n,3.9,i-3,r,{}),Cp(e,0,n,3.9,i-3,2,{lip:i-3.8,lip2:4.6}),e.box(`wood`,0,n,i-3,i-2.2,-.2,r,{grain:`h`}),e.soft(`tan`,.3,n-.3,i-2.2,i,0,r-.3,.9,{n:6,puff:.35})},foy_shoerack(e,t){let n=t.w,r=t.d,i=t.h;e.box(`wood`,0,n,0,3.9,.5,r,{skip:`BK`,grain:`h`}),e.box(`wood`,0,n,i-1,i,-.3,r,{grain:`h`}),Ep(e,0,n,3.9,i-1,r,{div:[n/2],shelves:[10.2,16.5,22.8,28.6]});for(let t of[0,1]){let a=t*n/2;Tp(e,a,a+n/2,i-7,i-1,r,{mat:`wood`,grain:`h`});let o=a+n/4;Sp(e,a,o,3.9,i-7,`L`,{lip:i-7.8,lip2:4.6}),Sp(e,o,a+n/2,3.9,i-7,`R`,{lip:i-7.8,lip2:4.6})}},foy_tallunit(e,t){let n=t.w,r=t.d,i=t.h;e.box(`wood`,0,n,0,3.9,.5,r,{skip:`BK`,grain:`h`}),Ep(e,0,n,3.9,i,15,{mat:`cream`,inside:`carcass`,shelves:[36.6,58.8]}),e.box(`cream`,0,n,3.9,i,15,r,{skip:`FK`}),Sp(e,0,n,3.9,i,`R`,{})},foy_mirror(e,t,n){let r=t.w/2,i=t.elevation+t.h/2,a=t.w/2,o=new rc(9.6,1.7,10,48);e.geom(`terracotta`,o,{at:[r,i,-.3]});for(let[t,n]of[[8,.35],[11.4,.3]])e.geom(`gold`,new rc(t,n,6,48),{at:[r,i,-.8]});for(let t=0;t<72;t++){let n=t/72*Math.PI*2,o=t%2?a:a-1.6;e.sub(r,i,-.2,0,0,n).box(`gold`,11,o,-.12,.12,-.15,.15,{r:0,seg:30})}let s=Array.from({length:40},(e,t)=>[r+8*Math.cos(t/40*6.28319),i+8*Math.sin(t/40*6.28319)]);em(e,`mirror`,s,0,.1),n.mirrors.push({F:e,outline:s,d:-.02,room:t.room,layer:t.layer})},foy_texturepaint(e,t){let n=Jf,r=t.w,i=[[0,21]],a=e=>17+11*Math.sin(e*6.6+4.9)*(.6+.6*e)-4*(1-e);for(let e=0;e<=40;e++){let t=e/40;i.push([Math.max(4,Math.min(r,a(t))),21+t*(n-21)])}i.push([0,n]),Cm(e,`terracotta`,i)},foy_decor(e,t,n){let r=n.frame(0,0,`S`);Fp(n,386,205,36,13,`black`,`leafDark`),r.cyl(`black`,377,37.6,-205,1.5,3.2,`y`);for(let e of[-.25,0,.3])r.sub(377,39,-205,0,0,e).cyl(`stem`,0,3,0,.09,6.5,`y`,{seg:5})},liv_tvwallpaper(e,t){e.panel(`wallpaper`,0,t.w,t.elevation,Jf,0)},liv_tvconsole(e,t){let n=t.w,r=t.d,i=t.elevation,a=i+t.h,o=[[n,.8],[n,r],[0,r],[0,9]];for(let e=1;e<=10;e++){let t=e/10*Math.PI/2;o.push([9-9*Math.cos(t),9-8.2*Math.sin(t)])}tm(e,`coffee`,[[9,.8],...o.map(([e,t])=>[e,t]).filter(([e])=>e<=9.01),[9,r]].filter((e,t,n)=>!t||Math.hypot(e[0]-n[t-1][0],e[1]-n[t-1][1])>.05),i+.1,a-1.3),Ep(e,9,n,i,a-1.2,r,{mat:`coffee`,inside:`linenBeige`,div:[9+(n-9)/4,9+(n-9)/2,9+(n-9)*3/4]});let s=[[n,-.4],[n,r],[-.3,r],[-.3,9]];for(let e=1;e<=10;e++){let t=e/10*Math.PI/2;s.push([9-9.3*Math.cos(t),9-9.4*Math.sin(t)])}tm(e,`wood`,s,a-1.2,a);let c=(n-9)/4;for(let t=0;t<4;t++){let n=9+t*c,o=t===1||t===2,s=a-1.3,l=$p(n+2.6,n+c-2.6,i+1.8,a-4,2),u=$p(n+3.1,n+c-3.1,i+2.3,a-4.5,1.6),d=o?e.flap(n,n+c,i,s,{label:`flap`}):Tp(e,n,n+c,i,s,r-.6,{mat:`coffee`,inside:`linenBeige`});if(o){em(e,`coffee`,$p(n+.06,n+c-.06,i+.05,s-.05,.05,1),0,.75,{part:d,innerF:`K`,hole:u}),e.geom(`panelGlass`,new ec(Qp(u)),{at:[0,0,-.08],part:d});let t=new ec(Qp(u));t.rotateY(Math.PI),t.translate(2*n+c,0,0),e.geom(`panelGlass`,t,{at:[0,0,.12],part:d})}em(e,`coffee`,l,-.25,.25,{part:d,hole:u}),bp(e,n+c/2,a-2.2,d,5)}},liv_displaycolumn(e,t,n){let r=t.elevation,i=t.h,a=t.w,o=t.d;Ep(e,0,a,r,r+i,o,{mat:`wood`,d0:.5,closed:!1,shelves:[1,2,3,4].map(e=>r+i/5*e)});let s=e.hinge(0,a,r,r+i,`L`,{label:`glass door`,th:.4});e.box(`glass`,.08,a-.08,r+.1,r+i-.1,0,.3,{part:s,r:0,seg:99});for(let t of[.025,.34,.66,.975])e.box(`clamp`,0,1.4,r+i*t-.9,r+i*t+.9,-.12,.42,{part:s});e.box(`led`,.75,1.1,r+1,r+i-1,o-1,o-.5,{r:0});for(let t=0;t<5;t++)n.lights.push({kind:`cove`,layer:`builtin`,p:e.p(1.3,r+(t+.5)*i/5,o-.9),area:.004,n:e.p(1,0,-.5).sub(e.p(0,0,0)).normalize(),col:[1,.74,.4],pow:90})},liv_shelf_upper:(e,t)=>e.box(`wood`,0,t.w,t.elevation,t.elevation+t.h,0,t.d,{grain:`h`}),liv_shelf_lower:(e,t)=>e.box(`wood`,0,t.w,t.elevation,t.elevation+t.h,0,t.d,{grain:`h`}),liv_tv(e,t){let n=t.elevation,r=t.w,i=t.h;e.box(`black`,0,r,n,n+i,.2,t.d,{r:.15}),e.box(`blackGlass`,.35,r-.35,n+.5,n+i-.35,.12,.22,{r:0,skip:`K`})},liv_archwall(e,t){let n=t.w,r=t.h,i=n*.44;Cm(e,`terracotta`,[...$p(0,n,4,r,[i,i,.01,.01],14).slice(0,30),[0,4],[n,4]]),e.cyl(`upvc`,n/2,r-3,-.6,2.6,1.2,`z`,{seg:28})},liv_archart(e,t){let n=t.w,r=t.elevation,i=t.h,a=7,o=()=>(a=a*16807%2147483647)/2147483647;for(let t=1;t<n-1;t+=1.25){let a=1-Math.abs(t/n*2-1)*.6,s=(.35+.65*o())*i*a,c=r+i/2+(o()-.5)*3;e.box(o()>.25?`gold`:`black`,t-.45,t+.45,c-s/2,c+s/2,-.6-o(),.4,{r:.05})}e.box(`gold`,0,n,r+i/2-.25,r+i/2+.25,0,.6)},liv_sofaart(e,t){let n=t.w,r=t.elevation,i=t.h;e.box(`black`,0,n,r,r+i,0,t.d-.1,{skip:`K`}),e.box(`painting`,1,n-1,r+1,r+i-1,-.06,.1,{r:0,uvfit:!0,skip:`KLRTB`})},liv_sofa_body:vm,liv_sofa_chaise(){},liv_rug:(e,t)=>e.box(`rug`,0,t.w,.02,t.h,0,t.d,{uvfit:!0,r:.1,seg:8}),liv_coffee1:(e,t)=>xm(e,t),liv_coffee2:(e,t)=>xm(e,t),liv_plant_sofa:(e,t,n)=>{Mp(n,t.x,t.y,0,7.5,14,`black`),Np(n,t.x,t.y,13,52,30)},liv_plant_arch:(e,t,n)=>{Mp(n,t.x,t.y,0,6.5,13,`concrete`),Pp(n,t.x,t.y,12,48,15)},liv_decor(e,t,n){let r=Yf(n),i=172.5,a=283.2,o=e=>20+e*13.24+.75;r.lathe(`ceramic`,[[0,0],[2.9,.1],[3.3,2],[2.9,4.4],[1.6,5.6],[0,6]],i,o(0),-283.2),r.ball(`ceramic`,170.9,o(0)+6.4,-283.2,1.8);for(let e of[-.5,.35])r.sub(170.7+e,o(0)+7.4,-283.2,0,0,e*.5).ball(`ceramic`,0,2,0,.62,{s:[1,3.2,.7]});r.ball(`ceramic`,175.2,o(0)+2,-283.2,.9);for(let[e,t]of[[-2.8,4.2],[.4,3.6],[3.2,3.9]])r.lathe(`wood`,[[0,0],[1.2,0],[1.4,2.2],[0,2.2]],i+e,o(1),-283.2),Fp(n,i+e,a,o(1)+1.8,t,null,`leaf`,9);r.lathe(`ceramic`,[[0,0],[2,0],[2.6,1.8],[2.4,3.4],[1.5,4.2],[1.7,4.7],[0,4.7]],i,o(2),-283.2),Fp(n,i,a,o(2)+4.4,6.5,null,`leafDark`,14),r.lathe(`ceramic`,[[0,0],[1.9,0],[2.5,2],[2,4.2],[1.2,5.2],[1.4,5.8],[0,5.8]],i,o(4),-283.2),Ip(n,i,a,o(4)+5.6,5),Lp(n,92,285.5,80.5),r.lathe(`black`,[[0,0],[2.7,0],[2.7,6],[2.2,6.2],[0,6.2]],82,20,-282.5),Rp(n,82,282.5,25.6,18)},liv_pooja(e,t,n){let r=t.w,i=t.d,a=t.h;e.box(`wood`,0,.75,0,a,0,i),e.box(`wood`,r-.75,r,0,a,0,i),e.box(`wood`,.75,r-.75,a-.75,a,0,i,{grain:`h`}),e.box(`wood`,.75,r-.75,24.3,25.6,.05,i,{grain:`h`}),e.box(`carcass`,.75,r-.75,0,a-.75,i-.5,i,{}),e.box(`wood`,.75,r-.75,0,3.9,i-.8,i-.5,{grain:`h`});for(let[t,n]of[[30.6,0],[24.6,1],[18.6,2]])e.box(`wood`,(r-t)/2,(r+t)/2,a+n*2.4,a+(n+1)*2.4,.4+n*1.6,i-n*1.6,{grain:`h`});Tp(e,.8,r-.8,25.7,34.2,i,{lip:!0}),e.box(`carcass`,.75,r-.75,34.3,36.6,.6,i-.5,{});for(let t of[0,1])for(let n of[52,67.5]){let a=t?r-7.8:.75;e.box(`carcass`,a,a+7,n,n+.7,i-7,i-.5,{})}e.box(`carcass`,.76,.95,36.6,a-.8,1,i-.5,{r:0}),e.box(`carcass`,r-.95,r-.76,36.6,a-.8,1,i-.5,{r:0}),e.box(`carcass`,.8,r-.8,a-3.2,a-.8,.2,2.4);let o=e.roll(.9,r-.9,36.8,a-3.1,{d:.5,label:`blind`});e.box(`blind`,1,r-1,36.8,a-3.1,.6,.75,{part:o,uvfit:!0,r:0});for(let t of[8,r-8])e.cyl(`lamp`,t,a-.85,8,1,.1,`y`),n.lights.push({kind:`down`,layer:`builtin`,p:e.p(t,a-1.2,8),area:.003,n:new q(0,-1,0),col:[1,.82,.6],pow:60});{let t=e.sub(0,0,2.6),n=(r-24)/2,a=r-n,o=i-3.2;t.box(`wood`,n,a,0,3.9,.3,o,{grain:`h`}),Ep(t,n,a,3.9,21,o,{shelves:[12.5],div:[r/2]}),Sp(t,n,r/2,3.9,21,`L`,{lip:20.2}),Sp(t,r/2,a,3.9,21,`R`,{lip:20.2})}},liv_stool_outer:(e,t)=>Sm(e,t),din_breakfast_top(e,t,n){let r=[[312,349.3],[312,293]],i=9.05;for(let e=0;e<=14;e++){let t=Math.PI+e/14*Math.PI;r.push([321.05+i*Math.cos(t),293+i*Math.sin(t)])}r.push([330.1,325.2],[321.9,325.2],[321.9,349.3]),tm(Yf(n),`granite`,r.map(([e,t])=>[e,-t]).reverse(),32,33.5);let a=Yf(n);a.box(`clamp`,314.5,319.5,30.2,32,-349.2,-348.9),a.box(`clamp`,314.5,319.5,31.75,32,-349.2,-345)},din_breakfast_post(e,t){e.cyl(`black`,t.w/2,t.h/2,t.d/2,1.2,t.h,`y`,{seg:20}),e.cyl(`black`,t.w/2,.2,t.d/2,3,.4,`y`,{seg:24}),e.cyl(`clamp`,t.w/2,t.h-.2,t.d/2,3,.4,`y`,{seg:24}),e.cyl(`clamp`,t.w/2,t.h-1,t.d/2,1.5,1.4,`y`,{seg:24})},din_vase(e,t,n){Yf(n).lathe(`frosted`,[[0,0],[1.6,0],[2,3],[1.3,6.4],[1.5,7.2]],317,33.5,-340),Fp(n,317,340,38,10,null,`leafDark`,16)},kit_counter_hob:(e,t)=>Zp(e,`granite`,0,t.w,32,33.4,-.2,t.d),kit_counter_sink:(e,t,n)=>Xp(e,t,n,`kit_sink`,32,33.4,0,.7),kit_counter_fridgewall:(e,t)=>Zp(e,`granite`,0,t.w,32,33.4,0,t.d),kit_base_left:nm([[22,`blind`],[12.8,`x`,`R`],[18,`cylinder`,`L`]]),kit_base_right:nm([[19.8,`x`,`R`]]),kit_sink_base:nm([[20.3,`x`,`L`],[20.3,`x`,`R`]],{clear:!0}),kit_base_fridgewall(e,t,n){nm([[11.65,`x`,`L`],[11.65,`x`,`R`]])(e,t),e.box(`kcream`,23.35,25,3.9,31.9,0,.75),e.box(`kcream`,23.3,26.4,0,3.9,1.6,3),Xf(n,`kcream`,406.9,409,322.5,326.1,3.9,31.9),Xf(n,`kcream`,408.6,410,322.4,327,0,3.9)},kit_drawers_hob(e,t){let n=t.w,r=t.d,i=t.h;e.box(`kcream`,0,n,0,3.9,1.6,r,{skip:`BK`}),Ep(e,0,n,3.9,i,r,{});let a=3.9;for(let t of[16.1,6,6])Tp(e,0,n,a,a+t,r,{mat:`kcream`,profile:!0}),a+=t},kit_sink(e,t){let n=t.w,r=t.d;lm(e,n,r,33.4,[[n-24.6,n-13.6,1.4,r-1.8],[n-12.6,n-1.6,1.4,r-1.8]],7.4);for(let t=1.4;t<n-25.6;t+=1.1)e.box(`steel`,t,t+.45,33.5,33.66,2,r-2.4,{r:.05});cm(e,n-13.1,33.4,r+1.3)},kit_hob(e,t){let n=t.w,r=t.d;e.box(`blackGlass`,-4.75,n+4.75,33.4,33.699999999999996,0,r,{r:.08});for(let[t,r,i]of[[1.5,5.5,1.9],[1.5,13.5,1.4],[n-1.5,5.5,1.4],[n-1.5,13.5,1.9]]){e.cyl(`darkSteel`,t,34,r,i,.6,`y`,{seg:20}),e.cyl(`black`,t,34.4,r,i*.72,.4,`y`,{seg:20});for(let n=0;n<4;n++)e.sub(t,34.8,r,n*Math.PI/2+.4).box(`black`,.9,3.4,-.15,.15,-.18,.18,{r:.04})}for(let t=0;t<5;t++)e.cyl(`steel`,n/2-5+t*2.5,34.1,1.3,.6,.8,`y`)},kit_chimney(e,t){let n=t.w/2,r=t.d;e.box(`steel`,n-6,n+6,80,85,r-10,r,{skip:`KT`});let i=e.sub(n,72,r-8.5,0,-.42);i.box(`blackGlass`,-15.5,15.5,-10,11,-1.2,.2,{r:.1}),i.box(`darkSteel`,-15,15,-9.4,9,.2,5,{r:.1}),e.box(`darkSteel`,n-15,n+15,62.4,65,3.5,r-.2,{})},kit_overhead_left(e,t){let n=t.w,r=t.d,i=t.elevation,a=i+t.h,o=n-14.9;Ep(e,0,o,i,a,r,{shelves:[i+11.7],div:[22.7]}),e.box(`ivory`,.02,12.6,i,a,.05,.75),Sp(e,12.7,22.7,i,a,`L`,{mat:`ivory`,ext:1}),Sp(e,22.7,o,i,a,`R`,{mat:`ivory`,ext:1}),rm(e,o,n,i,a,r,`L`)},kit_overhead_right(e,t){let n=t.w,r=t.d,i=t.elevation,a=i+t.h;rm(e,0,15,i,a,r,`R`),Ep(e,15,n,i,a,r,{}),e.box(`black`,16.2,30,i+2.2,i+21.2,2.4,r-.6,{r:.6,inner:!0}),e.box(`blackGlass`,17,29.2,i+12.6,i+20.6,2.3,2.5,{r:0,inner:!0}),e.box(`darkSteel`,22.4,23.8,i+7.5,i+14,1.6,2.4,{inner:!0}),e.box(`blackGlass`,19,27.2,i+4,i+12,2.3,2.5,{r:0,inner:!0}),Cp(e,15,n,i,a,2,{mat:`ivory`,ext:1})},kit_overhead_fridgewall(e,t){let n=t.w,r=t.d,i=t.elevation,a=i+t.h;Ep(e,0,n,i,a,r,{shelves:[i+11.7],div:[19.9]}),wp(e,[[19.9,1,`L`],[n-19.9,1,`R`]],0,i,a,{mat:`ivory`,ext:1})},kit_shelfbox_left:im,kit_shelfbox_right:im,kit_dado_hob(){},kit_dado_sink(){},kit_loft_hob:Gp([[2,2],[2,2],[2,2],[1,1,`R`]],{mat:`ivory`}),kit_loft_fridgewall:Gp([[1,2],[1,2],[1,2]],{mat:`ivory`}),kit_tallunit(e,t){let n=t.w,r=t.d,i=t.h;e.box(`kcream`,0,n,0,3.9,1.2,r,{skip:`BK`}),Ep(e,0,n,3.9,32,r,{shelves:[17.9]}),Cp(e,0,n,3.9,31.1,2,{mat:`kcream`}),e.box(`copper`,0,n,31.2,32,.1,.8),Ep(e,0,n,32,48.3,r,{closed:!1,d0:0,mat:`kcream`}),e.box(`copper`,0,n,48.3,49.1,.1,.8),Ep(e,0,n,48.3,i,r,{shelves:[66.5]}),Cp(e,0,n,49.2,i,2,{mat:`kcream`})},kit_microwave(e,t){let n=t.w;e.box(`black`,0,n,33.3,45.099999999999994,.3,t.d,{r:.2}),e.box(`blackGlass`,.8,n*.7,34.3,44.099999999999994,.1,.4,{r:.05}),e.box(`darkSteel`,n*.74,n-.7,34.3,44.099999999999994,.15,.4,{}),e.cyl(`steel`,n*.86,36.3,0,1,.5,`z`),e.box(`steel`,n*.7-.5,n*.7,35.3,43.099999999999994,-.7,0,{r:.15})},kit_fridge(e,t){let n=t.w,r=t.d,i=t.h;e.box(`darkSteel`,0,n,1.5,i,2.6,r,{r:.4});for(let[t,r]of[[2,44.6],[45.2,i]]){let i=e.hinge(0,n,t,r,`L`,{label:`fridge`,th:2.5});e.box(`darkSteel`,0,n,t,r,0,2.5,{part:i,r:.35,innerF:`K`})}e.box(`black`,1,n-1,44.6,45.2,.6,2.6,{r:0}),e.box(`black`,.5,n-.5,0,2,1.4,r-1,{}),e.box(`steel`,n/2-2.4,n/2+2.4,46.4,47.2,-.04,.1,{r:0})},utl_sinkbase(e,t){let n=t.w;Kp(e,n,t.d,4),Ep(e,0,n,4,t.h,t.d,{noT:!0}),Cp(e,0,n,4,t.h,2,{mat:`ivory`,knob:t.h-2.5})},utl_counter(e,t,n){Xp(e,t,n,`utl_sink`,32,33.2,0,.7,!1),e.box(`granite`,t.w-.8,t.w,33.2,36.4,0,t.d)},utl_sink(e,t){lm(e,t.w,t.d,33.2,[[1.3,t.w-1.3,1.2,t.d-1.4]],7),cm(e,t.w/2,33.2,t.d+1.5)},utl_wm_platform(e,t){let n=t.w,r=t.d,i=t.elevation,a=i+t.h;e.box(`wood`,n-.75,n,i,a-.8,0,r),e.box(`wood`,0,.75,i,a-.8,0,r);let o=e._part({type:`hinge`,pivot:e.p(0,a,r-.4),axis:e.p(1,0,0).sub(e.p(0,0,0)).normalize(),amount:-1.5,open0:0,label:`lid`},0,n,a-.8,a,0,r-.4);e.box(`wood`,.03,n-.03,a-.4,a,0,r-.4,{part:o,grain:`h`}),e.box(`carcass`,.05,n-.05,a-.78,a-.42,.05,r-.45,{part:o,innerF:`B`})},utl_wm(e,t){let n=t.w,r=t.d,i=t.h+4;e.soft(`darkSteel`,0,n,1.2,i,0,r,2,{n:6}),e.box(`blackGlass`,2,n-2,i-.1,i+.5,2.5,r-5.5,{r:.2}),e.box(`black`,2,n-2,i-.2,i+1.4,r-5,r-1,{r:.4}),e.box(`black`,1,n-1,0,1.4,1,r-1)},utl_wallcab_end(e,t){let n=t.elevation;Ep(e,0,t.w,n,n+t.h,t.d,{div:[22.45],shelves:[[n+11,.7,22.1],[n+6.7,22.8,t.w-.7]]}),Cp(e,0,t.w,n,n+t.h,2,{mat:`ivory`,ext:1})},utl_gasmeter(e,t){let n=t.elevation,r=t.w,i=t.d;e.box(`meter`,.4,r-.4,n+.2,n+t.h-1,1,i-1,{r:.6}),e.box(`blackGlass`,2,r-2,n+4.4,n+6,.9,1.1,{r:0}),e.box(`gasYellow`,1.6,r-1.6,n+1.4,n+3.4,.92,1.1,{r:0});for(let a of[2.4,r-2.4])e.cyl(`gasYellow`,a,n+t.h,i/2,.4,2.6,`y`);e.tube(`gasYellow`,[[2.4,n+t.h+1,i/2],[2.4,88,i/2],[2.4,90,i-.5]],.35,{n:20})},cb_vanity:(e,t,n)=>am([0,0],[.3,t.w-.3],11)(e,t,n),gb_vanity:(e,t,n)=>am([.3,27.6],[27.6,t.w-.3],13)(e,t,n),mb_vanity:am([39.6,63.7],[.3,39.6],11.1,3.5),cb_basin:om,gb_basin:om,mb_basin:om,cb_mirror:um,gb_mirror:um,mb_mirror:um,cb_shower:(e,t,n)=>hm(12)(n.frame(299,372,`S`),{w:24,d:16.7}),gb_shower:(e,t,n)=>hm(16)(n.frame(351,131,`N`),{w:32,d:16}),mb_shower:(e,t,n)=>hm(20)(n.frame(283,442.7,`S`),{w:40,d:16}),gbd_wardrobe:Wp([[39,2,``,[12,{h:38,rod:1},14.6,{drawer:36.3}]],[39,2,``,[12,{h:38,rod:1},14.6,{drawer:36.3}]],[19,1,`R`,[12,{h:51,rod:1},14.3]],[38.6,2,``,[12,{h:46.4,split:[[15,15,15],[15,15,15]]},18.9]],[19.7,1,`L`,Vp,!0]],{side:`L`,corner:`R`}),gbd_return:Wp([[22,1,`R`,Vp,!1,!0],[19.7,1,`R`,Vp]],{open:`L`,fill:2.8}),gbd_loft:Gp([[39,2],[39,2],[19,1,`R`],[38.6,2],[19.7,1,`R`]],{corner:`R`,ext:21.35}),gbd_return_loft:Gp([[1,2]],{open:`L`,fill:3.5}),gbd_dresser:fm,gbd_mirror:dm,mas_wardrobe:Wp([[19.5,1,`R`,Vp,!0],[39.1,2,``,[12,{h:38,rod:1},15.6,{drawer:35.9}]],[18.8,1,`R`,[12,{h:38,rod:1},{h:6.2,drawer:15.4,lock:1},9.9,9.9]]],{side:`R`,corner:`L`}),mas_return:Wp([[20.4,1,`L`,[12,{h:51,rod:1},14.3]],[19.2,1,`L`,Vp,!1,!0]],{open:`R`,fill:2.1}),mas_loft:Gp([[19.5,1,`L`],[39.1,2],[18.8,1,`R`]],{corner:`L`,ext:21.35}),mas_return_loft:Gp([[1,2]],{open:`R`,fill:2.8}),mas_dresser:fm,mas_mirror:dm,kid_wardrobe:Wp([[1,2,``,Hp],[1,2,``,Hp]],{band:32.2,bar:[37,49],lock:!1}),kid_loft:Gp([[1,2],[1,2],[1,2],[1,2]]),kid_nook_table(e,t){let n=t.w,r=t.d,i=t.elevation,a=i+t.h,o=[[n,0],[n,r],[0,r],[0,4]];for(let e=1;e<=8;e++){let t=e/8*Math.PI/2;o.push([4-4*Math.cos(t),4-4*Math.sin(t)])}tm(e,`wood`,o,a-1,a),Ep(e,4,n,i,a-1,r,{mat:`wood`,inside:`linenBeige`}),tm(e,`wood`,[[4,.4],[4,r],[.2,r],...o.slice(3).map(([e,t])=>[e+.2,t+.2])],i,a-1.1),Tp(e,4,4+(n-4)/2,i,a-1.05,r*.8,{mat:`wood`,grain:`h`,inside:`linenBeige`}),Tp(e,4+(n-4)/2,n,i,a-1.05,r*.8,{mat:`wood`,grain:`h`,inside:`linenBeige`})},kid_nook_backlight(e,t,n){let r=t.w;e.panel(`wallWhite`,0,r,t.elevation,t.elevation+t.h,0),e.box(`led`,.5,r-.5,t.elevation+t.h-.5,t.elevation+t.h-.1,-2.4,-1.6,{r:0}),n.lights.push({kind:`cove`,layer:`builtin`,p:e.p(r/2,t.elevation+t.h-.8,-2),area:.02,n:new q(0,-1,0),col:[1,.78,.42],pow:95})},kid_overhead(e,t){let n=t.w,r=t.d,i=t.elevation,a=i+t.h,o=9.8,s=(t,n,r,i)=>{let o=e.hinge(t,n,r,a,i,{label:`shutter`});em(e,`cream`,$p(t+.06,n-.06,r-.2,a-.05,[.05,.05,1.4,1.4]),0,.75,{part:o,innerF:`K`}),xp(e,t,n,r,a,i,o)};Ep(e,0,o,i,a,r-1.1,{mat:`cream`,inside:`linenBeige`,shelves:[i+14]}),s(0,o,i,`L`),Ep(e,o,n,i,i+10.4,r,{mat:`wood`,d0:0,closed:!1}),Ep(e,o,n,i+10.4,a,r,{mat:`cream`,inside:`linenBeige`}),s(o,(o+n)/2,i+10.6,`L`),s((o+n)/2,n,i+10.6,`R`)},kid_laptop(e,t){e.box(`darkSteel`,0,14,32.85,33.45,0,9.6,{r:.1}),e.box(`black`,.8,13.2,33.43,33.480000000000004,3.6,8.6,{r:0});let n=e.sub(7,33.45,9.4,0,-.28);n.box(`black`,-7,7,0,9,-.05,.3,{r:.08}),n.box(`laptopScreen`,-6.7,6.7,.4,8.7,-.08,0,{r:0,uvfit:!0,skip:`KLRTB`})},mas_bed:(e,t)=>bm(e,t,`wood`),gbd_bed:(e,t)=>bm(e,t,`wood`),kid_bed:(e,t)=>bm(e,t,`wood`)};function bm(e,t,n){let r=t.w,i=t.d;e.box(n,0,r,3,11,0,i-3,{grain:`h`}),e.box(`black`,4,r-4,0,3,4,i-6),e.soft(`linen`,1,r-1,11,21,.8,i-3.2,2.6,{n:14,puff:.6}),e.soft(`greyFabric`,0,r,6,46,i-3.4,i-.1,1.5,{n:8}),e.soft(`greyFabric`,.2,r-.2,13,22.4,.1,24,2.2,{n:10}),e.soft(`linen`,.5,r-.5,14,22,23,52,2.4,{n:12,puff:.5});for(let t of[4,r/2+2])e.sub(t+r/4-3,25.6,i-14,0,-1.05).soft(`linen`,-14,14,-9,9,-3,3,2.6,{puffz:1.6,n:10});e.sub(r/2,27,i-22,0,-.95).soft(`cushion`,-10,10,-6,6,-2,2,1.6,{puffz:1.6})}function xm(e,t){let n=t.w/2,r=n,i=t.d/2,a=t.h,o=new ko(n,n,.9,48,1);e.geom(`marble`,o,{at:[r,a-.45,i],uvs:.8}),e.geom(`wood`,new rc(n*.86,.35,6,36).rotateX(Math.PI/2),{at:[r,a-1.1,i]});for(let t=0;t<3;t++){let o=t*2.094+.5,s=n*.72;e.tube(`wood`,[[r+s*Math.cos(o),a-1,i+s*Math.sin(o)],[r+s*.92*Math.cos(o),.6,i+s*.92*Math.sin(o)]],.55,{n:4}),e.tube(`wood`,[[r+s*.92*Math.cos(o),.7,i+s*.92*Math.sin(o)],[r,.7,i]],.45,{n:4})}}function Sm(e,t){let n=t.w,r=t.d,i=t.h,a=[[0,n,i-2.4,i,0,r],[0,2.2,0,i-2.4,0,r],[n-2.2,n,0,i-2.4,0,r]],o=e.slide(0,n,0,i,24,{label:`sit-out bench`,th:r,boxes:a});a.forEach((t,n)=>e.box(`wood`,...t,{part:o,...n?{}:{grain:`h`}}))}function Cm(e,t,n){let r=n.map(e=>e[0]),i=n.map(e=>e[1]),a=Math.min(...r),o=Math.min(...i),s=Math.max(...r)-a,c=Math.max(...i)-o,l=e.p(a,o,.02),u=e.p(a+1,o,.02).sub(l).normalize();e.k.lmPoly(t,l,u,new q(0,1,0),s*Q,c*Q,n.map(([e,t])=>[(e-a)*Q,(t-o)*Q]))}function wm(){let e=new zf;return rp(e,m),Bp(e,m),e.packCharts(),e}var Tm={wallCream:{color:15526366,rough:.92},wallWhite:{color:15921644,rough:.92},ceiling:{color:16184817,rough:.95},marbleTile:{color:16777215,albedo:15329251,rough:.16,tex:`marbleTile`},dado:{color:16777215,albedo:15658732,rough:.2,tex:`dado`},floorTile:{color:16777215,albedo:13484979,rough:.12,tex:`floorTile`,reflect:1},floorWood:{color:16777215,albedo:7622712,rough:.42,tex:`woodFloor`,reflect:.55},bathTile:{color:16777215,albedo:7169889,rough:.45,tex:`bathTile`,reflect:.35},stoneTile:{color:16777215,albedo:8878956,rough:.6,tex:`stoneTile`},tileSkirt:{color:13813944,rough:.25},darkSkirt:{color:7827818,rough:.4},woodSkirt:{color:4860956,rough:.45},cream:{color:15129546,rough:.2},creamMatt:{color:14997702,rough:.55},ivory:{color:15328213,rough:.2},kcream:{color:14537923,rough:.2},coffee:{color:15656924,rough:.28},carcass:{color:15657955,rough:.55},linenGrey:{color:16777215,albedo:10724257,rough:.7,tex:`linenLam`,tint:11382187},linenBeige:{color:16777215,albedo:13155759,rough:.7,tex:`linenLam`,tint:13945018},wood:{color:16777215,albedo:12159589,rough:.48,tex:`walnut`},woodDark:{color:10259586,albedo:7227955,rough:.42,tex:`walnut`},wenge:{color:5064001,albedo:3483679,rough:.45,tex:`walnut`},granite:{color:16777215,albedo:2236706,rough:.12,tex:`granite`},marble:{color:16777215,albedo:15329251,rough:.14,tex:`marble`},copper:{color:13802368,rough:.26,metal:.9,albedo:10909792},gold:{color:13081160,rough:.32,metal:.9,albedo:9399602},steel:{color:12896202,rough:.28,metal:.9,albedo:10198432},darkSteel:{color:7172471,rough:.36,metal:.75,albedo:5593180},clamp:{color:9079950,rough:.62},black:{color:1513239,rough:.4},blackGlass:{color:526602,rough:.06},smoke:{color:1316118,rough:.07,opacity:.62,glass:!0},glass:{color:14675698,rough:.03,opacity:.1,glass:!0},panelGlass:{color:13229536,rough:.04,opacity:.36,glass:!0},frosted:{color:15266034,rough:.4,opacity:.75,glass:!0},upvc:{color:16053748,rough:.35},rail:{color:2500650,rough:.45,metal:.3},ceramic:{color:16250869,rough:.1},mirror:{color:16054264,rough:.02,metal:1,albedo:12106941},terracotta:{color:16777215,albedo:12882543,rough:.9,tex:`terracotta`},wallpaper:{color:16777215,albedo:15525855,rough:.85,tex:`wallpaper`},sofa:{color:16777215,albedo:13352873,rough:.95,tex:`fabric`,tint:14076596},cushion:{color:16777215,albedo:11773069,rough:.95,tex:`fabric`,tint:12365206},tan:{color:16777215,albedo:8931888,rough:.8,tex:`fabric`,tint:10245686},drape:{color:16777215,albedo:10457220,rough:.95,tex:`fabric`,tint:11246736},linen:{color:16777215,albedo:15328992,rough:.95,tex:`fabric`,tint:15855336},greyFabric:{color:16777215,albedo:7697786,rough:.95,tex:`fabric`,tint:8092544},sheer:{color:16777215,rough:.95,opacity:.5,glass:!0,noenv:!0},rug:{color:16777215,albedo:5000528,rough:1,tex:`rug`},leaf:{color:6127420,rough:.6,side:2},leafDark:{color:3495215,rough:.55,side:2},leafOlive:{color:9081920,rough:.65,side:2},pampas:{color:13352356,rough:1,side:2},flower:{color:10235690,rough:.7,side:2},stem:{color:6968380,rough:.8},soil:{color:3877922,rough:1},concrete:{color:7040109,rough:.85},plate:{color:16053231,rough:.35},plateDark:{color:10131861,rough:.5},gasYellow:{color:15316255,rough:.4},fireOrange:{color:14247978,rough:.4},meter:{color:14277596,rough:.5},acWhite:{color:16119542,rough:.35},blind:{color:16777215,albedo:15326402,rough:.8,tex:`blind`},painting:{color:16777215,albedo:9205858,rough:.7,tex:`painting`},laptopScreen:{color:16777215,albedo:5593975,rough:.2,tex:`laptop`},lamp:{color:16777215,rough:.5,lamp:!0},led:{color:16769704,rough:.6,lamp:!0}},Em=Math.PI*2;function Dm(e){let t=e;return()=>((t=t*16807%2147483647)-1)/2147483646}function Om(e,t){let n=Dm(t),r=new Float32Array(e*e);for(let e=0;e<r.length;e++)r[e]=n();return(t,n)=>{t=(t%e+e)%e,n=(n%e+e)%e;let i=t|0,a=n|0,o=t-i,s=n-a,c=o*o*(3-2*o),l=s*s*(3-2*s),u=(i+1)%e,d=(a+1)%e;return(r[a*e+i]*(1-c)+r[a*e+u]*c)*(1-l)+(r[d*e+i]*(1-c)+r[d*e+u]*c)*l}}function km(e,t,n=5){let r=Array.from({length:n},(n,r)=>Om(e<<r,t+r*77));return(t,i)=>{let a=0,o=.5,s=0;for(let c=0;c<n;c++)a+=o*r[c](t*(e<<c),i*(e<<c)),s+=o,o*=.5;return a/s}}var Am=(e,t=e)=>{let n=document.createElement(`canvas`);return n.width=e,n.height=t,[n,n.getContext(`2d`)]};function jm(e,t){let[n,r]=Am(e),i=r.createImageData(e,e),a=i.data;for(let n=0,r=0;n<e;n++)for(let i=0;i<e;i++,r+=4){let[o,s,c]=t(i/e,n/e);a[r]=o,a[r+1]=s,a[r+2]=c,a[r+3]=255}return r.putImageData(i,0,0),[n,r]}var Mm=(e,t,n)=>e.map((e,r)=>e+(t[r]-e)*n),Nm=e=>Math.max(0,Math.min(1,e));function Pm(e,t,n,r,i){e.strokeStyle=i,e.lineWidth=r;for(let r=0;r<=n;r++){let i=r*t/n;e.beginPath(),e.moveTo(i,0),e.lineTo(i,t),e.moveTo(0,i),e.lineTo(t,i),e.stroke()}}function Fm(e,t,n,r,i){let a=Dm(i);for(let i=0;i<n;i++)for(let o=0;o<n;o++){let s=(a()-.5)*r;e.fillStyle=s>0?`rgba(255,255,255,${s})`:`rgba(0,0,0,${-s})`,e.fillRect(i*t/n,o*t/n,t/n,t/n)}}var Im=(e,t)=>{let n=km(3,e),r=km(4,e+9),i=km(6,e+31);return(e,a)=>{let o=(n(e,a)-.5)*.8+(i(e,a)-.5)*.12,s=Math.abs(Math.sin((e+a*1+o)*Em*t/2*1)),c=Math.abs(r(e,a)-.5)*2;return[(1-s)**9*Nm(i(e,a)*2.2-.6),(1-c)**22*.16*Nm(i(a,e)*2-.6),n(a,e)]}},Lm={floorTile:{size:1.6,make(){let e=km(4,5),t=km(24,8,3),[n,r]=jm(1024,(n,r)=>{let i=e(n,r),a=t(n,r);return Mm([222,213,199],[205,194,178],Nm(i*1.6-.3)).map(e=>e+(a-.5)*9)});return Fm(r,1024,2,.05,4),Pm(r,1024,2,2.2,`rgba(150,138,122,.75)`),n}},bathTile:{size:1.2,make(){let e=km(5,15),t=km(30,18,3),[n,r]=jm(512,(n,r)=>{let i=e(n,r),a=t(n,r);return Mm([124,117,109],[88,83,78],Nm(i*2-.5)).map(e=>e+(a-.5)*16)});return Fm(r,512,2,.07,3),Pm(r,512,2,2,`rgba(62,58,54,.9)`),n}},stoneTile:{size:1.2,make(){let e=km(5,45),t=km(40,48,3),[n,r]=jm(512,(n,r)=>{let i=e(n,r),a=t(n,r);return Mm([156,144,128],[118,107,95],Nm(i*2-.5)).map(e=>e+(a-.5)*20)});return Fm(r,512,3,.08,7),Pm(r,512,3,2.4,`rgba(84,76,68,.9)`),n}},marbleTile:{size:1.2,make(){let e=Im(61,4),[t,n]=jm(1024,(t,n)=>{let[r,i,a]=e(t,n),o=Nm(r*.75+i*.42);return Mm(Mm([246,245,243],[233,233,233],a),[128,129,134],o)});return Pm(n,1024,2,1.6,`rgba(196,196,196,.9)`),t}},marble:{size:.8,make(){let e=Im(91,2);return jm(512,(t,n)=>{let[r,i,a]=e(t,n);return Mm(Mm([246,245,243],[230,230,230],a),[120,121,126],Nm(r*.8+i*.5))})[0]}},dado:{size:.4064,make(){let[e,t]=jm(512,()=>[244,244,242]);return Fm(t,512,4,.035,12),Pm(t,512,4,2.6,`rgba(196,196,194,1)`),e}},granite:{size:.4,make(){let e=Dm(7),t=km(20,71,3);return jm(512,(n,r)=>{let i=e(),a=20+t(n,r)*22;return i>.994?[206,178,140]:i>.982?[138,138,142]:i>.9?[58,57,60]:[a,a,a+1]})[0]}},linenLam:{size:.26,make(){let e=Dm(19),[t,n]=Am(512);n.fillStyle=`#ececec`,n.fillRect(0,0,512,512);for(let t of[0,1])for(let r=0;r<1500;r++){let r=(e()*512/2|0)*2,i=e()*512,a=40+e()*190;n.fillStyle=e()>.45?`rgba(70,66,62,${.05+e()*.17})`:`rgba(255,255,255,${.1+e()*.3})`;for(let e of[0,-512])t?n.fillRect(r,i+e,1.6,a):n.fillRect(i+e,r,a,1.6)}return t}},terracotta:{size:1.4,make(){let e=km(4,25),t=km(26,28,3);return jm(512,(n,r)=>{let i=e(n,r),a=t(n,r);return Mm([212,164,130],[184,132,98],Nm(i*2.2-.6)).map(e=>e+(a-.5)*22)})[0]}},fabric:{size:.12,bump:.6,make(){let e=Dm(3);return jm(256,(t,n)=>{let r=Math.sin(t*Em*32),i=Math.sin(n*Em*32),a=214+((Math.sign(Math.sin(t*Em*16)*Math.sin(n*Em*16))>0?r:i)*.5+.5)*34+(e()-.5)*16;return[a,a,a]})[0]}},wallpaper:{size:.62,make(){let e=1024,[t,n]=Am(e);n.fillStyle=`#f4f1ec`,n.fillRect(0,0,e,e);let r=Dm(41),i=[`#e2d9cb`,`#e7dfd4`,`#ddd2c3`,`#ebe5db`],a=(t,r,i,a,o,s)=>{for(let c of[-1024,0,e])for(let l of[-1024,0,e])Math.abs(t+c-e/2)>e/2+a||Math.abs(r+l-e/2)>e/2+a||(n.save(),n.translate(t+c,r+l),n.rotate(i),n.fillStyle=s,n.beginPath(),n.moveTo(0,0),n.quadraticCurveTo(a*.45,-o,a,0),n.quadraticCurveTo(a*.45,o,0,0),n.fill(),n.restore())};for(let t=0;t<7;t++)for(let o=0;o<7;o++){let s=(t+.5+(r()-.5)*.5)*e/7,c=(o+.5+(r()-.5)*.5)*e/7,l=r()*Em,u=i[r()*4|0],d=(r()-.5)*.24;for(let e=0;e<8;e++){let t=62*(1-e*.07);a(s,c,l+.75,t,12,u),a(s,c,l-.75,t,12,u),n.strokeStyle=u,n.lineWidth=2;let r=s+Math.cos(l)*22,i=c+Math.sin(l)*22;n.beginPath(),n.moveTo(s,c),n.lineTo(r,i),n.stroke(),s=r,c=i,l+=d}a(s,c,l,54,11,u)}return t}},rug:{fit:!0,make(){let e=km(5,33),t=Om(256,9);return jm(512,(n,r)=>{let i=e(n*.5,r),a=t(n*12,r*256),o=Nm((i-.35)*2.2)*.65+a*.35;return Mm([44,45,49],[142,143,148],o*o)})[0]}},painting:{fit:!0,make(){let e=km(3,52),t=km(5,58),[n,r]=jm(512,(n,r)=>{let i=t(n,r),a=r+(e(n,r)-.5)*.5;return Mm(Mm([226,214,194],[168,120,82],Nm(a*1.9-.7)),[66,62,60],Nm(a*3-2.1)*.9).map(e=>e+(i-.5)*34)});return r.fillStyle=`rgba(203,160,84,.85)`,r.beginPath(),r.arc(350,170,58,0,Em),r.fill(),n}},blind:{fit:!0,make:Rm},laptop:{fit:!0,make(){let[e,t]=Am(256,160),n=t.createLinearGradient(0,0,0,160);return n.addColorStop(0,`#39497e`),n.addColorStop(.5,`#c77b86`),n.addColorStop(1,`#2c2438`),t.fillStyle=n,t.fillRect(0,0,256,160),t.fillStyle=`#4a4668`,t.beginPath(),t.moveTo(0,130),t.lineTo(60,70),t.lineTo(96,104),t.lineTo(150,54),t.lineTo(256,126),t.lineTo(256,160),t.lineTo(0,160),t.fill(),e}},walnut:{size:.9,url:`walnut`,tone:[189,142,106],k:1},woodFloor:{size:1.9,url:`planks`,tone:[116,80,56],k:1.5}};function Rm(){let[e,t]=Am(620,960);t.fillStyle=`#ecdfc6`,t.fillRect(0,0,620,960);let n=Dm(2);for(let e=0;e<9e3;e++)t.fillStyle=`rgba(${n()>.5?`255,248,230`:`190,165,120`},.10)`,t.fillRect(n()*620,n()*960,3,1.5);let r=t.createLinearGradient(100,250,520,560);r.addColorStop(0,`#d9ae52`),r.addColorStop(.5,`#a87a26`),r.addColorStop(1,`#dcb765`),t.strokeStyle=`#b98f3f`,t.lineWidth=2,t.beginPath(),t.arc(310,395,178,0,Em),t.stroke(),t.lineWidth=1,t.beginPath(),t.arc(310,395,190,0,Em),t.stroke();let i=(e,n,i)=>{t.save(),t.translate(310,460),t.rotate(e),t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(-i,-n*.35,-i*.8,-n*.75,0,-n),t.bezierCurveTo(i*.8,-n*.75,i,-n*.35,0,0),t.fillStyle=`rgba(226,190,112,.55)`,t.fill(),t.strokeStyle=r,t.lineWidth=3,t.stroke(),t.lineWidth=1;for(let e of[-.5,0,.5])t.beginPath(),t.moveTo(0,-6),t.quadraticCurveTo(e*i,-n*.5,e*i*.25,-n*.9),t.stroke();t.restore()};for(let[e,t,n]of[[-1.45,200,42],[1.45,200,42],[-1.1,205,48],[1.1,205,48],[-.74,205,52],[.74,205,52],[-.37,205,54],[.37,205,54],[0,215,56]])i(e,t,n);t.fillStyle=`#a5752a`,t.textAlign=`center`,t.font=`92px "Kohinoor Devanagari","Noto Sans Devanagari",serif`,t.fillText(`ॐ`,310,190),t.strokeStyle=`#b98f3f`,t.lineWidth=2;let a=500;for(let e of[26,34,22,14])t.beginPath(),t.moveTo(310,a),t.lineTo(310+e,a+e*1.2),t.lineTo(310,a+e*2.4),t.lineTo(310-e,a+e*1.2),t.closePath(),t.stroke(),a+=e*2.4+6;t.beginPath(),t.moveTo(310,a),t.lineTo(310,a+46),t.stroke();for(let e of[-130,-90,90,130])t.beginPath(),t.moveTo(310+e,555),t.lineTo(310+e,600),t.stroke(),t.beginPath(),t.arc(310+e,607,6,0,Em),t.stroke();return t.font=`600 54px Georgia,serif`,t.fillText(`M`,310,880),e}var zm=new Map;function Bm(e,t,n,r){if(zm.has(e))return zm.get(e);let i=Lm[e],a;if(i.url){a=new wo(Am(4)[0]);let e=new Image;e.onload=()=>{let[t,n]=Am(1024);n.drawImage(e,0,0,1024,1024);let o=n.getImageData(0,0,1024,1024),s=o.data,c=0;for(let e=0;e<s.length;e+=64)c+=s[e]+s[e+1]+s[e+2];c/=s.length/64;for(let e=0;e<s.length;e+=4){let t=((s[e]+s[e+1]+s[e+2])/c)**i.k;for(let n=0;n<3;n++)s[e+n]=i.tone[n]*t}n.putImageData(o,0,0),a.dispose(),a.image=t,a.needsUpdate=!0,r?.()},e.onerror=()=>r?.(),e.src=`${t}assets/textures/${i.url}.jpg`}else a=new wo(i.make()),r?.();return a.colorSpace=Fn,a.wrapS=a.wrapT=ft,a.anisotropy=n,i.size&&a.repeat.set(1/i.size,1/(i.size*(i.long||1))),zm.set(e,a),a}var Vm=`
#ifdef HAS_PART
attribute float aPart; uniform highp sampler2D uParts;
mat4 partM(){ int i=int(aPart+.5)*4; return mat4(texelFetch(uParts,ivec2(i,0),0),texelFetch(uParts,ivec2(i+1,0),0),texelFetch(uParts,ivec2(i+2,0),0),texelFetch(uParts,ivec2(i+3,0),0)); }
#endif`;function Hm(e){let t=new gc({side:2});return t.onBeforeCompile=t=>{t.uniforms.uParts=e.uParts,t.vertexShader=t.vertexShader.replace(`void main() {`,`#define HAS_PART
`+Vm+`
void main() {`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
transformed=(partM()*vec4(transformed,1.)).xyz;`)},t.customProgramCacheKey=()=>`partdepth`,t}var Um=class{constructor(e,t,n){this.base=e,this.aniso=t,this.onTex=n,this.map=new Map,this.u={uParts:{value:null},uRefl:{value:null},uRes:{value:new K},uReflOn:{value:0},uLamp:{value:0},uSpecSun:{value:.25}}}get(e,t,n,r,i){let a=[e,t,n,r].join(`|`);if(this.map.has(a))return this.map.get(a);let o=Tm[e];if(!o)throw Error(`material `+e);let s=new hc({color:o.tint??o.color,roughness:o.rough,metalness:o.metal||0,side:o.side?2:0});o.tex&&(s.map=Bm(o.tex,this.base,this.aniso,this.onTex),Lm[o.tex].bump&&(s.bumpMap=s.map,s.bumpScale=Lm[o.tex].bump)),o.glass&&(s.transparent=!0,s.opacity=o.opacity,s.depthWrite=!1,s.side=e===`sheer`?2:0);let c=this.u,l={value:i.min},u={value:i.max},d={value:i.probe},f={...r&&{HAS_PART:``},...!n&&{VX_LIGHT:``},...o.reflect&&{PLANAR:``},...o.lamp&&{LAMP:e===`led`?`1`:`0`},...o.glass&&e!==`sheer`&&{GLASSY:``}};s.defines={...s.defines,...f};let p={value:o.reflect||0};return s.onBeforeCompile=e=>{Object.assign(e.uniforms,c,{uBmin:l,uBmax:u,uBpos:d,uPlanar:p}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${Vm}\nvarying vec3 vWp;\n#ifdef VX_LIGHT\nattribute vec3 aLight; varying vec3 vLight;\n#endif`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
#ifdef HAS_PART
mat4 pM=partM(); objectNormal=mat3(pM)*objectNormal;
#endif`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
#ifdef HAS_PART
transformed=(pM*vec4(transformed,1.)).xyz;
#endif
vWp=transformed;
#ifdef VX_LIGHT
vLight=aLight;
#endif`);let t=X.envmap_physical_pars_fragment.replace(`vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec`,`vec3 bA=(uBmax-vWp)/reflectVec, bB=(uBmin-vWp)/reflectVec, bC=max(bA,bB); float bT=min(min(bC.x,bC.y),bC.z); reflectVec=normalize(vWp+reflectVec*max(bT,.05)-uBpos);
 vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec`),n=X.lights_fragment_maps.replace(`iblIrradiance += getIBLIrradiance( geometryNormal );`,``)+`
#ifdef VX_LIGHT
 irradiance += vLight;
#endif
#ifdef PLANAR
 if(uReflOn>.5 && geometryNormal.y*0.+1.>0.){ vec2 q=gl_FragCoord.xy/uRes; q.x=1.-q.x; float dist=length(vViewPosition); vec3 r0=textureLod(uRefl,q,1.2+material.roughness*4.).rgb; vec3 r1=textureLod(uRefl,q,2.6+material.roughness*4.).rgb; radiance=mix(r0,r1,.45)*uPlanar; }
#endif
#ifndef PLANAR
 radiance*=mix(1.,clamp(dot(irradiance,vec3(.333))*.6,.25,1.),.6);
#endif`;e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vWp; uniform vec3 uBmin,uBmax,uBpos; uniform sampler2D uRefl; uniform vec2 uRes; uniform float uReflOn,uPlanar,uLamp,uSpecSun;
#ifdef VX_LIGHT
varying vec3 vLight;
#endif`).replace(`#include <envmap_physical_pars_fragment>`,t).replace(`#include <lights_fragment_maps>`,n).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
reflectedLight.directSpecular*=uSpecSun;`).replace(`#include <opaque_fragment>`,`#ifdef LAMP
 outgoingLight=mix(outgoingLight,diffuseColor.rgb*(LAMP==1?1.15:1.6),LAMP==1?max(uLamp,.8):uLamp);
#endif
#ifdef GLASSY
 diffuseColor.a=clamp(diffuseColor.a+dot(totalSpecular,vec3(.4)),0.,.96);
#endif
#include <opaque_fragment>`)},s.customProgramCacheKey=()=>`aph`+JSON.stringify(f)+!!s.map+!!s.bumpMap,s.userData={mat:e,room:t},this.map.set(a,s),s}},Wm=new q(-11,7.2,-3.5).normalize(),Gm=`
float skHash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float skNoise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(skHash(i),skHash(i+vec2(1,0)),f.x),mix(skHash(i+vec2(0,1)),skHash(i+vec2(1,1)),f.x),f.y); }
float skFbm(vec2 p){ float a=.5,s=0.; for(int i=0;i<5;i++){ s+=a*skNoise(p); p=p*2.03+17.1; a*=.5; } return s; }
vec3 skyColor(vec3 d, float night){
  float h=max(d.y,0.); vec3 zen=vec3(.30,.50,.86), hor=vec3(.86,.92,.99);
  vec3 c=mix(hor,zen,1.-exp(-h*3.2));
  vec2 q=d.xz/(h+.16); float cl=smoothstep(.46,.78,skFbm(q*.75+3.)); c=mix(c,vec3(1.02,1.01,1.),cl*.75*smoothstep(0.,.16,h));
  vec3 n=mix(vec3(.075,.085,.13),vec3(.012,.018,.045),1.-exp(-h*4.)); c=mix(c,n,night);
  float az=atan(d.z,d.x); float ridge=.012+.02*skFbm(vec2(az*9.,1.))+.018*skNoise(vec2(az*46.,4.))+.006*skNoise(vec2(az*210.,2.));
  vec3 tree=mix(vec3(.36,.46,.40),vec3(.02,.026,.03),night), ground=mix(vec3(.47,.50,.44),vec3(.016,.018,.022),night);
  float t=smoothstep(ridge+.002,ridge-.002,d.y); tree*=.72+.56*skFbm(vec2(az*95.,d.y*190.)); hor=mix(hor,vec3(.72,.80,.82),t); c=mix(c,mix(tree,hor*.8*(1.-night)+n*night*.6,.35),t);
  c=mix(c,ground,smoothstep(-.01,-.35,d.y));
  if(night>.5 && d.y<ridge && d.y>-.16){ vec2 g=vec2(az*150.,d.y*170.); float w=step(.93,skHash(floor(g)))*smoothstep(.5,.2,length(fract(g)-.5)); c+=w*vec3(1.,.72,.38)*.7; }
  return c;
}`;function Km(){let e=new pc({side:1,depthWrite:!1,uniforms:{night:{value:0}},vertexShader:`varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }`,fragmentShader:`varying vec3 vD; uniform float night; ${Gm}\nvoid main(){ gl_FragColor=vec4(skyColor(normalize(vD),night),1.); #include <tonemapping_fragment>\n#include <colorspace_fragment>\n}`.replace(`1.); #include`,`1.);
#include`)}),t=new $a(new nc(50,48,24),e);return t.frustumCulled=!1,t.renderOrder=-10,t}var qm=(e,t,n)=>`${e?`night`:`day`}-${+!!t}${+!!n}.lm`;function Jm(e,t,n){let r=2**((e>>>27)-24);t[n]=(e&511)*r,t[n+1]=(e>>>9&511)*r,t[n+2]=(e>>>18&511)*r}async function Ym(e,t){let n=await fetch(e);if(!n.ok)throw Error(`light ${n.status}`);let r=new Uint32Array(await new Response(n.body.pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer()),{w:i,h:a}=t.atlas,o=i*a,s=0;for(let e of t.buckets.values())s+=e.pos.length/3;if(r.length!==o+s)throw Error(`light file does not match the model (${r.length} vs ${o+s}); run npm run bake`);let c=new no(r.slice(0,o),i,a,Ft,Mt);c.minFilter=c.magFilter=vt,c.generateMipmaps=!1,c.channel=1,c.needsUpdate=!0;let l=new Float32Array(s*3);for(let e=0;e<s;e++)Jm(r[o+e],l,e*3);return{map:c,verts:l}}var Xm=9*Q,Zm=1.55,Qm=.6,$m=1.55,eh=3.1,th=class{constructor(e,t){this.cam=e,this.kit=t,this.x=0,this.z=0,this.yaw=0,this.pitch=0,this.vx=0,this.vz=0,this.keys=new Set,this.joy=[0,0],this.bob=0,this.ty=0,this.tp=0,this.duck=!1,this.eye=Zm}place(e,t,n,r,i=-.04){this.x=e*Q,this.z=t*Q,this.yaw=this.ty=Pf(n-e,r-t),this.pitch=this.tp=i,this.vx=this.vz=0,this.apply()}look(e,t){this.ty-=e,this.tp=Math.max(-1.35,Math.min(1.35,this.tp-t))}blocked(e){let t=this.vis;return!(e.layer===`bare`&&t.interior||e.layer===`builtin`&&!t.interior||e.layer===`loose`&&!t.furniture||e.part&&this.open[e.part]>.5)}resolve(e,t){for(let n=0;n<3;n++)for(let n of this.kit.colliders){if(!this.blocked(n))continue;let r=n.x0*Q,i=n.x1*Q,a=n.y0*Q,o=n.y1*Q,s=Math.max(r,Math.min(i,e)),c=Math.max(a,Math.min(o,t)),l=e-s,u=t-c,d=Math.hypot(l,u);if(!(d>=Xm)){if(d>1e-5)e=s+l/d*Xm,t=c+u/d*Xm;else{let n=[[e-r,-1,0],[i-e,1,0],[t-a,0,-1],[o-t,0,1]].sort((e,t)=>e[0]-t[0])[0];e+=n[1]*(n[0]+Xm),t+=n[2]*(n[0]+Xm)}}}return[e,t]}update(e){let t=this.keys,n=(...e)=>e.some(e=>t.has(e)),r=+!!n(`KeyW`,`ArrowUp`)-!!n(`KeyS`,`ArrowDown`)-this.joy[1],i=+!!n(`KeyD`)-!!n(`KeyA`)+this.joy[0];n(`ArrowLeft`)&&(this.ty+=1.9*e),n(`ArrowRight`)&&(this.ty-=1.9*e);let a=Math.hypot(r,i);a>1&&(r/=a,i/=a);let o=n(`ShiftLeft`,`ShiftRight`)||Math.hypot(...this.joy)>.97&&this.joyRun?eh:$m,s=Math.sin(this.yaw),c=Math.cos(this.yaw),l=(-s*r+c*i)*o,u=(-c*r-s*i)*o,d=1-Math.exp(-e*11);this.vx+=(l-this.vx)*d,this.vz+=(u-this.vz)*d;let f=1-Math.exp(-e*28);this.yaw+=(this.ty-this.yaw)*f,this.pitch+=(this.tp-this.pitch)*f;let p=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*e/(Xm*.5)));for(let t=0;t<p;t++){let n=this.x,r=this.z;if([this.x,this.z]=this.resolve(n+this.vx*e/p,r+this.vz*e/p),t===p-1&&e>0){let t=(this.x-n)*p/e,i=(this.z-r)*p/e;Math.hypot(t,i)<Math.hypot(this.vx,this.vz)&&(this.vx=t,this.vz=i)}}this.eye+=((this.duck?Qm:Zm)-this.eye)*(1-Math.exp(-e*12)),this.moving=Math.hypot(this.vx,this.vz)>.05,this.bob+=Math.hypot(this.vx,this.vz)*e,this.apply()}apply(){this.cam.position.set(this.x,this.eye+(this.moving?Math.sin(this.bob*4.6)*.006:0),this.z),this.cam.rotation.set(this.pitch,this.yaw,0,`YXZ`)}get plan(){return[this.x/Q,this.z/Q,Nf(this.yaw)]}},nh=60,rh=23,ih=`rgba(24,22,20,.86)`,ah={W:`rgba(150,62,28,.95)`,H:`rgba(33,84,120,.95)`,D:`rgba(58,98,52,.95)`,E:`rgba(24,22,20,.86)`};function oh(e,t,n=`#fff`){let r=document.createElement(`canvas`),i=r.getContext(`2d`),a=`600 40px system-ui,sans-serif`;i.font=a;let o=Math.ceil(i.measureText(e).width)+36;r.width=o,r.height=60,i.font=a,i.fillStyle=t,i.beginPath(),i.roundRect(0,0,o,60,14),i.fill(),i.fillStyle=n,i.textAlign=`center`,i.textBaseline=`middle`,i.fillText(e,o/2,32);let s=new wo(r);return s.colorSpace=Fn,{map:s,ratio:o/60}}function sh(e,t={}){let{map:n,ratio:r}=oh(e,t.bg||ih,t.fg),i=new Pa(new ba({map:n,toneMapped:!1,transparent:!0})),a=t.h||.105;return i.scale.set(a*r,a,1),i.renderOrder=20,i}var ch=e=>({w:e.dims?.w??e.w,d:e.dims?.d??e.d,h:e.dims?.h??e.h});function lh(e,t){let n=(e,t,n)=>new q(e*Q,n*Q,t*Q),r=t.meta.ceilingHeight.value,i=new lo({color:14177579,toneMapped:!1}),a=new si,o=new si,s=new si,c=new si;a.add(o,s,c),e.add(a);let l=``,u=!1,d=null,f=`ftin`,p=!1,m=new Map,h=new Map,g=e=>{let t=m.get(e);return t||(m.set(e,t=new si),t.visible=e===d,o.add(t)),t},_=(e,...t)=>e.add(new So(new la().setFromPoints(t),i)),y=(e,t,r,i,a,o,s)=>{let c=n(e[0]+r[0],e[1]+r[1],i),l=n(t[0]+r[0],t[1]+r[1],i),u=n(r[0],r[1],0).normalize().multiplyScalar(.05);_(o,c,l,c.clone().add(u),c.clone().sub(u),l.clone().add(u),l.clone().sub(u));let d=sh(v(a,f),s);d.position.copy(c).add(l).multiplyScalar(.5),o.add(d)},b=e=>{e.traverse(e=>{e.geometry?.dispose(),e.isSprite&&(e.material.map.dispose(),e.material.dispose())}),e.clear()},x=(e,t=1.5)=>{let[n,r,i,a]=e.bbox;return{S:[[n,a+t],[i,a+t]],N:[[n,r-t],[i,r-t]],E:[[i+t,r],[i+t,a]],W:[[n-t,r],[n-t,a]]}[e.facing]||[[n,a+t],[i,a+t]]};function S(e){if(b(o),m.clear(),h.clear(),!e.dimensions)return;for(let e of t.rooms){if(e.exterior)continue;let t=g(e.id),i=e.polygon;i.forEach((e,n)=>{let r=i[(n+1)%i.length],a=Math.hypot(r[0]-e[0],r[1]-e[1]);a<20||y(e,r,[-Math.sign(r[1]-e[1])*5,Math.sign(r[0]-e[0])*5],100,a,t)});let a=[i[0][0]+8,i[0][1]+8];_(t,n(...a,.5),n(...a,r-.5));let o=sh(v(r,f));o.position.copy(n(...a,66)),t.add(o)}let i=(e,t)=>{let n=new si;return g(t).add(n),h.set(e,[...h.get(e)||[],n]),n};for(let e of t.openings)for(let t of e.rooms){if(t===`outside`)continue;let n=e.width/2-2,r=e.axis===`x`?[e.x-n,e.y]:[e.x,e.y-n],a=e.axis===`x`?[e.x+n,e.y]:[e.x,e.y+n],o=e.sill+e.height-7;y(r,a,[0,0],o>100?92:o,e.width,i(e.id,t))}for(let r of t.furniture){let t=/^(counter|table)$/.test(r.type);if(!(r.layer===`builtin`?e.interior:r.layer===`loose`&&e.furniture)||r.w<13||r.d<5||r.h<7&&!t||/^(curtain|decor|rug|plant|sink|ac|art|archArt|wallPanel|decal)$/.test(r.type))continue;let a=i(r.id,r.room),o=ch(r),[s,c]=x(r,2);if(y(s,c,[0,0],r.elevation+r.h*.5,o.w,a,{bg:ah.W,h:.075}),r.h<7)continue;_(a,n(...s,r.elevation),n(...s,r.elevation+r.h));let l=sh(v(o.h,f),{bg:ah.H,h:.075});l.position.copy(n(...s,r.elevation+r.h*.72)),a.add(l)}}function C(){for(let e of t.rooms){if(e.exterior)continue;let t=e.polygon,r=e=>(Math.min(...t.map(t=>t[e]))+Math.max(...t.map(t=>t[e])))/2,i=sh(e.name.split(` (`)[0],{bg:`rgba(250,247,242,.94)`,fg:`#2a2622`,h:.1});i.position.copy(n(r(0),r(1),82)),s.add(i)}}let w=(e,t,r,i,a,o)=>new ji(n(e,t,r),n(i,a,o)),T=(e,t,n)=>t-e<n?[(e+t-n)/2,(e+t+n)/2]:[e,t],E=[...t.furniture.filter(e=>e.id!==`liv_decor`).map(e=>{let[t,n,r,i]=e.bbox,a=T(t,r,1.2),o=T(n,i,1.2),s=T(e.elevation,e.elevation+e.h,1.6);return{kind:`item`,id:e.id,it:e,room:e.room,layer:e.layer,rect:e.bbox,box:w(a[0],o[0],s[0],a[1],o[1],s[1]),quiet:/^(wallPanel|decal|light)$/.test(e.type)}}),...t.openings.map(e=>{let t=e.width/2,n=e.axis===`x`?[e.x-t,e.y-2.5,e.x+t,e.y+2.5]:[e.x-2.5,e.y-t,e.x+2.5,e.y+t];return{kind:`opening`,id:e.id,it:e,room:null,rooms:e.rooms,layer:`structure`,rect:n,box:w(n[0],n[1],e.sill,n[2],n[3],e.sill+e.height)}}),...Wf.map(e=>{let t=e.w/2,n=/[NS]/.test(e.facing)?[e.x-t,e.y-1,e.x+t,e.y+1]:[e.x-1,e.y-t,e.x+1,e.y+t];return{kind:`point`,id:e.id,it:e,room:e.room,layer:e.layer,rect:n,box:w(n[0],n[1],e.z-e.h/2,n[2],n[3],e.z+e.h/2)}})];function D(e,t,i,a){let o=e.it,s=[];if(e.kind===`point`)return s.push([`E`,n(o.x,o.y,.5),n(o.x,o.y,o.z-o.h/2),`${v(o.z,f)} up`]),s;if(e.kind===`opening`){let[t,i,c,l]=e.rect,u=o.axis===`x`?[t+1.5,o.y]:[o.x,i+1.5],d=o.axis===`x`?[c-1.5,o.y]:[o.x,l-1.5],p=Math.max(o.sill+4,Math.min(o.sill+o.height-4,a+8));return s.push([`W`,n(...u,p),n(...d,p),`W ${v(o.width,f)}`]),o.height<r-3&&s.push([`H`,n(...u,o.sill),n(...u,o.sill+o.height),`H ${v(o.height,f)}`]),o.sill>1&&s.push([`E`,n(...d,.5),n(...d,o.sill),`${v(o.sill,f)} to sill`]),s}let c=ch(o),[l,u,d,p]=o.bbox,m=o.elevation,h=m+o.h,[g,_]=x(o),y=/[NS]/.test(o.facing),b={S:u,N:p,E:l,W:d}[o.facing]??u,S=h<=a-6?h:m>=a+6?m:Math.max(m+o.h*.12,Math.min(h-o.h*.12,a-10)),C=y?l:u,w=y?d:p,T=y?t:i,E=T>(C+w)/2,D=E?_:g,O=E?g:_;if(s.push([`W`,n(...g,S),n(..._,S),`W ${v(c.w,f)}`]),c.h>=.4&&s.push([`H`,n(...O,m),n(...O,h),`H ${v(c.h,f)}`]),c.d>=.4){let e=(y?D[0]:D[1])+(E?1.5:-1.5)*(T<C||T>w),t=y?D[1]:D[0];s.push([`D`,y?n(e,t,S):n(t,e,S),y?n(e,b,S):n(b,e,S),`D ${v(c.d,f)}`])}return s}let O=new Float32Array(2400),k=new la;k.setAttribute(`position`,new Yi(O,3));let A=new So(k,new lo({color:16738859,toneMapped:!1,depthTest:!1,transparent:!0}));A.frustumCulled=!1,A.renderOrder=24,c.add(A);let j=new Map,ee=[],M=e=>ee[e]??=(()=>{let e=new Pa(new ba({toneMapped:!1,depthTest:!1,transparent:!0,sizeAttenuation:!1}));return e.renderOrder=26,c.add(e),e})(),te=new Ba,N=new q,P=new q,ne=[];function re(){c.visible=!1,ne=[];for(let e of h.values())for(let t of e)t.visible=!0}function ie(e){if(!p)return re(),null;let{cam:t,x:n,y:r}=e,i=t.position.y/Q,a=E.filter(t=>e.on(t.layer));te.origin.copy(t.position),t.getWorldDirection(te.direction);let o=null,s=7;for(let t of a){if(t.box.containsPoint(te.origin)||t.kind===`opening`&&/^open/.test(t.it.type)||!te.intersectBox(t.box,N))continue;let n=N.distanceTo(te.origin)-(t.kind===`point`||t.it.type===`sink`?.06:0);n<s&&e.clear(N.clone().addScaledVector(te.direction,-.05))&&(s=n,o=t)}let l=e=>Math.hypot(Math.max(e.rect[0]-n,0,n-e.rect[2]),Math.max(e.rect[1]-r,0,r-e.rect[3])),u=[];for(let n of a){if(n.quiet&&n!==o)continue;let r=l(n);if(r>(n.kind===`item`?nh:44)&&!(n===o&&s<4.6))continue;n.box.getCenter(N),P.copy(N).sub(t.position);let i=P.length(),a=n.box.containsPoint(t.position)?.6:Math.acos(Math.max(-1,Math.min(1,P.dot(te.direction)/i)));n!==o&&a>1.25||(n.kind===`opening`?!n.rooms.includes(e.room):n.room!==e.room&&n!==o&&!(n.it.spansOpening&&e.clear(N))&&!e.clear(N))||u.push([n===o?-9:r/nh+a*.9+(n.kind===`point`||n.it.type===`post`?.5:n.kind===`opening`?.3:0),n])}u.sort((e,t)=>e[0]-t[0]);let d=[],f=[],m=e.w/2,g=e.h/2;ne=[];let _=0;for(let[,a]of u){if(ne.length>=e.max)break;let o=D(a,n,r,i),s=[];for(let[e,n,r,i]of o){let a=e+i,o=j.get(a);o||j.set(a,o=oh(i,ah[e]));let c=rh*o.ratio,l=[];for(let e of[.5,.38,.62,.26,.74,.14,.86,.04,.96]){if(N.copy(n).lerp(r,e),P.copy(N).applyMatrix4(t.matrixWorldInverse),P.z>-.12)continue;P.copy(N).project(t);let i=P.x*m,a=P.y*g;Math.abs(i)>m-c/2-4||a>g-74||a<-g+18||l.push([i,a,N.clone()])}let u=l.find(([e,t])=>[...d,...s.map(e=>e.r)].every(n=>Math.abs(n[0]-e)>(n[2]+c)/2+3||Math.abs(n[1]-t)>26));u&&s.push({r:[u[0],u[1],c],p:u[2],T:o,A:n,B:r})}s.length&&(ne.push({id:a.id,axes:o.map(e=>e[0]),labels:s.length}),d.push(...s.map(e=>e.r)),f.push(...s))}let v=2*Math.tan(t.fov*Math.PI/360)/e.h;f.forEach((e,n)=>{let r=M(n);if(r.material.map!==e.T.map){let t=!r.material.map;r.material.map=e.T.map,t&&(r.material.needsUpdate=!0)}if(r.visible=!0,r.position.copy(e.p),r.scale.set(rh*e.T.ratio*v,rh*v,1),_<397){let n=P.copy(e.B).sub(e.A).cross(N.copy(t.position).sub(e.A)).normalize().multiplyScalar(.022);for(let[t,r]of[[e.A,e.B],[e.A.clone().add(n),e.A.clone().sub(n)],[e.B.clone().add(n),e.B.clone().sub(n)]])t.toArray(O,_*6),r.toArray(O,_*6+3),_++}});for(let e=f.length;e<ee.length;e++)ee[e].visible=!1;k.setDrawRange(0,_*2),k.attributes.position.needsUpdate=!0,c.visible=!0;let y=new Set(ne.map(e=>e.id));for(let e of a)for(let t of h.get(e.id)||[])t.visible=!y.has(e.id)&&(e.kind===`opening`||l(e)>100);return o}return{group:a,near:ie,get shown(){return ne},setRoom(e){d=e;for(let[t,n]of m)n.visible=t===e},update(e){let t=[e.dimensions,e.unit,e.interior,e.furniture].join();if(p=!!e.dimensions,t!==l){if(l=t,f!==e.unit){for(let e of j.values())e.map.dispose();j.clear()}f=e.unit,S(e),p||re()}e.labels&&!u&&(u=!0,C()),s.visible=!!e.labels}}}function uh(e,t){let n=e.it,r=e=>v(e,t),i={measured:`Measured by the designer`,brochure:`From the builder’s brochure`,derived:`Worked out from other measurements`};if(e.kind===`point`)return{name:n.name,size:`Centre ${r(n.z)} above the floor`,source:n.source===`reference`?`From the reference flat, not in the designer’s drawings`:`Position read off the designer’s drawings`};if(e.kind===`opening`)return{name:{door:`Door`,sliding:`Sliding door`,window:`Window`,shutter:`Cable shutter`,ventilator:`Ventilator`,opening:`Opening`,open:`Opening`}[n.type]||`Opening`,size:`W ${r(n.width)} × H ${r(n.height)}`,place:n.sill>1?`Sill ${r(n.sill)} above the floor`:``,source:i[n.provenance]||`Estimated`};let a=ch(n),o=n.elevation+n.h,s=[[`W`,a.w],[`D`,a.d],[`H`,a.h]].filter(([,e])=>e>=.4).map(([e,t])=>`${e} ${r(t)}`).join(` × `);return{name:n.name.replace(/\s*\([^)]*\)/g,``),size:s,place:n.elevation>1?`Bottom ${r(n.elevation)}, top ${r(o)} above the floor`:``,inside:(n.interiorDims||[]).map(e=>`${e.label.replace(/\s*\([^)]*\)/g,``)}: ${[[`W`,e.w],[`D`,e.d],[`H`,e.h]].filter(([,e])=>e).map(([e,t])=>`${e} ${r(t)}`).join(` × `)}`),source:i[n.provenance]||`Estimated`}}var dh={living:{at:[286,236,120,218,-.06],probe:[215,235]},foyer:{at:[412,168,329,205,-.05]},dining:{at:[192,212,300,290,-.03]},kitchen:{at:[341,256,424,296,-.08],probe:[367,285]},utility:{at:[342,396,412,366,-.12],probe:[379,392]},gbd:{at:[92,26,250,74,-.1],probe:[170,45]},balcony15:{at:[40,128,36,20,-.02]},balcony3:{at:[40,270,34,160,-.02]},toilet9:{at:[305,90,262,124,-.16],probe:[298,105]},kids:{at:[30,314,150,392,-.12],probe:[85,358]},passage:{at:[200,330,200,420,-.02]},toilet11:{at:[244,366,282,420,-.2],probe:[274,385]},master:{at:[66,446,262,556,-.04],probe:[150,470]},toilet14:{at:[266,484,232,446,-.18],probe:[264,465]}},fh=[[`living`,`Living`],[`dining`,`Dining`],[`foyer`,`Foyer`],[`kitchen`,`Kitchen`],[`utility`,`Utility`],[`master`,`Master bedroom`],[`toilet14`,`Master bath`],[`kids`,`Kids bedroom`],[`gbd`,`Guest bedroom`],[`toilet9`,`Guest bath`],[`toilet11`,`Common bath`],[`balcony3`,`Living balcony`],[`balcony15`,`Guest balcony`]],ph=`./`,mh=4.5,hh=4,gh=m.meta.ceilingHeight.value,_h=class{constructor(e,t,n){this.el=e,this.state={...t},this.hooks=n}async init(){let e=matchMedia(`(pointer:coarse)`).matches;this.touch=e;let t=this.renderer=new Mf({antialias:!0,powerPreference:`high-performance`});this.el.replaceChildren(t.domElement),t.toneMapping=7,t.toneMappingExposure=1,t.shadowMap.enabled=!0,t.shadowMap.type=1,t.shadowMap.autoUpdate=!1,t.info.autoReset=!1,this.quality=e?1:2,this.scene=new gi,this.cam=new Xc(66,1,.04,120),this.scene.add(this.sky=Km());let n=this.sun=new $c(16773336,1.9),r=new q(223*Q,1.2,286*Q);n.position.copy(r).addScaledVector(Wm,22),n.target.position.copy(r),n.castShadow=!0,n.shadow.mapSize.setScalar(e?2048:4096),Object.assign(n.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:1,far:45}),n.shadow.bias=-4e-4,n.shadow.normalBias=.012,n.shadow.radius=3,this.scene.add(n,n.target),this.hooks.progress?.(.1,`Building rooms`),await new Promise(e=>setTimeout(e)),this.kit=wm(),this.mats=new Um(ph,Math.min(8,t.capabilities.getMaxAnisotropy()),()=>{}),this.build(),this.hooks.progress?.(.4,`Loading light`),this.player=new th(this.cam,this.kit),this.player.vis=this.state,this.player.open=this.t,this.notes=lh(this.scene,m),await this.applyVariant(),this.hooks.progress?.(.85,`Finishing`),this.zoom=1,this.fov0=64,this.goto(`living`),this.input(),this.resize(),new ResizeObserver(()=>this.resize()).observe(this.el),await t.compileAsync(this.scene,this.cam),this.captureRooms(),this.clock=performance.now(),t.setAnimationLoop(e=>this.frame(e)),this.hooks.progress?.(1,`Ready`)}build(){let e=this.kit,t=e.parts.length;this.t=new Float32Array(t),this.goal=new Float32Array(t),this.partData=new Float32Array(t*16),e.parts.forEach((e,t)=>{this.t[t]=this.goal[t]=e?.open0||0}),this.partTex=new no(this.partData,t*4,1,It,Dt),this.mats.u.uParts.value=this.partTex;for(let e=0;e<t;e++)this.setPart(e);this.boxes={};for(let e of m.rooms){if(e.exterior)continue;let t=e.polygon.map(e=>e[0]*Q),n=e.polygon.map(e=>e[1]*Q),r=dh[e.id];this.boxes[e.id]={min:new q(Math.min(...t),0,Math.min(...n)),max:new q(Math.max(...t),gh*Q,Math.max(...n)),probe:new q((r.probe?.[0]??(Math.min(...t)+Math.max(...t))/2/.0254)*Q,1.35,(r.probe?.[1]??(Math.min(...n)+Math.max(...n))/2/.0254)*Q)}}this.meshes=[];let n=Hm(this.mats.u),r=0;for(let t of e.buckets.values()){let e=new la,i=t.pos.length/3,a=t.part.some(e=>e),o=(t,n,r)=>e.setAttribute(t,new Y(n,r));o(`position`,t.pos,3),o(`normal`,t.nor,3),o(`uv`,t.uv,2),t.kind===`lm`?o(`uv1`,t.uv1,2):e.setAttribute(`aLight`,new Yi(new Float32Array(i*3),3)),a&&o(`aPart`,t.part,1),e.setIndex(t.idx),e.computeBoundingSphere(),a&&(e.boundingSphere.radius+=1);let s=this.boxes[t.room]?t.room:`living`,c=this.mats.get(t.mat,s,t.kind===`lm`,a,this.boxes[s]),l=new $a(e,c);l.matrixAutoUpdate=!1;let u=c.transparent;l.castShadow=!u&&t.layer!==`caps`,l.receiveShadow=!c.userData.lamp,c.shadowSide=2,a&&(l.customDepthMaterial=n),l.userData={layer:t.layer,room:t.room,mat:t.mat,at:r,cnt:i,kind:t.kind},u&&(l.renderOrder=t.mat===`sheer`?3:2),r+=i,this.scene.add(l),this.meshes.push(l)}let i=new $a(new Oo(440*Q,.3,574*Q),new Va({colorWrite:!1,depthWrite:!1,side:2}));i.position.set(220*Q,(gh+.1)*Q+.15,287*Q),i.castShadow=!0,this.scene.add(i),this.roof=i,this.hit=e.proxies.map(e=>{let t=new $a(new Oo(...e.size.map(e=>Math.max(e,.03))));return t.userData={part:e.part,base:e.m},t.matrixAutoUpdate=!1,t}),this.ray=new _l,this.ray.far=mh,this.wallHit=this.meshes.filter(e=>e.userData.kind===`lm`&&!e.material.transparent),this.works=m.furniture.filter(e=>D(e.id)).map(e=>{let[t,n,r,i]=e.bbox,a=new $a(new Oo(Math.max(r-t,1.2)*Q,e.h*Q,Math.max(i-n,1.2)*Q));return a.position.set(e.x*Q,(e.elevation+e.h/2)*Q,e.y*Q),a.updateMatrixWorld(),a.userData=e,a}),this.solids=m.furniture.filter(e=>/^(sofa|bed|appliance)$/.test(e.type)&&e.layer===`loose`).map(e=>({id:e.id,layer:e.layer,box:new ji(new q(e.bbox[0]*Q,e.elevation*Q,e.bbox[1]*Q),new q(e.bbox[2]*Q,(e.elevation+e.h)*Q,e.bbox[3]*Q))})),this.marks=new si,this.scene.add(this.marks),this.markMat=new lo({color:16738859,toneMapped:!1,depthTest:!1,transparent:!0}),this.mirrorSetup()}pickWork(e){this.ray.setFromCamera(e||new K,this.cam),this.ray.far=9;let t=this.ray.intersectObjects(this.works.filter(e=>this.layerOn(e.userData.layer)),!1)[0],n=t&&this.ray.intersectObjects(this.wallHit.filter(e=>e.visible),!1)[0];return this.ray.far=mh,!t||n&&n.distance<t.distance-.06?null:D(t.object.userData.id)}mark(e){for(let e of this.marks.children)e.geometry.dispose();if(this.marks.clear(),this.marked=e,e){for(let t of this.works)if(e.items.includes(t.userData.id)){let e=new So(new Po(t.geometry),this.markMat);e.position.copy(t.position),e.scale.setScalar(1.004),e.renderOrder=30,this.marks.add(e)}}}face(e){e.room!==this.room&&(this.goto(e.room),this.step(0));let t=new ji;for(let n of this.works)e.items.includes(n.userData.id)&&t.expandByObject(n);if(t.isEmpty())return;let n=t.getCenter(new q),r=this.player,i=Math.hypot(n.x-r.x,n.z-r.z),a=n.y-this.cam.position.y,o=Math.atan2(-(n.x-r.x),-(n.z-r.z));o+=Math.round((r.ty-o)/(2*Math.PI))*2*Math.PI,r.ty=o,r.tp=Math.max(-.7,Math.min(.5,Math.atan2(a,Math.max(i,.5))*.8))}setPart(e){let t=this.kit.parts[e],n=t?Vf(t,this.t[e]*this.t[e]*(3-2*this.t[e])):new Nr;return n.toArray(this.partData,e*16),this.partTex.needsUpdate=!0,n}layerOn(e){let t=this.state;return e===`structure`||e===`bare`&&!t.interior||e===`builtin`&&t.interior||e===`loose`&&t.furniture||e===`caps`&&this.overview}async applyVariant(){let e=this.state,t=qm(e.night,e.interior,e.furniture),n=this.tok=Symbol();this.lights??=new Map;let r=this.lights.get(t);if(!r)try{if(r=await Ym(`${ph}assets/light/${t}`,this.kit),this.lights.set(t,r),this.lights.size>3){let e=this.lights.keys().next().value;this.lights.get(e).map.dispose(),this.lights.delete(e)}}catch(e){console.error(e),this.hooks.error?.(`Lighting data could not be loaded. Check the connection and reload.`)}if(n!==this.tok)return;if(!r){for(let e of this.meshes)e.visible=this.layerOn(e.userData.layer);return}let i=new Set;for(let e of this.meshes){let t=e.userData;if(e.visible=this.layerOn(t.layer),t.kind===`lm`){let t=e.material;t.lightMap||(t.needsUpdate=!0),t.lightMap=r.map,i.add(t)}else if(e.visible){let n=e.geometry.attributes.aLight;n.array.set(r.verts.subarray(t.at*3,(t.at+t.cnt)*3)),n.needsUpdate=!0}}this.sky.material.uniforms.night.value=+!!e.night,this.sun.intensity=e.night?0:1.9,this.mats.u.uLamp.value=e.night?1:.12,this.renderer.shadowMap.needsUpdate=!0,this.clock&&this.captureRooms(),this.fade=0}captureRooms(){let e=this.renderer,t=this.pm??=new Hl(e),n=this.cubeRT??=new Nl(this.quality>1?256:128,{type:Ot,generateMipmaps:!0,minFilter:bt}),r=this.cubeCam??=new nl(.05,60,n),i=e.toneMapping;e.toneMapping=0,this.mats.u.uReflOn.value=0,this.notes.group.visible=!1;let a=this.env||{};this.env={};for(let e of this.mirrors)e.mesh.visible=!1;for(let[i,a]of Object.entries(this.boxes))r.position.copy(a.probe),r.update(e,this.scene),this.env[i]=t.fromCubemap(n.texture);for(let e of this.mats.map.values()){let t=this.env[e.userData.room]?.texture;e.envMap||(e.needsUpdate=!0),e.envMap=t,e.envMapIntensity=e.metalness>.5?1.15:.9}for(let e of Object.values(a))e.dispose();e.toneMapping=i,this.notes.group.visible=!0}mirrorSetup(){this.floorRT=new Ar(4,4,{type:Ot,generateMipmaps:!0,minFilter:bt,samples:0}),this.mats.u.uRefl.value=this.floorRT.texture,this.mirRT=new Ar(4,4,{type:Ot,samples:4}),this.vcam=new Xc,this.vcam.matrixAutoUpdate=!1,this.mirrors=[];for(let e of this.kit.mirrors){let t=new ec(new ds((e.outline||[[e.u0,e.z0],[e.u1,e.z0],[e.u1,e.z1],[e.u0,e.z1]]).map(([e,t])=>new K(e,t)))),n=t.attributes.position;for(let t=0;t<n.count;t++){let r=e.F.p(n.getX(t),n.getY(t),e.d-.03);n.setXYZ(t,r.x,r.y,r.z)}t.computeBoundingSphere(),t.computeVertexNormals();let r=e.F.p(0,0,e.d),i=e.F.p(0,0,e.d-1).sub(r).normalize(),a=new $a(t,new pc({uniforms:{t:{value:this.mirRT.texture},vp:{value:new Nr}},side:2,vertexShader:`varying vec4 c; uniform mat4 vp; void main(){ c=vp*vec4(position,1.); gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec4 c; uniform sampler2D t; void main(){ vec2 q=c.xy/c.w*.5+.5; gl_FragColor=vec4(texture2D(t,q).rgb*vec3(.93,.95,.95),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));a.visible=!1,this.scene.add(a),this.mirrors.push({mesh:a,o:r,n:i,layer:e.layer,room:e.room})}}reflectCam(e,t){let n=this.vcam,r=this.cam,i=new Nr().set(1-2*t.x*t.x,-2*t.x*t.y,-2*t.x*t.z,0,-2*t.x*t.y,1-2*t.y*t.y,-2*t.y*t.z,0,-2*t.x*t.z,-2*t.y*t.z,1-2*t.z*t.z,0,0,0,0,1),a=e.dot(t);i.setPosition(2*a*t.x,2*a*t.y,2*a*t.z);let o=r.position.clone().applyMatrix4(i),s=new q(0,0,-1).transformDirection(r.matrixWorld),c=new q(0,1,0).transformDirection(r.matrixWorld),l=e=>e.addScaledVector(t,-2*e.dot(t));l(s),l(c),n.position.copy(o),n.up.copy(c),n.matrix.lookAt(o,o.clone().add(s),c),n.matrix.setPosition(o),n.matrixWorld.copy(n.matrix),n.matrixWorldInverse.copy(n.matrixWorld).invert(),n.matrixWorldAutoUpdate=!1,n.projectionMatrix.copy(r.projectionMatrix);let u=new _a().setFromNormalAndCoplanarPoint(t,e).applyMatrix4(n.matrixWorldInverse),d=new Or(u.normal.x,u.normal.y,u.normal.z,u.constant),f=n.projectionMatrix.elements,p=new Or((Math.sign(d.x)+f[8])/f[0],(Math.sign(d.y)+f[9])/f[5],-1,(1+f[10])/f[14]);return d.multiplyScalar(2/d.dot(p)),f[2]=d.x,f[6]=d.y,f[10]=d.z+1-5e-4,f[14]=d.w,n.projectionMatrixInverse.copy(n.projectionMatrix).invert(),n}renderReflections(){let e=this.renderer,t=e.toneMapping,n=this.mats.u;e.toneMapping=0,n.uReflOn.value=0;let r=this.notes.group.visible;this.notes.group.visible=this.marks.visible=!1;let i=null,a=6;for(let e of this.mirrors){if(e.mesh.visible=!1,!this.layerOn(e.layer))continue;let t=this.cam.position.clone().sub(e.o),n=t.length();e.mesh.geometry.boundingSphere,t.dot(e.n)>.02&&n<a&&this.frustum.intersectsSphere(e.mesh.geometry.boundingSphere)&&(e.room===this.room||n<3.2)&&(a=n,i=e)}if(this.quality>1&&!this.overview){let t=this.floorMeshes??=this.meshes.filter(e=>e.material.defines.PLANAR!==void 0&&e.userData.kind===`lm`);t.forEach(e=>{e.userData.v=e.visible,e.visible=!1});let r=this.reflectCam(new q(0,0,0),new q(0,1,0));e.setRenderTarget(this.floorRT),e.clear(),e.render(this.scene,r),t.forEach(e=>{e.visible=e.userData.v}),n.uReflOn.value=1}if(i){let t=this.reflectCam(i.o,i.n);i.mesh.material.uniforms.vp.value.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse);let r=n.uReflOn.value;n.uReflOn.value=0,e.setRenderTarget(this.mirRT),e.clear(),e.render(this.scene,t),n.uReflOn.value=r,i.mesh.visible=!0}e.setRenderTarget(null),e.toneMapping=t,this.notes.group.visible=r,this.marks.visible=!0}resize(){let e=this.el.clientWidth||1,t=this.el.clientHeight||1,n=Math.min(devicePixelRatio||1,this.quality>1?2:this.quality>0?1.6:1);this.renderer.setPixelRatio(n),this.renderer.setSize(e,t),this.cam.aspect=e/t,this.fov0=e<t?78:64,this.applyZoom();let r=Math.round(e*n),i=Math.round(t*n);this.mats.u.uRes.value.set(r,i),this.floorRT.setSize(r>>1,i>>1),this.mirRT.setSize(Math.min(1400,r),Math.round(Math.min(1400,r)*i/r))}applyZoom(){this.cam.fov=2*Math.atan(Math.tan(this.fov0*Math.PI/360)/this.zoom)*180/Math.PI,this.cam.updateProjectionMatrix()}setZoom(e,t){if(e=Math.max(1,Math.min(hh,e)),e<1.04&&(e=1),e===this.zoom)return;let n=Math.tan(this.fov0*Math.PI/360),r=(e,t,r)=>Math.atan(e*n*t/r);t&&this.player.look(r(t.x,this.cam.aspect,this.zoom)-r(t.x,this.cam.aspect,e),-(r(t.y,1,this.zoom)-r(t.y,1,e))),this.zoom=e,this.applyZoom(),this.hooks.zoom?.(e)}input(){let e=this.renderer.domElement,t=this.player,n=.0024,r=new Map;e.style.touchAction=`none`;let i=null,a=null,o=null,s=()=>document.pointerLockElement===e,c=(t,n)=>{let r=e.getBoundingClientRect();return new K((t-r.left)/r.width*2-1,1-(n-r.top)/r.height*2)},l=e=>Math.hypot(e.x-e.x0,e.y-e.y0),u=e=>!e||performance.now()-e.t<260&&l(e)<14,d=(e,t,n)=>l(e)<t&&e.max<t*1.6&&performance.now()-e.t<n,f=e=>({id:e.pointerId,x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,max:0,t:performance.now(),touch:e.pointerType===`touch`}),p=()=>{a=null,t.joy=[0,0],t.joyRun=!1,this.hooks.joy?.(null)},m=()=>{let[e,t]=[...r.values()];a&&p(),i=null,o={a:e.id,b:t.id,d:Math.max(20,Math.hypot(e.x-t.x,e.y-t.y)),z:this.zoom,mx:(e.x+t.x)/2,my:(e.y+t.y)/2}};addEventListener(`keydown`,e=>{this.active&&!e.target.matches?.(`input,select,textarea`)&&(/^(Key[WASD]|Arrow|Shift)/.test(e.code)&&(t.keys.add(e.code),e.preventDefault()),e.code!==`KeyX`||e.repeat||e.metaKey||e.ctrlKey||this.setDuck(!t.duck),e.code!==`KeyE`&&e.code!==`Space`||e.repeat||(this.use(),e.preventDefault()))}),addEventListener(`keyup`,e=>t.keys.delete(e.code)),addEventListener(`blur`,()=>t.keys.clear()),e.addEventListener(`pointerdown`,t=>{if(!this.active)return;let n=f(t),s=t.clientX<innerWidth*.42&&t.clientY>innerHeight*.45;try{e.setPointerCapture(t.pointerId)}catch{}if(n.touch){if(r.set(n.id,n),o)return;if(r.size===2&&(a?u(a)&&!i:i&&(!s||u(i))))return m()}n.touch&&!a&&s?(a=n,this.hooks.joy?.([n.x,n.y],[0,0])):i||=n}),e.addEventListener(`pointermove`,e=>{if(!this.active)return;if(s()){Math.abs(e.movementX)<300&&t.look(e.movementX*n/this.zoom,e.movementY*n/this.zoom);return}let u=r.get(e.pointerId)||(i?.id===e.pointerId?i:null);if(!u)return;let d=e.clientX-u.x,f=e.clientY-u.y;u.x=e.clientX,u.y=e.clientY,u.max=Math.max(u.max,l(u));let p=(u.touch?.0055:.0042)/this.zoom;if(o){let e=r.get(o.a),n=r.get(o.b);if(!e||!n)return;let i=(e.x+n.x)/2,a=(e.y+n.y)/2;t.look(-(i-o.mx)*p,-(a-o.my)*p),o.mx=i,o.my=a,this.setZoom(o.z*Math.hypot(e.x-n.x,e.y-n.y)/o.d,c(i,a))}else if(u===a){let e=u.x-u.x0,n=u.y-u.y0,r=Math.hypot(e,n),i=Math.min(1,r/52);t.joy=r<7?[0,0]:[e/r*i,n/r*i],t.joyRun=r>95,this.hooks.joy?.([u.x0,u.y0],t.joy)}else u===i&&t.look(-d*p,-f*p)});let h=e=>{let t=e.type===`pointerup`;if(r.delete(e.pointerId),o){if(e.pointerId===o.a||e.pointerId===o.b){o=null;let e=[...r.values()][0];e&&(i=e,e.max=999)}}else if(a?.id===e.pointerId){let e=a;p(),t&&d(e,12,350)&&this.use(c(e.x0,e.y0),26)}else if(i?.id===e.pointerId){let e=i;i=null,t&&d(e,e.touch?16:8,e.touch?600:2e3)&&(s()?this.use():this.use(c(e.x0,e.y0),e.touch?26:10))}};e.addEventListener(`pointerup`,h),e.addEventListener(`pointercancel`,h),e.addEventListener(`wheel`,e=>{if(!this.active)return;e.preventDefault();let t=e.deltaY*(e.deltaMode?16:1);this.setZoom(this.zoom*Math.exp(-Math.max(-120,Math.min(120,t))*(e.ctrlKey?.01:.0022)),s()?null:c(e.clientX,e.clientY))},{passive:!1})}cast(e){this.ray.setFromCamera(e,this.cam);let t=this.ray.intersectObjects(this.hitOn,!1)[0];if(!t)return null;let n=t.object.userData.part,r=this.kit.parts[n].item,i=this.ray.ray,a=this.tmpV??=new q;for(let e of this.solids)if(e.id!==r&&this.layerOn(e.layer)&&i.intersectBox(e.box,a)&&a.distanceTo(i.origin)<t.distance-.06)return null;let o=this.ray.intersectObjects(this.wallHit.filter(e=>e.visible),!1)[0];return o&&o.distance<t.distance-.06?null:{part:n,d:t.distance}}pick(e,t=14){let n=e||new K,r=new K,i=this.el.clientWidth||1,a=this.el.clientHeight||1;for(let e of this.hit)e.matrixWorld.fromArray(this.partData,e.userData.part*16).multiply(e.userData.base);if(this.hitOn=this.hit.filter(e=>this.layerOn(this.kit.parts[e.userData.part].layer)),!this.hitOn.length)return null;let o=this.cast(n);if(o)return o.part;for(let e of[.5,1]){let o=null;for(let s=0;s<8;s++){let c=s*Math.PI/4,l=this.cast(r.set(n.x+Math.cos(c)*t*e*2/i,n.y+Math.sin(c)*t*e*2/a));l&&(!o||l.d<o.d)&&(o=l)}if(o)return o.part}return this.hitOn=this.hitOn.filter(e=>{let t=e.userData.part,n=this.kit.parts[t];return this.goal[t]<.5||n.door||/balcony|room|window/.test(n.label||``)?!1:(e.matrixWorld.copy(e.userData.base),!0)}),this.hitOn.length?this.cast(n)?.part??null:null}use(e,t){if(this.state.materials&&document.pointerLockElement!==this.renderer.domElement){let t=this.pickWork(e);if(t&&t!==this.marked)return this.hooks.work?.(t,!0),0}let n=this.pick(e,t);return n&&this.toggle(n),n}setDuck(e){this.player.duck=!!e,this.hooks.duck?.(this.player.duck)}toggle(e){this.goal[e]=this.goal[e]>.5?0:1}goto(e){let t=dh[e];if(!t)return;let n=this.state.furniture||this.state.interior||!t.bare?t.at:t.bare;this.setZoom(1),this.player.place(...n),[this.player.x,this.player.z]=this.player.resolve(this.player.x,this.player.z),this.player.apply(),this.fade=0}setOverview(e){this.overview=e,this.roof.visible=!e;for(let t of this.meshes)t.visible=this.layerOn(t.userData.layer)&&!(e&&t.userData.mat===`ceiling`)&&!(e&&/lamp|led/.test(t.userData.mat));this.renderer.shadowMap.needsUpdate=!0}async set(e){let t=this.state,n=[`night`,`interior`,`furniture`].some(n=>t[n]!==e[n]);Object.assign(this.state,e),this.notes?.update(this.state),this.aimed=void 0,this.state.dimensions||this.hooks.size?.(null),e.room&&this.goto(e.room),n&&this.clock&&(await this.applyVariant(),[this.player.x,this.player.z]=this.player.resolve(this.player.x,this.player.z))}step(e){let t=!1;for(let n=1;n<this.t.length;n++)if(this.t[n]!==this.goal[n]){let r=e/.62;this.t[n]=this.goal[n]>this.t[n]?Math.min(this.goal[n],this.t[n]+r):Math.max(this.goal[n],this.t[n]-r),this.setPart(n),t=!0}t&&!this.state.night&&(this.renderer.shadowMap.needsUpdate=!0),this.active&&this.player.update(e),this.cam.updateMatrixWorld(),(this.frustum??=new oo).setFromProjectionMatrix(new Nr().multiplyMatrices(this.cam.projectionMatrix,this.cam.matrixWorldInverse));let[n,r,i]=this.player.plan,a=m.rooms.find(e=>!e.exterior&&m.helpers.pointInPoly(n,r,e.polygon));a&&a.id!==this.room&&(this.room=a.id,this.notes.setRoom(a.id),this.hooks.room?.(a.id)),this.hooks.pos?.(n,r,i)}frame(e){let t=Math.min(.05,(e-this.clock)/1e3||.016),n=e-this.clock;if(this.clock=e,!this.hidden){if(this.step(t),this.state.dimensions&&this.active&&(this.dtick=(this.dtick||0)+1)%5==0&&this.measure(),this.draw(),this.active&&(this.ptick=(this.ptick||0)+1,this.ptick%6==0)){let e=this.pick();if(e!==this.last||this.lastOpen!==this.goal[e]){this.last=e,this.lastOpen=this.goal[e];let t=e&&this.kit.parts[e];this.hooks.prompt?.(t?`${this.goal[e]>.5?`Close`:`Open`} ${t.label}`:null)}if(this.state.materials&&document.pointerLockElement===this.renderer.domElement){let e=this.pickWork();e&&e!==this.marked&&this.hooks.work?.(e,!1)}}this.active&&!document.hidden&&n<400&&(this.ema=(this.ema??16)*.96+n*.04,this.slow=this.ema>27?(this.slow||0)+1:0,this.slow>90&&this.quality>0&&(this.quality--,this.slow=0,this.ema=16,this.resize()))}}measure(){let e=this.wallHit.filter(e=>e.visible),t=t=>{let n=this.cam.position,r=t.distanceTo(n);this.ray.set(n,t.clone().sub(n).normalize()),this.ray.far=9;let i=this.ray.intersectObjects(e,!1)[0];return this.ray.far=mh,!i||i.distance>r-.08},[n,r]=this.player.plan,i=this.notes.near({cam:this.cam,x:n,y:r,room:this.room,w:this.el.clientWidth,h:this.el.clientHeight,on:e=>this.layerOn(e),clear:t,max:this.touch?3:5}),a=i?i.id+this.state.unit:null;a!==this.aimed&&(this.aimed=a,this.hooks.size?.(i))}draw(){let e=this.renderer;e.info.reset(),this.frustum&&this.renderReflections(),e.render(this.scene,this.cam)}},vh=e=>`#${e.toString(16).padStart(6,`0`)}`,yh={open:`Not chosen`,client:`By owner`,check:`Please confirm`},bh=(e,t,n)=>{let r=document.createElement(e);return t&&(r.className=t),n&&(r.textContent=n),r},xh=e=>e===`dining`||e===`passage`||e===`balcony3`?`living`:e===`balcony15`?`gbd`:e;function Sh(e,t,n){let r=`living`,i=`room`,a=null,o=!1,s=new Map,c=Object.fromEntries(t);c.living=`Living and dining`;function l(e,t){let r=Tm[t];if(!r){e.classList.add(`none`);return}if(s.has(t)){e.style.background=s.get(t);return}let i=vh(r.tint??r.color);if(r.tex){let a=Bm(r.tex,n.base,4).image;if(Lm[r.tex].url&&a.width<9){e.style.background=vh(r.albedo),setTimeout(()=>l(e,t),400);return}let o=bh(`canvas`),s=o.getContext(`2d`),c=Math.min(a.width,a.height)*Math.min(1,.22/(Lm[r.tex].size||.4));o.width=o.height=128,s.drawImage(a,0,0,c,c,0,0,128,128),r.tint&&(s.globalCompositeOperation=`multiply`,s.fillStyle=i,s.fillRect(0,0,128,128)),i=`url(${o.toDataURL(`image/jpeg`,.9)}) center/cover`}else r.metal?i=`linear-gradient(135deg,#fff8,#fff0 35%,#0003 60%,#fff6), ${i}`:r.glass?i=`linear-gradient(135deg,#fffc,#fff3 40%,#fff9), ${i}`:r.rough<.3&&(i=`linear-gradient(125deg,#fff0 30%,#fff9 46%,#fff0 60%), ${i}`);s.set(t,i),e.style.background=i}let u=(e,t=`sw`)=>{let n=bh(`i`,t);return l(n,e.pal),n},d=e=>e.status&&bh(`em`,e.status,yh[e.status]);function f(e,t){let n=bh(`div`,`fin`),r=bh(`div`),i=bh(`b`,``,O(t)),a=d(t);return r.append(bh(`small`,``,e),i),a&&i.append(` `,a),r.append(bh(`span`,``,t.kind)),t.note&&r.append(bh(`p`,``,t.note)),n.append(u(t),r),n}function p(e){let t=e===a,r=bh(`section`,t?`work on`:`work`),i=bh(`button`,`head`),o=bh(`span`,`mini`);r.dataset.work=e.id,i.setAttribute(`aria-expanded`,t),i.append(bh(`b`,``,e.name));for(let[,t]of e.parts)b[t].pal&&o.append(u(b[t],`dot`));if(i.append(o),i.onclick=()=>{a=t?null:e,m(),n.pick(a,!0)},r.append(i),t)for(let[t,n]of e.parts)r.append(f(t,b[n]));return r}function m(){if(!o)return;let t=bh(`header`),s=bh(`div`,`tabs`),l=bh(`div`,`list`);for(let[e,t]of[[`room`,c[r]||r],[`all`,`All finishes`]]){let n=bh(`button`,``,t);n.setAttribute(`aria-pressed`,i===e),n.onclick=()=>{i=e,m()},s.append(n)}let u=bh(`button`,`x`,`×`);if(u.setAttribute(`aria-label`,`Close materials`),u.onclick=n.close,t.append(s,u),i===`room`){let e=T.filter(e=>e.room===r);l.append(...e.map(p)),e.length||l.append(bh(`p`,`none`,`No interior work in this room.`))}else for(let[e,t]of Object.entries(b)){let o=T.filter(t=>t.parts.some(t=>t[1]===e));if(!o.length)continue;let s=f(o.length>1?`Used in ${o.length} places`:`Used in 1 place`,t),u=bh(`div`,`used`);for(let e of o){let t=bh(`button`,``,`${(c[e.room]||e.room).replace(` and dining`,``)}: ${e.name[1]===e.name[1].toUpperCase()?e.name:e.name[0].toLowerCase()+e.name.slice(1)}`);t.onclick=()=>{i=`room`,r=e.room,a=e,m(),n.pick(e,!0)},u.append(t)}s.lastChild.append(u),l.append(s)}let d=i===m.tab&&r===m.room?e.querySelector(`.list`)?.scrollTop:0;if(m.tab=i,m.room=r,e.replaceChildren(t,l),l.scrollTop=d||0,i===`room`&&a){let e=l.querySelector(`.on`);if(e){let t=e.offsetTop-l.offsetTop;(t<l.scrollTop||t+e.offsetHeight>l.scrollTop+l.clientHeight)&&(l.scrollTop=t-6)}}}return{open(t){t!==o&&(o=t,e.hidden=!t,t?(i=`room`,m()):a=null)},setRoom(e){let t=xh(e);t!==r&&(r=t,a&&a.room!==t&&(a=null,n.pick(null)),i===`room`&&m())},show(e){a=e,r=e.room,i=`room`,m(),n.pick(e,!1)}}}var $=e=>document.getElementById(e),Ch=`aph-home-v4`,wh=document.body,Th={view:`3d`,interior:!0,furniture:!0,dimensions:!1,labels:!1,night:!1,materials:!1,unit:`ftin`,room:null},Eh={};try{Eh=JSON.parse(localStorage.getItem(Ch))||{}}catch{}var Dh={...Th,...Eh,view:`3d`,materials:!1,room:null};h.includes(Dh.unit)||(Dh.unit=`ftin`);var Oh=!1,kh=!1,Ah=null;wh.classList.add(`start`);var jh=dt($(`mini`),m),Mh=$(`rooms`);for(let[e,t]of fh)Mh.add(new Option(t,e));var Nh=(e,t=5e3)=>{let n=$(`toast`);n.textContent=e,n.hidden=!1,clearTimeout(Nh.t),Nh.t=setTimeout(()=>{n.hidden=!0},t)},Ph=new _h($(`view3d`),Dh,{progress(e,t){document.querySelector(`.track i`).style.width=`${Math.max(4,e*100)}%`,document.querySelector(`#load p`).textContent=`${t}…`},work:(e,t)=>Fh.show(e,t),room(e){jh.setRoom(e),Fh.setRoom(e),(Ah!==`dining`||e!==`living`)&&(Ah=null,[...Mh.options].some(t=>t.value===e)&&(Mh.value=e))},pos:(e,t,n)=>jh.setPlayer(e,t,n),prompt(e){$(`prompt`).hidden=!e,e&&(document.querySelector(`#prompt span`).textContent=e)},duck(e){let t=$(`duck`);t.setAttribute(`aria-pressed`,e),t.firstElementChild.textContent=e?`Stand up`:`Duck`},zoom(e){let t=$(`zoom`);t.hidden=e<=1,t.firstElementChild.textContent=`${e.toFixed(1)}×`},size(e){let t=$(`size`);if(t.hidden=!e,!e)return;let n=uh(e,Dh.unit),r=(e,n)=>{if(!n)return;let r=document.createElement(e);r.textContent=n,t.append(r)};if(t.replaceChildren(),r(`b`,n.name),r(`strong`,n.size),r(`span`,n.place),n.inside?.length){r(`small`,`Inside`);for(let e of n.inside)r(`span`,e)}r(`em`,n.source)},joy(e,t){let n=$(`joy`);n.hidden=!e,e&&(wh.classList.add(`walked`),n.style.left=`${e[0]}px`,n.style.top=`${e[1]}px`,n.firstElementChild.style.transform=`translate(${t[0]*38}px,${t[1]*38}px)`)},error:e=>Nh(e,12e3)});window.__home=Ph;var Fh=Sh($(`mat`),fh,{base:`./`,close:()=>{Dh.materials=!1,Ih()},pick(e,t){Ph.mark?.(e),e&&t&&Dh.view===`3d`&&(e.items.length&&!Dh.interior&&(Dh.interior=!0,Ih()),Ph.face?.(e))}});$(`view2d`).addEventListener(`plan-item`,e=>{let t=D(e.detail.id);t&&(Dh.materials||(Dh.materials=!0,Ih()),Fh.show(t,!0))});function Ih(){let e=Dh.view===`2d`;wh.classList.toggle(`plan`,e),wh.classList.toggle(`dims`,Dh.dimensions),$(`view2d`).hidden=!e,$(`view3d`).style.visibility=e?`hidden`:``,Ph.hidden=e,Ph.active=Oh&&!e,$(`btn3d`).setAttribute(`aria-pressed`,!e),$(`btn2d`).setAttribute(`aria-pressed`,e),$(`btnUnits`).firstElementChild.textContent=g[Dh.unit];for(let e of document.querySelectorAll(`[data-key]`))e.setAttribute(`aria-pressed`,!!Dh[e.dataset.key]);e&&(kh||(kh=!0,it($(`view2d`),m,Dh)),at(Dh)),wh.classList.toggle(`mats`,Dh.materials),Fh.open(Dh.materials),Dh.materials||Ph.mark?.(null),Ph.set(Dh),Dh.room=null;try{localStorage.setItem(Ch,JSON.stringify(Dh))}catch{}}var Lh=()=>Ph.renderer?.domElement,Rh=()=>document.pointerLockElement&&document.exitPointerLock(),zh=()=>{matchMedia(`(pointer:fine)`).matches&&Lh()?.requestPointerLock&&Promise.resolve(Lh().requestPointerLock()).catch(()=>{})};function Bh(e){Dh[e]=!Dh[e],Ih()}function Vh(e){Dh.view=e,e===`2d`&&Rh(),Ih()}function Hh(){Oh=!0,wh.classList.remove(`start`),Ih(),Lh()?.focus?.()}$(`enter`).onclick=()=>{Hh(),zh()},$(`enterEmpty`).onclick=()=>{Dh.interior=Dh.furniture=!1,Hh(),zh()},$(`btn3d`).onclick=()=>Vh(`3d`),$(`btn2d`).onclick=()=>Vh(`2d`),$(`mini`).onclick=()=>Vh(`2d`),Mh.onchange=()=>{Ah=Mh.value,Fh.setRoom(Mh.value),Dh.room=Mh.value===`dining`&&Dh.view===`2d`?`living`:Mh.value,Mh.blur(),Ih()};for(let e of document.querySelectorAll(`[data-key]`))e.onclick=()=>{Bh(e.dataset.key),e.blur()};var Uh=()=>{$(`toggles`).classList.remove(`open`),$(`btnMenu`).setAttribute(`aria-expanded`,!1)};for(let e of[`btnMat`,`rooms`,`btn2d`,`btn3d`])$(e).addEventListener(`click`,Uh);$(`btnUnits`).onclick=Wh;function Wh(){Dh.unit=h[(h.indexOf(Dh.unit)+1)%h.length],Ih()}$(`btnHelp`).onclick=Gh;function Gh(){Rh(),Oh=!1,wh.classList.add(`start`),$(`enter`).textContent=`Continue`,$(`enterEmpty`).hidden=!0,Ih()}$(`duck`).onclick=()=>{Ph.setDuck(!Ph.player.duck),$(`duck`).blur()},$(`zoom`).onclick=()=>{Ph.setZoom(1),$(`zoom`).blur()};for(let e of[`gesturestart`,`gesturechange`])document.addEventListener(e,e=>e.preventDefault());$(`btnMenu`).onclick=()=>{let e=$(`toggles`).classList.toggle(`open`);$(`btnMenu`).setAttribute(`aria-expanded`,e)},$(`view3d`).addEventListener(`pointerdown`,e=>{$(`toggles`).classList.remove(`open`),$(`btnMenu`).setAttribute(`aria-expanded`,!1),Oh&&e.pointerType===`mouse`&&!document.pointerLockElement&&(Ph.dragStart=[e.clientX,e.clientY])}),$(`view3d`).addEventListener(`dblclick`,()=>Oh&&!document.pointerLockElement&&zh()),addEventListener(`keydown`,e=>{if(!Oh||e.metaKey||e.ctrlKey||e.altKey||e.repeat||e.target.matches(`select,input`))return;let t=e.key.toLowerCase(),n={i:`interior`,f:`furniture`,t:`dimensions`,l:`labels`,n:`night`,c:`materials`}[t];n?Bh(n):t===`u`?Wh():t===`m`?Vh(Dh.view===`2d`?`3d`:`2d`):t===`h`?Gh():t===`escape`&&Dh.view===`2d`&&Vh(`3d`)}),Ph.init().then(()=>{$(`load`).hidden=!0,$(`go`).hidden=!1,$(`enter`).focus({preventScroll:!0}),Ih()}).catch(e=>{console.error(e),document.querySelector(`#load p`).textContent=`The 3D view could not start in this browser. The floor plan still works.`,$(`go`).hidden=!1,$(`enter`).hidden=!0,$(`enterEmpty`).textContent=`Open the floor plan`,$(`enterEmpty`).onclick=()=>{Oh=!0,wh.classList.remove(`start`),Dh.view=`2d`,Ph.set=()=>{},Ih()}});