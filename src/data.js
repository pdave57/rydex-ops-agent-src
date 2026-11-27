export const SERVICES = [
  { id: 1, name: 'api-gateway',           status: 'ok',   latency: 12,  uptime: 99.9, cpu: 14, mem: 38, req: 1840 },
  { id: 2, name: 'auth-service',          status: 'ok',   latency: 21,  uptime: 99.8, cpu: 9,  mem: 29, req: 920  },
  { id: 3, name: 'order-service',         status: 'ok',   latency: 18,  uptime: 99.7, cpu: 22, mem: 44, req: 640  },
  { id: 4, name: 'dispatch-service',      status: 'warn', latency: 145, uptime: 98.4, cpu: 61, mem: 71, req: 410  },
  { id: 5, name: 'payment-service',       status: 'ok',   latency: 34,  uptime: 99.6, cpu: 18, mem: 52, req: 280  },
  { id: 6, name: 'realtime-service',      status: 'ok',   latency: 7,   uptime: 99.9, cpu: 8,  mem: 25, req: 3200 },
  { id: 7, name: 'rider-service',         status: 'warn', latency: 238, uptime: 98.1, cpu: 74, mem: 80, req: 510  },
  { id: 8, name: 'upload-service',        status: 'ok',   latency: 55,  uptime: 99.4, cpu: 11, mem: 33, req: 120  },
  { id: 9, name: 'tracking-service',      status: 'down', latency: 0,   uptime: 95.2, cpu: 0,  mem: 0,  req: 0    },
  { id:10, name: 'notification-service',  status: 'ok',   latency: 9,   uptime: 99.8, cpu: 6,  mem: 21, req: 770  },
];

export const RIDERS = [
  { id:'R001', init:'AO', name:'Ade Okafor',   zone:'Central Lagos',  status:'on-delivery', orders:4, rating:4.8, phone:'+234 801 234 5678', vehicle:'Motorcycle', ordersToday:6 },
  { id:'R002', init:'BM', name:'Bola Musa',     zone:'Wuse II, Abuja', status:'available',   orders:2, rating:4.6, phone:'+234 802 345 6789', vehicle:'Bicycle',    ordersToday:4 },
  { id:'R003', init:'CF', name:'Chidi Femi',    zone:'Garki, Abuja',   status:'on-delivery', orders:3, rating:4.9, phone:'+234 803 456 7890', vehicle:'Motorcycle', ordersToday:7 },
  { id:'R004', init:'DU', name:'Dayo Usman',    zone:'Maitama, Abuja', status:'offline',     orders:0, rating:4.3, phone:'+234 804 567 8901', vehicle:'Motorcycle', ordersToday:0 },
  { id:'R005', init:'EJ', name:'Emeka James',   zone:'Gwarinpa, Abuja',status:'available',   orders:1, rating:4.7, phone:'+234 805 678 9012', vehicle:'Bicycle',    ordersToday:3 },
  { id:'R006', init:'FK', name:'Funke Kalu',    zone:'Karu, Abuja',    status:'on-delivery', orders:5, rating:4.5, phone:'+234 806 789 0123', vehicle:'Motorcycle', ordersToday:8 },
  { id:'R007', init:'GO', name:'Gbemi Ola',     zone:'Victoria Island', status:'available',  orders:2, rating:4.9, phone:'+234 807 890 1234', vehicle:'Motorcycle', ordersToday:5 },
  { id:'R008', init:'HB', name:'Hassan Bello',  zone:'Ikeja, Lagos',   status:'on-delivery', orders:3, rating:4.4, phone:'+234 808 901 2345', vehicle:'Bicycle',    ordersToday:4 },
];

