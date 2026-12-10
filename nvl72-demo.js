/* NVL72 educational example. Topology anchors are separated from illustrative commercial/performance assumptions. */
window.NVL72_DEMO={
 id:'nvl72',label:'NVL72示例演算',
 notice:'示例假设：拓扑数量中的公开架构锚点与推导数量会标注来源；全部价格、性能及运营费仅用于演算，不代表SemiAnalysis付费模型或真实供应商报价。',
 accelerator:{waferDiameter:300,waferPrice:20000,computeDieArea:800,computeDieYield:.58,computeDies:2,ioWaferPrice:0,ioDieArea:0,ioDieYield:1,ioDies:0,testPerDie:120,hbmStacks:8,hbmPrice:900,hbmTest:300,otherMemory:0,interposer:6500,substrate:1800,packaging:5500,packageTest:1000,packageYield:.90,pcb:3000,vrm:2200,connectors:900,clock:250,electronics:1100,ihs:450,tim:80,structure:120,smt:500,moduleTest:350,logistics:100,moduleYield:.96,warranty:.02,designNre:40000000,ipNre:20000000,maskNre:80000000,packageNre:15000000,boardNre:10000000,testNre:10000000,softwareNre:25000000,lifetimeUnits:100000,support:0,margin:.12},
 system:{accelerators:72,accelPerServer:4,serversPerRack:18,rackAuxPowerKw:19.2,acceleratorPower:1200,hostPower:1,idlePowerRatio:.12,pue:1.2,electricityPrice:.09,utilization:.65,availability:.97,years:4,residualRate:.06,facilityPerRackMonth:8000,networkAnnual:100000,operationsAnnual:180000,softwareAnnual:120000,maintenanceRate:.05,deploymentCost:150000},
 bom:{
 '加速器模组（GPU/HBM/先进封装）':{basis:'accelerator',qty:1,price:44800,source:'NVL72示例假设',supplier:'假设值',confidence:'低'},
 'NVSwitch Board & ASIC':{basis:'rack',qty:1,price:0,source:'演示时拆分为Switch Board与ASIC两行',supplier:'合并行停用',confidence:'中',enabled:false},
 'Power Shelf / PSU':{basis:'rack',qty:1,price:0,source:'演示时拆分为Power Shelf与PSU两行',supplier:'合并行停用',confidence:'中',enabled:false},
 'CPU与系统内存':{basis:'server',qty:2,price:7800,source:'按每Compute Tray两颗Grace推导；单价为假设',supplier:'假设值',confidence:'低'},
 'ConnectX / 后端NIC':{basis:'server',qty:2,price:1800,source:'拓扑推导；单价为假设',supplier:'假设值',confidence:'低'},
 'NVSwitch Board':{basis:'rack',qty:9,price:6500,source:'公开架构：9个Switch Tray；单价为假设',supplier:'假设值',confidence:'低'},
 'NVSwitch ASIC':{basis:'rack',qty:18,price:9000,source:'公开架构：每Tray 2颗ASIC；单价为假设',supplier:'假设值',confidence:'低'},
 'NVLink背板连接器':{basis:'accelerator',qty:1,price:450,source:'拓扑推导；单价为假设',supplier:'假设值',confidence:'低'},
 'SkewClear EXD Gen2线缆':{basis:'rack',qty:5184,price:7,source:'报告NVLink连接数量锚点；单价为假设',supplier:'假设值',confidence:'低'},
 'UltraPass连接器':{basis:'rack',qty:144,price:180,source:'拓扑推导；单价为假设',supplier:'假设值',confidence:'低'},
 'Flyover至OSFP线缆':{basis:'rack',qty:36,price:95,source:'拓扑推导；单价为假设',supplier:'假设值',confidence:'低'},
 '1.6T ACC线缆与组装':{basis:'rack',qty:0,price:0,source:'NVL72示例不含机架间Scale-up链路',supplier:'不适用',confidence:'中'},
 'ACC芯片':{basis:'rack',qty:5184,price:22,source:'演算假设',supplier:'假设值',confidence:'低'},
 'BlueField / DPU':{basis:'server',qty:0,price:0,source:'本演算采用无BlueField配置',supplier:'不适用',confidence:'低'},
 '自定义NIC':{basis:'server',qty:1,price:2200,source:'演算假设',supplier:'假设值',confidence:'低'},
 '光模块/Transceiver':{basis:'accelerator',qty:1,price:480,source:'Scale-out演算假设',supplier:'假设值',confidence:'低'},
 'DSP':{basis:'accelerator',qty:1,price:90,source:'Scale-out演算假设',supplier:'假设值',confidence:'低'},
 'DAC/ACC线缆组装':{basis:'accelerator',qty:1,price:60,source:'演算假设',supplier:'假设值',confidence:'低'},
 '后端交换机分摊':{basis:'accelerator',qty:1,price:750,source:'演算假设',supplier:'假设值',confidence:'低'},
 'IHS':{basis:'accelerator',qty:1,price:0,source:'计入加速器模组成本避免重复',supplier:'已包含',confidence:'中',enabled:false},
 'Cold Plate':{basis:'accelerator',qty:1.5,price:420,source:'GPU+CPU冷板折算；单价为假设',supplier:'假设值',confidence:'低'},
 'Inner Manifold / CDM':{basis:'server',qty:1,price:650,source:'演算假设',supplier:'假设值',confidence:'低'},
 'Fans':{basis:'server',qty:8,price:35,source:'报告：Compute Tray含8 fans；单价为假设',supplier:'假设值',confidence:'低'},
 'Quick Disconnect / QD':{basis:'accelerator',qty:2,price:38,source:'演算假设',supplier:'假设值',confidence:'低'},
 'Rack Manifold':{basis:'rack',qty:1,price:9000,source:'演算假设',supplier:'假设值',confidence:'低'},
 'L2A/L2L CDU':{basis:'rack',qty:1,price:85000,source:'演算假设：单机架CDU',supplier:'假设值',confidence:'低'},
 'MCIO PCIe x16连接器与线缆':{basis:'server',qty:4,price:65,source:'演算假设',supplier:'假设值',confidence:'低'},
 'SimSAS连接器与线缆':{basis:'server',qty:4,price:35,source:'演算假设',supplier:'假设值',confidence:'低'},
 'Grace-to-Grace C2C连接':{basis:'server',qty:1,price:180,source:'演算假设',supplier:'假设值',confidence:'低'},
 'DensiLink OverPass':{basis:'server',qty:18,price:22,source:'演算假设',supplier:'假设值',confidence:'低'},
 'Mirror Mezz连接器组':{basis:'server',qty:2,price:130,source:'演算假设',supplier:'假设值',confidence:'低'},
 '前面板管理线缆/端口':{basis:'server',qty:1,price:90,source:'演算假设',supplier:'假设值',confidence:'低'},
 'Bianca / Compute Board PCB':{basis:'server',qty:2,price:3200,source:'报告：每Tray两Bianca boards；单价为假设',supplier:'假设值',confidence:'低'},
 'NVSwitch Board PCB':{basis:'rack',qty:9,price:4200,source:'报告：9 NVSwitch trays；单价为假设',supplier:'假设值',confidence:'低'},
 'Peripheral Board PCB':{basis:'server',qty:1,price:650,source:'演算假设',supplier:'假设值',confidence:'低'},
 'ABF基板/CCL/玻纤价值量':{basis:'accelerator',qty:1,price:0,source:'计入加速器模组成本避免重复',supplier:'已包含',confidence:'中',enabled:false},
  'Power Shelf / PSU':{basis:'rack',qty:1,price:0,source:'演示时拆分为Power Shelf与PSU两行',supplier:'合并行停用',confidence:'中',enabled:false},
 'Power Shelf':{basis:'rack',qty:4,price:9000,source:'公开架构：每机架4个Power Shelf；单价为假设',supplier:'假设值',confidence:'低'},
 '5.5kW PSU':{basis:'rack',qty:24,price:950,source:'公开架构：每Shelf 6个PSU；单价为假设',supplier:'假设值',confidence:'低'},
 'Busbar及连接器':{basis:'rack',qty:1,price:18000,source:'演算假设',supplier:'假设值',confidence:'低'},
 'PDB / VRM Content':{basis:'server',qty:1,price:2200,source:'演算假设',supplier:'假设值',confidence:'低'},
 'Chassis':{basis:'server',qty:1,price:2800,source:'演算假设',supplier:'假设值',confidence:'低'},
 'Railkit':{basis:'rack',qty:1,price:1600,source:'演算假设',supplier:'假设值',confidence:'低'},
 'Compute Tray BMC/HMC/DC-SCM':{basis:'rack',qty:1,price:7800,source:'报告BMC总量作组件锚点；单价为假设',supplier:'假设值',confidence:'低'},
 'Switch Tray / PDU BMC':{basis:'rack',qty:1,price:2600,source:'演算假设',supplier:'假设值',confidence:'低'},
 '机架组装、系统测试与集成':{basis:'rack',qty:1,price:65000,source:'演算假设',supplier:'假设值',confidence:'低'}
 },
 token:{outputTPSPerAccelerator:650,scaleEfficiency:.88,utilization:.65,availability:.97,freeTokenShare:.02,wasteTokenShare:.015,annualOperatingCost:580000,years:4,apiInputPricePerM:2,apiCachedInputPricePerM:.2,apiOutputPricePerM:8,inputShare:.45,cachedInputShare:.2,outputShare:.35},
 demand:{enterpriseCustomers:40,enterpriseMonthlyTokens:800000000,enterpriseGrowth:.12,enterpriseRetention:.9,enterpriseInputShare:.45,enterpriseCacheShare:.2,enterpriseOutputShare:.35,enterpriseDiscount:.25,apiCustomers:6000,apiMonthlyTokens:2000000,apiGrowth:.1,apiRetention:.68,apiInputShare:.45,apiCacheShare:.2,apiOutputShare:.35,apiDiscount:.1,inputPricePerM:2,cachedPricePerM:.2,outputPricePerM:8,freeShare:.02,years:3,annualPriceDecline:.1}
};
window.NVL72_DEMO.estimatedAcceleratorPrice=(()=>{const a=window.NVL72_DEMO.accelerator,die=(D,A)=>A>0?Math.max(0,Math.PI*(D/2)**2/A-Math.PI*D/Math.sqrt(2*A)):0,cGood=die(a.waferDiameter,a.computeDieArea)*a.computeDieYield,ioGood=die(a.waferDiameter,a.ioDieArea)*a.ioDieYield,silicon=a.computeDies*(a.waferPrice/cGood+a.testPerDie)+(a.ioDies>0&&ioGood>0?a.ioDies*(a.ioWaferPrice/ioGood+a.testPerDie):0),memory=a.hbmStacks*a.hbmPrice+a.hbmTest+a.otherMemory,pack=(silicon+memory+a.interposer+a.substrate+a.packaging+a.packageTest)/a.packageYield,board=a.pcb+a.vrm+a.connectors+a.clock+a.electronics,thermal=a.ihs+a.tim+a.structure,mfg=a.smt+a.moduleTest+a.logistics,production=(pack+board+thermal+mfg)/a.moduleYield,product=production*(1+a.warranty),nre=(a.designNre+a.ipNre+a.maskNre+a.packageNre+a.boardNre+a.testNre+a.softwareNre)/a.lifetimeUnits;return(product+nre+a.support)/(1-a.margin)})();
window.NVL72_DEMO.systemBomTotal=Object.values(window.NVL72_DEMO.bom).reduce((sum,r)=>{if(r.enabled===false)return sum;const n=r.basis==='accelerator'?72:r.basis==='server'?18:r.basis==='rack'?1:1;return sum+n*r.qty*r.price},0);
window.NVL72_DEMO.token.bomPerAccelerator=window.NVL72_DEMO.systemBomTotal/72;
window.NVL72_DEMO.token.clusterOtherCapex=window.NVL72_DEMO.system.deploymentCost;
window.NVL72_DEMO.token.electricityAnnual=((72*1.2/1000+18*1+window.NVL72_DEMO.system.rackAuxPowerKw)*(.65+.12*(1-.65))*8760*1.2*.09);
window.NVL72_DEMO.token.annualOperatingCost=window.NVL72_DEMO.system.facilityPerRackMonth*12+window.NVL72_DEMO.system.networkAnnual+window.NVL72_DEMO.system.operationsAnnual+window.NVL72_DEMO.system.softwareAnnual+window.NVL72_DEMO.systemBomTotal*window.NVL72_DEMO.system.maintenanceRate;