export const ORDERS = [
  { id:'RYD-8825', customer:'Ngozi Adeyemi',  pickup:'Silverbird Galleria, VI',        dropoff:'Lekki Phase 1',          rider:'Ade Okafor', riderInit:'AO', status:'transit',   amount:4200, eta:'8 min',  time:'2 min ago'  },
  { id:'RYD-8824', customer:'Tunde Bakare',   pickup:'Wuse Market, Abuja',             dropoff:'Maitama Crescent',       rider:'Funke Kalu', riderInit:'FK', status:'transit',   amount:2800, eta:'12 min', time:'5 min ago'  },
  { id:'RYD-8823', customer:'Amara Chukwu',   pickup:'Garki Shopping Mall',            dropoff:'Asokoro District',       rider:'Chidi Femi', riderInit:'CF', status:'transit',   amount:6100, eta:'4 min',  time:'9 min ago'  },
  { id:'RYD-8822', customer:'Yemi Dada',      pickup:'Domino\'s Wuse II',              dropoff:'Utako, Abuja',           rider:'—',          riderInit:'?',  status:'pending',   amount:1950, eta:'—',      time:'11 min ago' },
  { id:'RYD-8821', customer:'Kemi Eze',       pickup:'Chicken Republic, Ikeja',        dropoff:'Ojodu Berger',           rider:'Bola Musa',  riderInit:'BM', status:'delivered', amount:3400, eta:'—',      time:'22 min ago' },
  { id:'RYD-8820', customer:'Obinna Festus',  pickup:'Shoprite, Surulere',             dropoff:'Iponri Estate',          rider:'—',          riderInit:'?',  status:'failed',    amount:5200, eta:'—',      time:'28 min ago' },
  { id:'RYD-8819', customer:'Sade Gbenro',    pickup:'TFC, Gwarinpa',                  dropoff:'Kubwa, Abuja',           rider:'Emeka James',riderInit:'EJ', status:'delivered', amount:2100, eta:'—',      time:'35 min ago' },
  { id:'RYD-8818', customer:'Uche Hassan',    pickup:'Cold Stone Creamery, Jabi',      dropoff:'Kado Estate',            rider:'—',          riderInit:'?',  status:'pending',   amount:3750, eta:'—',      time:'41 min ago' },
  { id:'RYD-8817', customer:'Aisha Ibrahim',  pickup:'Mr. Biggs, Marina',              dropoff:'Apapa',                  rider:'Hassan Bello',riderInit:'HB',status:'transit',   amount:1800, eta:'17 min', time:'44 min ago' },
  { id:'RYD-8816', customer:'Bade Johnson',   pickup:'KFC, Ikeja City Mall',           dropoff:'Magodo GRA',             rider:'Gbemi Ola',  riderInit:'GO', status:'delivered', amount:4600, eta:'—',      time:'58 min ago' },
];

export const INCIDENTS = [
  { id:'INC-041', sev:'critical', title:'tracking-service is down',          desc:'WebSocket GPS feed completely unresponsive. 3 active deliveries have no live location. Possible container OOM kill in pod rydex-tracking-7d9f.',    time:'2 min ago',  assigned:'SRE Team',    status:'investigating' },
  { id:'INC-040', sev:'high',     title:'rider-service high latency',         desc:'P95 latency spiked to 238ms vs 100ms threshold. Redis connection pool at 94% utilization. Possible pool exhaustion under load.',                      time:'11 min ago', assigned:'Backend',     status:'investigating' },
  { id:'INC-039', sev:'high',     title:'dispatch-service CPU spike',         desc:'CPU at 61% and rising. Haversine batch job running longer than expected across 80+ concurrent order matching requests.',                              time:'18 min ago', assigned:'Backend',     status:'monitoring'    },
  { id:'INC-038', sev:'medium',   title:'Order RYD-8820 delivery failed',     desc:'Rider could not locate delivery address. Customer at 12 Iponri Estate. Address validation may have returned a wrong coordinate.',                     time:'28 min ago', assigned:'Support',     status:'resolved'      },
  { id:'INC-037', sev:'low',      title:'payment-service slow response',       desc:'Single payment transaction took 1.2s above normal P99. Paystack upstream reported brief latency window. Resolved automatically.',                    time:'1 hr ago',   assigned:'Automated',   status:'resolved'      },
];

export const THROUGHPUT_DATA = [
  { t:'00:00', req:1200 }, { t:'02:00', req:980  }, { t:'04:00', req:640  }, { t:'06:00', req:820  },
  { t:'08:00', req:1840 }, { t:'10:00', req:2600 }, { t:'12:00', req:3100 }, { t:'14:00', req:2900 },
  { t:'16:00', req:3400 }, { t:'18:00', req:3800 }, { t:'20:00', req:3200 }, { t:'22:00', req:2100 },
];

export const ORDER_TREND = [
  { t:'Mon', placed:84, delivered:78, failed:6  },
  { t:'Tue', placed:91, delivered:85, failed:6  },
  { t:'Wed', placed:102,delivered:94, failed:8  },
  { t:'Thu', placed:88, delivered:82, failed:6  },
  { t:'Fri', placed:118,delivered:107,failed:11 },
  { t:'Sat', placed:134,delivered:122,failed:12 },
  { t:'Sun', placed:97, delivered:89, failed:8  },
];
