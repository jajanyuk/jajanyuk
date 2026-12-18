const _0x26043e=_0x557a,_0x4599b9=_0x557a;(function(_0x301c59,_0x3408b1){const _0x43fbfd=_0x557a,_0x381514=_0x557a,_0x379440=_0x301c59();while(!![]){try{const _0x367294=-parseInt(_0x43fbfd(0x294))/0x1+parseInt(_0x381514(0x15c))/0x2*(-parseInt(_0x43fbfd(0x1d1))/0x3)+-parseInt(_0x43fbfd(0x3cf))/0x4*(-parseInt(_0x381514(0x2a3))/0x5)+parseInt(_0x381514(0x21b))/0x6+-parseInt(_0x43fbfd(0x2c3))/0x7+-parseInt(_0x381514(0x353))/0x8+parseInt(_0x381514(0x37f))/0x9*(parseInt(_0x43fbfd(0x102))/0xa);if(_0x367294===_0x3408b1)break;else _0x379440['push'](_0x379440['shift']());}catch(_0x543423){_0x379440['push'](_0x379440['shift']());}}}(_0x4788,0xa0005));import{initializeApp,getFirestore,collection,addDoc,getDocs,getDoc,setDoc,updateDoc,deleteDoc,doc,query,orderBy,onSnapshot,serverTimestamp,where,limit,writeBatch,callApi,adminLogin,setAuthToken,onAuthError}from'./d1-client.js?v=20261112-1';const appConfig={'apiUrl':'https://api.jajanyukbysufi.my.id/'},app=initializeApp(appConfig),db=getFirestore(app),ordersCol=collection(db,_0x26043e(0x1b6)),depositsCol=collection(db,_0x4599b9(0x286)),settingsCol=collection(db,'settings'),antrianCol=collection(db,'antrian'),productsCol=collection(db,_0x26043e(0x1df));let orders=[],deposits=[],antrian=[],currentPeriod='daily',selectedBuyer=null,qrisOverlayNominal='',products=[],productsListenerStarted=![],editingProductId=null,tempProductImage='',sortableInstance=null,productsLoadedOnce=![],ordersUnsub=null,currentOrdersFromDate=null,antrianDateMode='today',pesananDateMode='today',tagihanDateMode=_0x26043e(0x238),pesananSortMode=_0x26043e(0x1f0),pesananSortField=_0x4599b9(0x351),tagihanSortMode='asc',tagihanSortField='name',ringSortMode=_0x4599b9(0x1f0),utbUserName=null;const utbNotified=new Set();function _0x557a(_0xc6250a,_0x2d9da7){const _0x47884c=_0x4788();return _0x557a=function(_0x557acf,_0x236a6b){_0x557acf=_0x557acf-0xf6;let _0x4da02a=_0x47884c[_0x557acf];if(_0x557a['vTDByG']===undefined){var _0xe8472e=function(_0x782e29){const _0x50e798='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=';let _0x5becb8='',_0xd58c66='';for(let _0x3970a5=0x0,_0x247a6c,_0x3e8859,_0x57bea1=0x0;_0x3e8859=_0x782e29['charAt'](_0x57bea1++);~_0x3e8859&&(_0x247a6c=_0x3970a5%0x4?_0x247a6c*0x40+_0x3e8859:_0x3e8859,_0x3970a5++%0x4)?_0x5becb8+=String['fromCharCode'](0xff&_0x247a6c>>(-0x2*_0x3970a5&0x6)):0x0){_0x3e8859=_0x50e798['indexOf'](_0x3e8859);}for(let _0x3943b8=0x0,_0x1581b2=_0x5becb8['length'];_0x3943b8<_0x1581b2;_0x3943b8++){_0xd58c66+='%'+('00'+_0x5becb8['charCodeAt'](_0x3943b8)['toString'](0x10))['slice'](-0x2);}return decodeURIComponent(_0xd58c66);};_0x557a['trRDUE']=_0xe8472e,_0xc6250a=arguments,_0x557a['vTDByG']=!![];}const _0x63b304=_0x47884c[0x0],_0x1ec9f3=_0x557acf+_0x63b304,_0x42452f=_0xc6250a[_0x1ec9f3];return!_0x42452f?(_0x4da02a=_0x557a['trRDUE'](_0x4da02a),_0xc6250a[_0x1ec9f3]=_0x4da02a):_0x4da02a=_0x42452f,_0x4da02a;},_0x557a(_0xc6250a,_0x2d9da7);}let utbUserLokasi=null,storeClosed=localStorage[_0x26043e(0x27f)](_0x26043e(0x109))===_0x4599b9(0x244),storeStatusListenerStarted=![],pesanankuVisibleDates={},pesanankuSettingsLoaded=![],pesanankuSettingsError=![],ordersLoaded=![],isAdmin=![],pinBuffer='',pinChecking=![];onAuthError(()=>{const _0x5303b6=_0x557a;if(!isAdmin)return;setAuthToken(null),isAdmin=![],applyAdminAccess(),showToast(_0x5303b6(0x151),'🔒');}),window['openAdminModal']=function(){const _0x27c0a4=_0x557a,_0x3d60bc=_0x557a;pinBuffer='',updatePinDots(),document[_0x27c0a4(0x3ca)]('pinErrorMsg')['textContent']='',document[_0x27c0a4(0x3ca)]('adminModalIcon')[_0x27c0a4(0x22f)]=isAdmin?'🔓':'🔐',document[_0x3d60bc(0x3ca)]('adminModalTitle')[_0x27c0a4(0x22f)]=isAdmin?'Keluar\x20dari\x20Admin':_0x3d60bc(0x231),document['getElementById']('adminModalSub')[_0x27c0a4(0x22f)]=isAdmin?_0x27c0a4(0x28b):_0x3d60bc(0x223),document['getElementById'](_0x27c0a4(0x29c))[_0x3d60bc(0x1d5)][_0x27c0a4(0x383)]('show');},window[_0x26043e(0x2b1)]=function(_0x782e29){const _0x492502=_0x557a,_0x2ff853=_0x557a;if(pinBuffer[_0x492502(0x3d2)]>=0x4)return;pinBuffer+=_0x782e29,updatePinDots(),pinBuffer[_0x2ff853(0x3d2)]===0x4&&setTimeout(checkPin,0x78);},window[_0x4599b9(0x20b)]=function(){const _0x487253=_0x557a,_0x4abbdb=_0x557a;pinBuffer=pinBuffer['slice'](0x0,-0x1),updatePinDots(),document['getElementById'](_0x487253(0x12d))[_0x487253(0x22f)]='';},window['pinClear']=function(){const _0x1c008b=_0x557a,_0x1883af=_0x557a;pinBuffer='',updatePinDots(),document[_0x1c008b(0x3ca)]('adminModal')['classList'][_0x1c008b(0x114)](_0x1c008b(0x260));};function updatePinDots(){const _0x2bd266=_0x557a,_0x5f4a66=_0x557a;for(let _0x50e798=0x0;_0x50e798<0x4;_0x50e798++){const _0x5becb8=document[_0x2bd266(0x3ca)](_0x5f4a66(0x396)+_0x50e798);_0x5becb8['classList'][_0x5f4a66(0x29f)]('filled',_0x50e798<pinBuffer['length']),_0x5becb8[_0x2bd266(0x1d5)]['remove'](_0x5f4a66(0x212));}}function showPinError(_0xd58c66){const _0x9ac9a9=_0x557a,_0x3e5c57=_0x557a;for(let _0x3970a5=0x0;_0x3970a5<0x4;_0x3970a5++)document[_0x9ac9a9(0x3ca)](_0x3e5c57(0x396)+_0x3970a5)['classList']['add'](_0x3e5c57(0x212));document[_0x3e5c57(0x3ca)]('pinErrorMsg')[_0x9ac9a9(0x22f)]=_0xd58c66,setTimeout(()=>{const _0x5afc31=_0x557a,_0x35359e=_0x557a;pinBuffer='',updatePinDots(),document[_0x5afc31(0x3ca)](_0x35359e(0x12d))['textContent']='';},0x5dc);}async function checkPin(){const _0x58a7fc=_0x557a,_0x1307f8=_0x557a;if(pinChecking)return;pinChecking=!![],document[_0x58a7fc(0x3ca)]('pinErrorMsg')[_0x1307f8(0x22f)]='⏳\x20Memeriksa\x20PIN...';let _0x247a6c;try{_0x247a6c=await adminLogin(pinBuffer);}catch(_0x3e8859){console['error'](_0x3e8859),pinChecking=![],showPinError('Gagal\x20cek\x20PIN,\x20periksa\x20koneksi');return;}pinChecking=![],document['getElementById']('pinErrorMsg')['textContent']='';if(_0x247a6c&&_0x247a6c['ok'])isAdmin=!isAdmin,setAuthToken(isAdmin?_0x247a6c['token']:null),document[_0x58a7fc(0x3ca)]('adminModal')['classList'][_0x58a7fc(0x114)](_0x1307f8(0x260)),applyAdminAccess(),showToast(isAdmin?'🔓\x20Mode\x20Admin\x20aktif!':'🔒\x20Keluar\x20dari\x20Admin',isAdmin?_0x58a7fc(0x27a):'👤'),isAdmin&&_0x58a7fc(0x1ec)in window&&Notification['permission']!=='granted'&&Notification['permission']!=='denied'&&Notification['requestPermission']();else{if(_0x247a6c&&_0x247a6c[_0x58a7fc(0x32b)]===_0x58a7fc(0x399))showPinError(_0x58a7fc(0x3b7)+Math[_0x58a7fc(0x2d8)]((_0x247a6c[_0x58a7fc(0x11e)]||0x384)/0x3c)+_0x1307f8(0x317));else{const _0x57bea1=_0x247a6c&&typeof _0x247a6c[_0x58a7fc(0x13b)]===_0x1307f8(0x179)?'\x20(sisa\x20'+_0x247a6c[_0x58a7fc(0x13b)]+'x)':'';showPinError(_0x1307f8(0x3e7)+_0x57bea1);}}}function applyAdminAccess(){const _0x31e452=_0x557a,_0x873dd4=_0x557a,_0x3943b8=['navAntrian',_0x31e452(0x1b3),'navDeposit','navRingkasan','navTagihan','navRekapUtb','navInvoice'],_0x1581b2=document['getElementById']('adminBadge');isAdmin?(_0x3943b8['forEach'](_0x805600=>document[_0x873dd4(0x3ca)](_0x805600)[_0x31e452(0x1d5)]['remove']('locked')),_0x1581b2[_0x31e452(0x22f)]=_0x31e452(0x2fb),_0x1581b2['className']='admin-badge\x20is-admin',document['getElementById']('btnOpenProductForm')[_0x31e452(0x264)]['display']=_0x31e452(0x3a3),switchTab('antrian')):(_0x3943b8[_0x31e452(0x205)](_0x14e4e5=>document[_0x31e452(0x3ca)](_0x14e4e5)[_0x31e452(0x1d5)][_0x31e452(0x383)](_0x31e452(0x399))),_0x1581b2[_0x873dd4(0x22f)]=_0x873dd4(0x387),_0x1581b2[_0x873dd4(0x352)]='admin-badge\x20is-user',document[_0x873dd4(0x3ca)]('btnOpenProductForm')['style'][_0x873dd4(0x218)]='none',window[_0x873dd4(0x16c)]&&window[_0x31e452(0x16c)](),switchTab('utb'));if(isTabActive('beranda')&&window[_0x873dd4(0x1db)])renderProducts();}let isDarkMode=localStorage[_0x26043e(0x27f)](_0x4599b9(0x3d0))==='true';function applyTheme(){const _0x37405c=_0x557a,_0x270ef7=_0x557a,_0x326e66=document[_0x37405c(0x3ca)](_0x37405c(0x126));isDarkMode?(document[_0x37405c(0x3b1)]['classList']['add']('dark-mode'),_0x326e66&&(_0x326e66['textContent']='☀️',_0x326e66[_0x270ef7(0x264)][_0x270ef7(0x1ae)]='rotate(180deg)')):(document[_0x37405c(0x3b1)][_0x270ef7(0x1d5)]['remove'](_0x270ef7(0x1e3)),_0x326e66&&(_0x326e66['textContent']='🌙',_0x326e66[_0x270ef7(0x264)]['transform']=_0x270ef7(0x2ef)));}window['toggleTheme']=function(){isDarkMode=!isDarkMode,localStorage['setItem']('jajanyuk_darkmode',isDarkMode),applyTheme();},applyTheme();function rupiah(_0x1883c3){const _0x3fad97=_0x557a,_0x461ccf=_0x557a;return _0x3fad97(0x333)+Math[_0x3fad97(0x2e9)](_0x1883c3)['toLocaleString'](_0x3fad97(0x3bd));}function today(){const _0x2e9bd8=_0x557a,_0x872eea=_0x557a,_0x37f6fb=new Date(),_0x18a2be=_0x37f6fb[_0x2e9bd8(0x3c1)](),_0x1dc971=String(_0x37f6fb['getMonth']()+0x1)['padStart'](0x2,'0'),_0x320436=String(_0x37f6fb[_0x2e9bd8(0x394)]())['padStart'](0x2,'0');return _0x18a2be+'-'+_0x1dc971+'-'+_0x320436;}function generateId(){const _0x3aa5ce=_0x557a,_0xeeb7c6=_0x557a;return Date[_0x3aa5ce(0x31b)]()[_0x3aa5ce(0x14f)](0x24)+Math[_0x3aa5ce(0x33d)]()['toString'](0x24)['substr'](0x2,0x5);}function initials(_0x7d3931){const _0x290774=_0x557a,_0xd13ad2=_0x557a;return _0x7d3931[_0x290774(0x246)]('\x20')[_0x290774(0x3c2)](_0x55fcfb=>_0x55fcfb[0x0])[_0xd13ad2(0x27b)]('')['toUpperCase']()[_0x290774(0x214)](0x0,0x2);}function formatTanggalIndo(_0x10dedf){const _0x75cff5=_0x557a,_0x5edf26=_0x557a;if(!_0x10dedf)return'-';const _0x5eec00=new Date(_0x10dedf+'T00:00:00');if(isNaN(_0x5eec00[_0x75cff5(0x288)]()))return _0x10dedf;return _0x5eec00[_0x75cff5(0x23a)]('id-ID',{'day':'numeric','month':_0x75cff5(0x2b6),'year':'numeric'});}function formatDurationMMSS(_0x4fd394){const _0x2c32f6=_0x557a,_0x3b4f3a=_0x557a;if(_0x4fd394==null||isNaN(_0x4fd394)||_0x4fd394<0x0)return'-';const _0x2dcd66=Math[_0x2c32f6(0x33f)](_0x4fd394/0x3e8),_0x10ff5c=String(Math[_0x2c32f6(0x33f)](_0x2dcd66/0x3c))['padStart'](0x2,'0'),_0x37641d=String(_0x2dcd66%0x3c)[_0x2c32f6(0x1e2)](0x2,'0');return _0x10ff5c+':'+_0x37641d;}function getDateOffset(_0xfc584d){const _0x34ce52=_0x557a,_0x3c4ae5=_0x557a,_0xbf62bb=new Date();_0xbf62bb['setDate'](_0xbf62bb[_0x34ce52(0x394)]()-_0xfc584d);const _0x32c926=_0xbf62bb[_0x34ce52(0x3c1)](),_0x734de8=String(_0xbf62bb['getMonth']()+0x1)['padStart'](0x2,'0'),_0x3cc1cd=String(_0xbf62bb[_0x34ce52(0x394)]())[_0x34ce52(0x1e2)](0x2,'0');return _0x32c926+'-'+_0x734de8+'-'+_0x3cc1cd;}function getFilterDates(_0x2fe642,_0x2d0c47,_0x152f42){const _0x395ec9=_0x557a,_0x265341=_0x557a,_0x19f48a=today();if(_0x2fe642==='today')return{'from':_0x19f48a,'to':_0x19f48a};if(_0x2fe642==='yesterday'){const _0x441233=getDateOffset(0x1);return{'from':_0x441233,'to':_0x441233};}if(_0x2fe642===_0x395ec9(0x1f9))return{'from':getDateOffset(0x6),'to':_0x19f48a};if(_0x2fe642==='all')return null;if(_0x2fe642===_0x265341(0x1ab)){const _0x171b51=document[_0x395ec9(0x3ca)](_0x2d0c47)?.[_0x395ec9(0x3a5)],_0x1381da=document['getElementById'](_0x152f42)?.[_0x395ec9(0x3a5)];if(_0x171b51&&_0x1381da)return{'from':_0x171b51,'to':_0x1381da};if(_0x171b51)return{'from':_0x171b51,'to':_0x19f48a};return null;}return{'from':_0x19f48a,'to':_0x19f48a};}function filterByDateRange(_0x2109f2,_0x3fb6eb){const _0x7da2f2=_0x557a,_0x266f72=_0x557a;if(!_0x3fb6eb)return _0x2109f2;return _0x2109f2[_0x7da2f2(0x26e)](_0x7521c1=>_0x7521c1['date']>=_0x3fb6eb[_0x7da2f2(0x2ac)]&&_0x7521c1[_0x266f72(0x22e)]<=_0x3fb6eb['to']);}function getTagihanPeriodLabel(){const _0xdf2b71=_0x557a,_0x50c907=_0x557a,_0x49fb6c=getFilterDates(tagihanDateMode,'tagihanDateFrom',_0xdf2b71(0x342));if(!_0x49fb6c)return _0x50c907(0x3a6);if(_0x49fb6c[_0x50c907(0x2ac)]===_0x49fb6c['to'])return formatTanggalIndo(_0x49fb6c[_0x50c907(0x2ac)]);return formatTanggalIndo(_0x49fb6c[_0x50c907(0x2ac)])+'\x20s/d\x20'+formatTanggalIndo(_0x49fb6c['to']);}function setDateFilterShortcuts(_0x3d2326,_0x26dea4){const _0x23b5a4=_0x557a,_0xafc246=_0x557a;['Today',_0x23b5a4(0x361),'Week','All',_0x23b5a4(0x174)][_0x23b5a4(0x205)](_0x2020a9=>{const _0x342438=_0x557a,_0x2f742c=_0x557a,_0x2132c8=document[_0x342438(0x3ca)](_0x26dea4+'Shortcut'+_0x2020a9);if(_0x2132c8)_0x2132c8[_0x342438(0x1d5)][_0x342438(0x29f)](_0x342438(0x38a),_0x3d2326===_0x2020a9[_0x342438(0x3af)]());});const _0x1dcf4d=document[_0x23b5a4(0x3ca)](_0x26dea4+_0x23b5a4(0x2b7));if(_0x1dcf4d)_0x1dcf4d[_0x23b5a4(0x264)]['display']=_0x3d2326==='custom'?'block':_0xafc246(0x24c);const _0x1825c2=document[_0xafc246(0x3ca)](_0x26dea4+'FilterBadge');if(_0x1825c2)_0x1825c2[_0x23b5a4(0x264)][_0x23b5a4(0x218)]=_0x3d2326!==_0x23b5a4(0x238)?_0x23b5a4(0x3a3):'none';}window[_0x4599b9(0x12e)]=function(_0x3d515b,_0x299c6){antrianDateMode=_0x3d515b,setDateFilterShortcuts(_0x3d515b,'antrian'),renderAntrian();},window[_0x4599b9(0x192)]=function(_0x30246c,_0x563796){const _0x2144d1=_0x557a;pesananDateMode=_0x30246c,setDateFilterShortcuts(_0x30246c,_0x2144d1(0x1e8)),window['renderOrders']();},window[_0x26043e(0x1ce)]=function(_0x5dcf5b,_0xb1c29){tagihanDateMode=_0x5dcf5b,setDateFilterShortcuts(_0x5dcf5b,'tagihan'),window['renderBuyerList']();};function showToast(_0xa1bd53,_0xddaf74='✅'){const _0x1bb6f6=_0x557a,_0x19d45d=_0x557a,_0x3ca353=document[_0x1bb6f6(0x3ca)](_0x1bb6f6(0x32d));_0x3ca353['textContent']=_0xddaf74+'\x20'+_0xa1bd53,_0x3ca353['classList']['add'](_0x1bb6f6(0x260)),setTimeout(()=>_0x3ca353['classList'][_0x1bb6f6(0x114)](_0x19d45d(0x260)),0x9c4);}function setSyncBadge(_0x22e4ec){const _0x59a1f5=_0x557a,_0x157fef=_0x557a,_0x48686e=document[_0x59a1f5(0x3ca)](_0x59a1f5(0x196));_0x48686e[_0x157fef(0x352)]='sync-badge';if(_0x22e4ec==='ok')_0x48686e[_0x59a1f5(0x1d5)][_0x59a1f5(0x383)](_0x59a1f5(0x3d1)),_0x48686e['textContent']='☁️\x20Sync';else _0x22e4ec==='loading'?(_0x48686e['classList']['add'](_0x157fef(0x2d0)),_0x48686e[_0x157fef(0x159)]=_0x157fef(0x3c9)):(_0x48686e[_0x59a1f5(0x1d5)][_0x59a1f5(0x383)]('sync-err'),_0x48686e['textContent']='❌\x20Gagal\x20Sync');}function updateHeaderDate(){const _0x502783=_0x557a,_0x4abc52=_0x557a,_0x38fc43=new Date();document['getElementById'](_0x502783(0x18d))[_0x502783(0x22f)]=_0x38fc43[_0x502783(0x23a)]('id-ID',{'weekday':_0x502783(0x2b6),'day':'numeric','month':'short','year':_0x502783(0x25e)});const _0x27ee87=document['getElementById'](_0x4abc52(0x29e));if(_0x27ee87)_0x27ee87[_0x502783(0x22f)]='('+today()+')';}updateHeaderDate();let ordersListenerStarted=![],depositsListenerStarted=![],antrianListenerStarted=![],pesanankuSettingsListenerStarted=![];function isTabActive(_0x767d35){const _0x109558=_0x557a,_0x534553=_0x557a,_0x6f408e=document['getElementById'](_0x109558(0x1b8)+_0x767d35);return!!_0x6f408e&&_0x6f408e[_0x534553(0x1d5)]['contains']('active');}function pesanankuDateKey(_0x3f4634){return _0x3f4634['date']||'-';}function parsePesanankuVisibility(_0x3fdf24){const _0x1dc04e=_0x557a,_0x46ee1d=_0x557a,_0x1627a4={};if(!_0x3fdf24)return _0x1627a4;return _0x3fdf24[_0x1dc04e(0x2e2)]&&typeof _0x3fdf24[_0x1dc04e(0x2e2)]===_0x46ee1d(0x24f)&&Object[_0x1dc04e(0x19f)](_0x3fdf24['dates'])[_0x46ee1d(0x205)](_0x3ac8c4=>{const _0x536741=_0x557a;_0x1627a4[_0x3ac8c4]=_0x3fdf24[_0x536741(0x2e2)][_0x3ac8c4]===!![];}),Object[_0x46ee1d(0x19f)](_0x3fdf24)['forEach'](_0x5c588d=>{const _0x4c2d78=_0x557a,_0x14f8c5=_0x557a;if(_0x5c588d[_0x4c2d78(0x23f)](_0x14f8c5(0x11d))){const _0x5cdefc=_0x5c588d['slice']('dates.'['length']);if(!(_0x5cdefc in _0x1627a4))_0x1627a4[_0x5cdefc]=_0x3fdf24[_0x5c588d]===!![];}}),_0x1627a4;}function startPesanankuSettingsListener(){const _0x2402ec=_0x557a,_0x25cb59=_0x557a;if(pesanankuSettingsListenerStarted)return;pesanankuSettingsListenerStarted=!![],onSnapshot(doc(db,_0x2402ec(0x12b),_0x2402ec(0x329)),_0x3ba040=>{const _0x24139e=_0x557a,_0x2dd201=_0x557a;pesanankuVisibleDates=parsePesanankuVisibility(_0x3ba040[_0x24139e(0x2ab)]()?_0x3ba040[_0x2dd201(0x345)]():null),pesanankuSettingsLoaded=!![],pesanankuSettingsError=![];if(ordersListenerStarted)window['updateOrdersListener']();if(isTabActive('myorders'))renderMyOrders();},_0x59283c=>{const _0x5dce90=_0x557a,_0x11c177=_0x557a;console['error'](_0x5dce90(0x164),_0x59283c),pesanankuSettingsError=!![];if(isTabActive(_0x11c177(0x2a8)))renderMyOrders();});}window['updateOrdersListener']=function(){const _0x41b138=_0x557a,_0x289204=_0x557a;let _0x24f184=today();const _0x11e552=getFilterDates(pesananDateMode,'pesananDateFrom',_0x41b138(0x305));if(!_0x11e552)_0x24f184='2020-01-01';else{if(_0x11e552[_0x289204(0x2ac)]<_0x24f184)_0x24f184=_0x11e552['from'];}const _0x2b9a3e=getFilterDates(tagihanDateMode,_0x289204(0x344),_0x41b138(0x342));if(!_0x2b9a3e)_0x24f184=_0x289204(0x280);else{if(_0x2b9a3e['from']<_0x24f184)_0x24f184=_0x2b9a3e[_0x41b138(0x2ac)];}if(typeof getDateRange==='function'){const _0x4b012b=getDateRange(currentPeriod);if(_0x4b012b&&_0x4b012b['length']){const _0x5f2e47=_0x4b012b['reduce']((_0x12b2e8,_0x38734a)=>_0x38734a<_0x12b2e8?_0x38734a:_0x12b2e8,_0x4b012b[0x0]);if(_0x5f2e47<_0x24f184)_0x24f184=_0x5f2e47;}}const _0x479967=document[_0x289204(0x3ca)](_0x289204(0x38d))?.['value'];if(_0x479967&&_0x479967<_0x24f184)_0x24f184=_0x479967;typeof pesanankuVisibleDates==='object'&&Object[_0x41b138(0x19f)](pesanankuVisibleDates)[_0x41b138(0x205)](_0x340ac6=>{if(pesanankuVisibleDates[_0x340ac6]===!![]&&_0x340ac6!=='-'&&_0x340ac6<_0x24f184)_0x24f184=_0x340ac6;});if(currentOrdersFromDate===_0x24f184&&ordersUnsub)return;ordersUnsub&&(ordersUnsub(),ordersUnsub=null);currentOrdersFromDate=_0x24f184,ordersListenerStarted=!![],ordersLoaded=![],setSyncBadge('loading');const _0x458629=_0x24f184==='2020-01-01'?query(ordersCol,orderBy(_0x289204(0x3e3),_0x41b138(0x2fd))):query(ordersCol,where(_0x289204(0x22e),'>=',_0x24f184),orderBy('createdAt',_0x41b138(0x2fd)));let _0x4e473e=!![];ordersUnsub=onSnapshot(_0x458629,_0x40ecad=>{const _0xed9f9d=_0x557a,_0x3b6d4e=_0x557a;isAdmin&&!_0x4e473e&&currentOrdersFromDate===_0x24f184&&_0x40ecad[_0xed9f9d(0x266)]()[_0x3b6d4e(0x205)](_0x141036=>{const _0x348b94=_0x557a,_0x5588f3=_0x557a;if(_0x141036[_0x348b94(0x221)]==='added'){const _0x4f445c=_0x141036[_0x5588f3(0x278)][_0x348b94(0x345)]();if(_0x4f445c['source']===_0x348b94(0x323)&&_0x4f445c[_0x5588f3(0x22e)]===today()){const _0x34cc2d=_0x4f445c[_0x5588f3(0x351)]+_0x5588f3(0x35f)+_0x4f445c[_0x5588f3(0x254)]+'x\x20'+_0x4f445c[_0x348b94(0x3e0)];showToast(_0x348b94(0x32f)+_0x34cc2d),playAdminAlert(),showSystemNotification(_0x5588f3(0x34e),_0x34cc2d);}}});_0x4e473e=![],orders=_0x40ecad[_0x3b6d4e(0x389)]['map'](_0x4036ef=>({'firestoreId':_0x4036ef['id'],..._0x4036ef['data']()}))[_0xed9f9d(0x13a)](),ordersLoaded=!![],setSyncBadge('ok'),updateDeleteDateInfo();if(isTabActive('pesanan'))window[_0xed9f9d(0x3a1)]();if(isTabActive('deposit'))renderDeposits();if(isTabActive('ringkasan'))renderSummary();if(isTabActive('tagihan'))renderBuyerList();if(isTabActive(_0xed9f9d(0x2a8)))renderMyOrders();},_0x474b4a=>{const _0xa5ccf=_0x557a;console['error'](_0x474b4a),setSyncBadge(_0xa5ccf(0x206));});},window['startOrdersListener']=function(){updateOrdersListener();},window[_0x26043e(0x15e)]=function(){updateOrdersListener();};function startDepositsListener(){const _0x624bae=_0x557a,_0x5a7142=_0x557a;if(depositsListenerStarted)return;depositsListenerStarted=!![],onSnapshot(query(depositsCol,orderBy('createdAt',_0x624bae(0x1f0))),_0x4b1bc0=>{const _0x5b89e7=_0x557a,_0x5b695d=_0x557a;deposits=_0x4b1bc0[_0x5b89e7(0x389)][_0x5b89e7(0x3c2)](_0x40bfb6=>({'firestoreId':_0x40bfb6['id'],..._0x40bfb6[_0x5b695d(0x345)]()}));if(isTabActive('deposit'))renderDeposits();if(isTabActive('pesanan'))window[_0x5b695d(0x3a1)]();},_0x32cd6a=>console[_0x624bae(0x212)](_0x624bae(0x3c6),_0x32cd6a));}function startAntrianListener(){const _0x5683b4=_0x557a,_0x3617f7=_0x557a;if(antrianListenerStarted)return;antrianListenerStarted=!![];const _0x4e1be8=Date[_0x5683b4(0x31b)]()-0x7*0x18*0x3c*0x3c*0x3e8,_0x385bdd=query(antrianCol,where(_0x3617f7(0x3e3),'>=',_0x4e1be8),orderBy(_0x3617f7(0x3e3),_0x5683b4(0x1f0)));onSnapshot(_0x385bdd,_0x1df9e0=>{const _0x39f4f8=_0x557a,_0x2ff8ec=_0x557a,_0x9c5eb9=antrian;antrian=_0x1df9e0[_0x39f4f8(0x389)]['map'](_0x5479f6=>({'firestoreId':_0x5479f6['id'],..._0x5479f6[_0x39f4f8(0x345)]()})),detectUtbConflicts(_0x9c5eb9,antrian);if(isTabActive(_0x39f4f8(0x226)))renderAntrian();if(isTabActive(_0x39f4f8(0x323)))renderUtb();if(isTabActive(_0x2ff8ec(0x2a8)))renderMyOrders();},_0x24d1b5=>console[_0x5683b4(0x212)](_0x5683b4(0x2b3),_0x24d1b5));}function startStoreStatusListener(){const _0x344481=_0x557a,_0x2101ce=_0x557a;if(storeStatusListenerStarted)return;storeStatusListenerStarted=!![],onSnapshot(doc(db,'settings',_0x344481(0x37b)),_0x28133a=>{const _0x6e7f28=_0x557a,_0x324607=_0x557a;storeClosed=_0x28133a[_0x6e7f28(0x2ab)]()&&_0x28133a[_0x324607(0x345)]()['isClosed']===!![],localStorage[_0x6e7f28(0x26d)]('jajanyuk_store_status',storeClosed);if(isTabActive(_0x324607(0x323)))renderUtb();},_0x4606a1=>console[_0x344481(0x212)]('Store\x20status\x20listener\x20error:',_0x4606a1));}window['toggleStoreStatus']=async function(_0x26e87b){const _0x15d7f6=_0x557a,_0x1374e7=_0x557a;if(!isAdmin)return;setSyncBadge(_0x15d7f6(0x29a));try{await setDoc(doc(db,_0x15d7f6(0x12b),'storeStatus'),{'isClosed':_0x26e87b},{'merge':!![]}),showToast(_0x26e87b?_0x1374e7(0x3e2):'Toko\x20dibuka\x20🏪',_0x26e87b?'🚫':'✅'),setSyncBadge('ok');}catch(_0x5be256){showToast(_0x15d7f6(0x1cf),'❌'),setSyncBadge('err');const _0x5c31db=document[_0x15d7f6(0x3ca)](_0x15d7f6(0x182));if(_0x5c31db)_0x5c31db[_0x15d7f6(0x2f4)]=!_0x26e87b;}},window[_0x4599b9(0x239)]=function(_0x56762e){const _0x186f1b=_0x557a,_0x279f41=_0x557a,_0x229650=[_0x186f1b(0x226),'pesanan',_0x279f41(0x190),'ringkasan','tagihan'];if(!isAdmin&&_0x229650['includes'](_0x56762e)){showToast(_0x186f1b(0x372),'🔒');return;}document['querySelectorAll']('.tab-panel')['forEach'](_0x130c88=>_0x130c88['classList']['remove'](_0x186f1b(0x38a))),document['querySelectorAll']('.nav-btn')['forEach'](_0x4acb63=>_0x4acb63[_0x279f41(0x1d5)]['remove'](_0x186f1b(0x38a))),document[_0x279f41(0x3ca)]('tab-'+_0x56762e)[_0x279f41(0x1d5)][_0x186f1b(0x383)](_0x279f41(0x38a));const _0x3ae025={'antrian':_0x186f1b(0x268),'pesanan':_0x186f1b(0x1b3),'deposit':'navDeposit','ringkasan':'navRingkasan','tagihan':'navTagihan','utb':'navUtb','myorders':_0x279f41(0x297),'qris':'navQris'},_0x427346=document[_0x279f41(0x3ca)](_0x3ae025[_0x56762e]);_0x427346&&(_0x427346['classList']['add'](_0x279f41(0x38a)),_0x427346[_0x186f1b(0x194)]({'behavior':_0x186f1b(0x12c),'inline':'center','block':'nearest'}));if(_0x56762e===_0x279f41(0x1da)){if(typeof startProductsListener===_0x186f1b(0x10a))startProductsListener();if(window['renderProducts'])window[_0x279f41(0x1db)]();}_0x56762e===_0x186f1b(0x226)&&(startAntrianListener(),renderAntrian());_0x56762e===_0x186f1b(0x1e8)&&(startOrdersListener(),startDepositsListener(),window['renderOrders']());_0x56762e===_0x186f1b(0x301)&&(startOrdersListener(),renderSummary());_0x56762e==='tagihan'&&(startOrdersListener(),renderBuyerList());_0x56762e==='deposit'&&(startDepositsListener(),startOrdersListener(),renderDeposits());_0x56762e===_0x279f41(0x323)&&(startAntrianListener(),startStoreStatusListener(),renderUtb());_0x56762e===_0x186f1b(0x2a8)&&(startOrdersListener(),startAntrianListener(),startPesanankuSettingsListener(),renderMyOrders());if(_0x56762e===_0x279f41(0x36c))renderQris();},window[_0x4599b9(0x251)]=async function(){const _0x7d7c2f=_0x557a,_0x1e1d31=_0x557a,_0x57c5dc=document['getElementById'](_0x7d7c2f(0x38d))['value'],_0x5ca907=document[_0x1e1d31(0x3ca)]('deleteDateTo')[_0x1e1d31(0x3a5)];if(!_0x57c5dc||!_0x5ca907){showToast(_0x1e1d31(0x312),'⚠️');return;}if(_0x57c5dc>_0x5ca907){showToast(_0x7d7c2f(0x1c2),'⚠️');return;}const _0x700a8a=orders['filter'](_0x242a92=>_0x242a92[_0x1e1d31(0x22e)]>=_0x57c5dc&&_0x242a92[_0x7d7c2f(0x22e)]<=_0x5ca907);if(!_0x700a8a[_0x7d7c2f(0x3d2)]){showToast(_0x7d7c2f(0x398)+_0x57c5dc+_0x1e1d31(0x184)+_0x5ca907,'ℹ️');return;}const _0x42d3fa=_0x700a8a[_0x1e1d31(0x170)]((_0x20a36c,_0x22d234)=>_0x20a36c+(_0x22d234[_0x1e1d31(0x12f)]||0x0)*(_0x22d234['qty']||0x1),0x0),_0x2dfd2c=_0x7d7c2f(0x2f3)+('Anda\x20akan\x20menghapus\x20'+_0x700a8a['length']+_0x7d7c2f(0x1e6))+('dari\x20'+_0x57c5dc+_0x1e1d31(0x184)+_0x5ca907+'\x0a')+('Total\x20nominal:\x20'+rupiah(_0x42d3fa)+'\x0a\x0a')+_0x7d7c2f(0x138)+_0x7d7c2f(0x356),_0x17db7d=prompt(_0x2dfd2c);if(_0x17db7d!==_0x1e1d31(0x39a)){showToast('Penghapusan\x20dibatalkan','ℹ️');return;}const _0x4524d=document[_0x7d7c2f(0x3ca)](_0x1e1d31(0x35e));_0x4524d['disabled']=!![],_0x4524d[_0x1e1d31(0x22f)]=_0x7d7c2f(0x392),setSyncBadge(_0x1e1d31(0x29a));try{await Promise['all'](_0x700a8a[_0x1e1d31(0x3c2)](_0x3985d3=>deleteDoc(doc(db,'orders',_0x3985d3['firestoreId'])))),showToast('✅\x20'+_0x700a8a[_0x7d7c2f(0x3d2)]+_0x7d7c2f(0x35d),_0x7d7c2f(0x2fe)),setSyncBadge('ok'),updateDeleteDateInfo();}catch(_0x5b1512){console['error']('Delete\x20error:',_0x5b1512),showToast('Gagal\x20menghapus\x20pesanan!','❌'),setSyncBadge(_0x1e1d31(0x206));}finally{_0x4524d[_0x1e1d31(0x1a4)]=![],_0x4524d['textContent']=_0x7d7c2f(0x281);}};function updateDeleteDateInfo(){const _0x3587ef=_0x557a,_0x180abf=_0x557a,_0x7b74de=document['getElementById']('deleteDateFrom')?.['value'],_0x46048a=document[_0x3587ef(0x3ca)](_0x180abf(0x2ae))?.[_0x180abf(0x3a5)],_0x3a13fc=document['getElementById'](_0x180abf(0x3b5));if(!_0x3a13fc)return;if(!_0x7b74de||!_0x46048a){_0x3a13fc[_0x180abf(0x22f)]=_0x3587ef(0xf6),_0x3a13fc[_0x3587ef(0x264)][_0x3587ef(0x24e)]='var(--text3)';return;}const _0x133391=orders['filter'](_0x17559f=>_0x17559f[_0x3587ef(0x22e)]>=_0x7b74de&&_0x17559f['date']<=_0x46048a)[_0x3587ef(0x3d2)],_0x31723f=orders[_0x180abf(0x26e)](_0x323c6c=>_0x323c6c[_0x180abf(0x22e)]>=_0x7b74de&&_0x323c6c['date']<=_0x46048a)[_0x180abf(0x170)]((_0x53eb0f,_0x2b8156)=>_0x53eb0f+(_0x2b8156[_0x3587ef(0x12f)]||0x0)*(_0x2b8156[_0x3587ef(0x254)]||0x1),0x0);_0x133391===0x0?(_0x3a13fc[_0x180abf(0x22f)]=_0x3587ef(0x247)+_0x7b74de+_0x180abf(0x184)+_0x46048a,_0x3a13fc[_0x3587ef(0x264)][_0x3587ef(0x24e)]='var(--text3)'):(_0x3a13fc['innerHTML']=_0x3587ef(0x3d3)+_0x133391+_0x180abf(0x1fd)+rupiah(_0x31723f)+_0x3587ef(0x31a)+(_0x133391>0x0?_0x180abf(0x327):''),_0x3a13fc[_0x180abf(0x264)][_0x3587ef(0x24e)]=_0x133391>0x0?'var(--red)':'var(--text3)');}const normText=_0x3011a2=>String(_0x3011a2??'')['trim']()['replace'](/\s+/g,'\x20')[_0x4599b9(0x3af)]();async function findUnpaidPending(_0x2146ed){const _0x28b5ee=_0x557a,_0x25a2f0=_0x557a;try{const _0x24f72e=await getDocs(query(ordersCol,where(_0x28b5ee(0x11f),'==',![])));return _0x24f72e[_0x25a2f0(0x389)]['map'](_0x2a47c5=>({'firestoreId':_0x2a47c5['id'],..._0x2a47c5[_0x25a2f0(0x345)]()}))[_0x28b5ee(0x26e)](_0x2146ed);}catch(_0xefc1af){return console['error'](_0x28b5ee(0x26a),_0xefc1af),[];}}function confirmUnpaidPending(_0x28a6ae,_0x13a6ea){return new Promise(_0x3e1c9e=>{const _0x40018e=_0x557a,_0x2f394a=_0x557a;document[_0x40018e(0x3ca)](_0x40018e(0x1a9))?.[_0x40018e(0x114)]();const _0x2b5f0e=_0x13a6ea['reduce']((_0x6031ba,_0x5cc892)=>_0x6031ba+(_0x5cc892[_0x2f394a(0x12f)]||0x0)*(_0x5cc892[_0x40018e(0x254)]||0x1),0x0),_0x3cb9ad=_0x13a6ea['slice']()[_0x40018e(0x140)]((_0x186fc2,_0x19031e)=>(_0x186fc2['createdAt']||0x0)-(_0x19031e[_0x40018e(0x3e3)]||0x0))[_0x2f394a(0x3c2)](_0xdeae65=>_0x40018e(0x108)+escUtb(_0xdeae65[_0x2f394a(0x3e0)]||'-')+((_0xdeae65['qty']||0x1)>0x1?'\x20x'+_0xdeae65['qty']:'')+'</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22font-size:11px;color:#888\x22>📅\x20'+escUtb(_0xdeae65[_0x2f394a(0x22e)]||'-')+(_0xdeae65[_0x40018e(0x378)]?'\x20·\x20📝\x20'+escUtb(_0xdeae65[_0x2f394a(0x378)]):'')+_0x40018e(0x13e)+rupiah((_0xdeae65[_0x2f394a(0x12f)]||0x0)*(_0xdeae65[_0x40018e(0x254)]||0x1))+_0x2f394a(0x27e))['join'](''),_0x13b794=document['createElement']('div');_0x13b794['id']=_0x40018e(0x1a9),_0x13b794[_0x2f394a(0x264)]['cssText']='position:fixed;inset:0;z-index:100001;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;padding:20px',_0x13b794[_0x2f394a(0x159)]='<div\x20style=\x22background:#fff;border-radius:18px;max-width:380px;width:100%;padding:22px\x2020px\x2018px;box-shadow:0\x2020px\x2050px\x20rgba(0,0,0,.35)\x22>'+_0x2f394a(0x1be)+_0x2f394a(0x20f)+('<div\x20style=\x22font-size:13px;color:#666;text-align:center;margin-bottom:12px\x22><b>'+escUtb(_0x28a6ae)+'</b>\x20masih\x20memiliki\x20<b>'+_0x13a6ea['length']+_0x40018e(0x36e))+(_0x40018e(0x364)+_0x3cb9ad+_0x40018e(0x135))+(_0x2f394a(0x2c2)+rupiah(_0x2b5f0e)+'</span></div>')+_0x40018e(0x38b)+_0x40018e(0x16f)+'<button\x20class=\x22btn\x20btn-primary\x22\x20data-act=\x22ok\x22\x20style=\x22flex:1;justify-content:center\x22>Tetap\x20Lanjutkan</button>'+_0x2f394a(0x135)+_0x2f394a(0x135);const _0x14f0b8=_0x26dccb=>{_0x13b794['remove'](),_0x3e1c9e(_0x26dccb);};_0x13b794['addEventListener'](_0x40018e(0x240),_0x274222=>{const _0x46ddc5=_0x557a,_0x5627e6=_0x557a,_0x4f8bae=_0x274222[_0x46ddc5(0x1ff)]['closest']('[data-act]')?.[_0x46ddc5(0x139)]['act'];if(_0x4f8bae)_0x14f0b8(_0x4f8bae==='ok');else{if(_0x274222['target']===_0x13b794)_0x14f0b8(![]);}}),document[_0x2f394a(0x3b1)][_0x40018e(0x17e)](_0x13b794);if(navigator['vibrate'])try{navigator[_0x40018e(0x2e1)](0x78);}catch(_0x4984e3){}});}window['addOrder']=async function(){const _0x5c00cd=_0x557a,_0x5e1562=_0x557a,_0x4c0b94=document['getElementById']('inBuyer')[_0x5c00cd(0x3a5)][_0x5c00cd(0x1c5)](),_0x582ffc=document[_0x5e1562(0x3ca)]('inItem')[_0x5e1562(0x3a5)][_0x5c00cd(0x1c5)](),_0x7cbbdc=parseFloat(document[_0x5c00cd(0x3ca)](_0x5e1562(0x16d))['value']),_0x4fda13=parseInt(document[_0x5c00cd(0x3ca)](_0x5c00cd(0x1c4))[_0x5c00cd(0x3a5)])||0x1,_0x5071d1=document['getElementById']('inNote')['value'][_0x5c00cd(0x1c5)](),_0x24a04f=document['getElementById']('inItemDate')?.['value']||today();if(!_0x4c0b94||!_0x582ffc||!_0x7cbbdc){showToast(_0x5e1562(0x1f6),'⚠️');return;}const _0x2baf58=document['getElementById']('btnAddOrder');_0x2baf58['disabled']=!![],_0x2baf58['textContent']=_0x5e1562(0x1c8);try{const _0x251138=await findUnpaidPending(_0x2f644b=>normText(_0x2f644b[_0x5c00cd(0x351)])===normText(_0x4c0b94)&&normText(_0x2f644b['note'])===normText(_0x5071d1));if(_0x251138['length']&&!await confirmUnpaidPending(_0x4c0b94,_0x251138))return;_0x2baf58['textContent']=_0x5c00cd(0x19c),setSyncBadge(_0x5c00cd(0x29a)),await addDoc(ordersCol,{'buyer':_0x4c0b94,'item':_0x582ffc,'price':_0x7cbbdc,'qty':_0x4fda13,'note':_0x5071d1,'paid':![],'date':_0x24a04f,'createdAt':Date[_0x5e1562(0x31b)]()}),document['getElementById'](_0x5c00cd(0x2c6))[_0x5c00cd(0x3a5)]='',document['getElementById'](_0x5e1562(0x16d))['value']='',document['getElementById'](_0x5c00cd(0x1c4))['value']='1',document[_0x5e1562(0x3ca)](_0x5c00cd(0x2c8))[_0x5c00cd(0x3a5)]='',showToast(_0x582ffc+_0x5e1562(0x2ff));}catch(_0x18742b){console['error'](_0x18742b),showToast('Gagal\x20menyimpan.\x20Cek\x20koneksi!','❌'),setSyncBadge('err');}finally{_0x2baf58['disabled']=![],_0x2baf58[_0x5c00cd(0x22f)]=_0x5c00cd(0x2f6);}},window[_0x26043e(0x26f)]=async function(_0x1dcd69){const _0x52b3fb=_0x557a,_0x22961c=_0x557a;if(!confirm('Hapus\x20pesanan\x20ini?'))return;setSyncBadge('loading');try{await deleteDoc(doc(db,_0x52b3fb(0x1b6),_0x1dcd69)),showToast(_0x22961c(0x325),_0x52b3fb(0x2fe));}catch(_0x278c3e){showToast(_0x52b3fb(0x21d),'❌'),setSyncBadge(_0x22961c(0x206));}},window['togglePaid']=async function(_0xe88ba0){const _0x3293f8=_0x557a,_0xcc7941=_0x557a,_0x1d66e6=orders[_0x3293f8(0x1aa)](_0x76a5e0=>_0x76a5e0['firestoreId']===_0xe88ba0);if(!_0x1d66e6)return;if(_0x1d66e6[_0x3293f8(0x11f)]){setSyncBadge(_0xcc7941(0x29a));try{const _0x1ed1db=(_0x1d66e6[_0x3293f8(0x12f)]||0x0)*(_0x1d66e6['qty']||0x1);if(_0x1d66e6[_0x3293f8(0x1a7)]){const _0x4d4ec3=(_0x1d66e6[_0x3293f8(0x351)]||'')['toLowerCase'](),_0x1c7145=deposits[_0xcc7941(0x26e)](_0x1397f5=>_0x1397f5[_0x3293f8(0xf9)]&&_0x1397f5[_0xcc7941(0xf9)]['toLowerCase']()===_0x4d4ec3&&(_0x1397f5[_0x3293f8(0x115)]||0x0)>0x0)['sort']((_0x4a6475,_0x41c64f)=>_0x41c64f[_0x3293f8(0x3e3)]-_0x4a6475[_0xcc7941(0x3e3)])[0x0];if(_0x1c7145){const _0x2a1fbd=Math['max'](0x0,(_0x1c7145[_0x3293f8(0x115)]||0x0)-_0x1ed1db);await updateDoc(doc(db,_0x3293f8(0x286),_0x1c7145[_0xcc7941(0x3c7)]),{'usedAmount':_0x2a1fbd});}}await updateDoc(doc(db,'orders',_0xe88ba0),{'paid':![],'paidViaDeposit':![]}),showToast(_0xcc7941(0x2eb)),renderDeposits();}catch(_0x438057){showToast(_0xcc7941(0x23b),'❌'),setSyncBadge(_0xcc7941(0x206));}return;}const _0x36a192=(_0x1d66e6[_0xcc7941(0x351)]||'')[_0xcc7941(0x3af)](),_0x75f028=deposits[_0xcc7941(0x26e)](_0x55d726=>_0x55d726[_0xcc7941(0xf9)]&&_0x55d726['name'][_0x3293f8(0x3af)]()===_0x36a192),_0x55b663=(_0x1d66e6[_0x3293f8(0x12f)]||0x0)*(_0x1d66e6[_0xcc7941(0x254)]||0x1),_0x4d18e9=_0x75f028['reduce']((_0x43d105,_0x54b9e4)=>_0x43d105+getDepositSisaById(_0x54b9e4),0x0);setSyncBadge(_0x3293f8(0x29a));try{if(_0x75f028[_0x3293f8(0x3d2)]>0x0&&_0x4d18e9>0x0){const _0x42516a=confirm('💰\x20'+_0x1d66e6[_0x3293f8(0x351)]+_0xcc7941(0x338)+('Sisa\x20deposit:\x20'+rupiah(_0x4d18e9)+'\x0a')+(_0xcc7941(0x1f3)+rupiah(_0x55b663)+'\x0a\x0a')+_0xcc7941(0x36d)+_0xcc7941(0x18f));if(_0x42516a){if(_0x4d18e9<_0x55b663){const _0x36507a=_0x55b663-_0x4d18e9,_0x3c771e=confirm('⚠️\x20Deposit\x20tidak\x20cukup!\x0a'+('Sisa\x20deposit:\x20'+rupiah(_0x4d18e9)+'\x0a')+(_0xcc7941(0x359)+rupiah(_0x36507a)+'\x0a\x0a')+_0x3293f8(0x3aa));if(!_0x3c771e){setSyncBadge('ok');return;}}let _0x553300=_0x55b663;const _0x1c282c=_0x75f028['filter'](_0x947f89=>getDepositSisaById(_0x947f89)>0x0)[_0x3293f8(0x140)]((_0x3cf99e,_0x30ba13)=>_0x3cf99e['createdAt']-_0x30ba13['createdAt']),_0x44fc1c=[];for(const _0x40d8d1 of _0x1c282c){if(_0x553300<=0x0)break;const _0x4ebd3a=getDepositSisaById(_0x40d8d1),_0x4c7102=Math[_0x3293f8(0x28e)](_0x4ebd3a,_0x553300),_0xe48964=(_0x40d8d1['usedAmount']||0x0)+_0x4c7102;_0x44fc1c['push'](updateDoc(doc(db,'deposits',_0x40d8d1['firestoreId']),{'usedAmount':_0xe48964})),_0x553300-=_0x4c7102;}await Promise[_0x3293f8(0x362)](_0x44fc1c),await updateDoc(doc(db,_0xcc7941(0x1b6),_0xe88ba0),{'paid':!![],'paidViaDeposit':!![]});const _0x94639e=Math[_0x3293f8(0x21e)](0x0,_0x4d18e9-_0x55b663);showToast(_0xcc7941(0x150)+rupiah(_0x94639e)),renderDeposits();return;}}await updateDoc(doc(db,_0xcc7941(0x1b6),_0xe88ba0),{'paid':!![],'paidViaDeposit':![]}),showToast('Ditandai\x20sudah\x20bayar\x20✓');}catch(_0x39e1e9){showToast(_0xcc7941(0x23b),'❌'),setSyncBadge(_0xcc7941(0x206));}},window[_0x4599b9(0x253)]=function(_0x33d131){const _0x5ada1d=_0x557a,_0x3b0fd3=_0x557a;pesananSortField===_0x33d131?pesananSortMode=pesananSortMode==='asc'?'desc':'asc':(pesananSortField=_0x33d131,pesananSortMode=_0x5ada1d(0x1f0)),updatePesananSortBtn(),window[_0x3b0fd3(0x3a1)]();};function updatePesananSortBtn(){const _0x21b1ed=_0x557a,_0x1172c0=_0x557a,_0x385f2d=document[_0x21b1ed(0x3ca)]('pesananSortBuyerBtn'),_0x4882ce=document['getElementById']('pesananSortItemBtn');if(!_0x385f2d||!_0x4882ce)return;const _0x8a8de5=pesananSortMode===_0x1172c0(0x1f0)?'↑Z':'↓A',_0x5e69fb=pesananSortMode==='asc'?'A':'Z';_0x385f2d['classList']['toggle'](_0x1172c0(0x38a),pesananSortField==='buyer'),_0x4882ce[_0x21b1ed(0x1d5)][_0x21b1ed(0x29f)]('active',pesananSortField===_0x1172c0(0x3e0)),_0x385f2d[_0x21b1ed(0x22f)]=pesananSortField===_0x1172c0(0x351)?_0x21b1ed(0x1e9)+(pesananSortMode===_0x1172c0(0x1f0)?_0x21b1ed(0x23e):'Z↓A'):'👤\x20Pembeli',_0x4882ce[_0x21b1ed(0x22f)]=pesananSortField===_0x1172c0(0x3e0)?_0x21b1ed(0x18e)+(pesananSortMode===_0x1172c0(0x1f0)?'A↑Z':_0x1172c0(0x1a5)):_0x21b1ed(0x1ad);}window[_0x26043e(0x3ac)]=function(){const _0x4e33f0=_0x557a,_0x15e293=_0x557a;tagihanSortMode=tagihanSortMode==='asc'?_0x4e33f0(0x2fd):'asc',updateTagihanSortBtn(),window[_0x4e33f0(0x2ed)]();},window[_0x4599b9(0x395)]=function(){const _0x25285a=_0x557a,_0x3a9b59=_0x557a,_0x474eed=document['getElementById'](_0x25285a(0x1c1));_0x474eed&&(tagihanSortField=_0x474eed['value'],tagihanSortMode=_0x3a9b59(0x1f0)),updateTagihanSortBtn(),window[_0x3a9b59(0x2ed)]();};function updateTagihanSortBtn(){const _0x76bd45=_0x557a,_0x5919ec=_0x557a,_0x3d014a=document[_0x76bd45(0x3ca)](_0x76bd45(0x15a));if(!_0x3d014a)return;const _0xdbea3d={'name':tagihanSortMode===_0x5919ec(0x1f0)?_0x5919ec(0x23e):_0x5919ec(0x1a5),'total':tagihanSortMode==='asc'?_0x76bd45(0x38c):_0x76bd45(0x2ec),'unpaid':tagihanSortMode==='asc'?'⏳↑':'⏳↓','count':tagihanSortMode==='asc'?'#↑':'#↓'};_0x3d014a[_0x5919ec(0x22f)]=_0xdbea3d[tagihanSortField]||(tagihanSortMode==='asc'?'A↑Z':_0x5919ec(0x1a5));}window['toggleRingSummarySort']=function(){const _0x12f42d=_0x557a,_0x3a8ba1=_0x557a;ringSortMode=ringSortMode===_0x12f42d(0x1f0)?_0x3a8ba1(0x2fd):'asc';const _0x39ba4a=document['getElementById'](_0x3a8ba1(0x14c));_0x39ba4a&&(_0x39ba4a['textContent']=ringSortMode==='asc'?_0x3a8ba1(0x23e):_0x3a8ba1(0x1a5)),renderSummary();},window['renderOrders']=function renderOrders(){const _0x192057=_0x557a,_0x21d74f=_0x557a,_0x174082=document['getElementById']('filterBuyer'),_0x4255bc=document[_0x192057(0x3ca)]('filterStatus'),_0x41c4a0=_0x174082?_0x174082['value']['toLowerCase']()['trim']():'',_0x39e29a=_0x4255bc?_0x4255bc['value']:'',_0x4bfe82=getFilterDates(pesananDateMode,_0x21d74f(0xf8),_0x21d74f(0x305));let _0x19ecb9=filterByDateRange(orders,_0x4bfe82);_0x41c4a0&&(_0x19ecb9=_0x19ecb9[_0x21d74f(0x26e)](_0x338bcb=>(_0x338bcb['buyer']||'')[_0x21d74f(0x3af)]()[_0x21d74f(0x35c)](_0x41c4a0)));if(_0x39e29a===_0x192057(0x11f))_0x19ecb9=_0x19ecb9['filter'](_0x2e2ed8=>_0x2e2ed8[_0x21d74f(0x11f)]);if(_0x39e29a===_0x21d74f(0x1b0))_0x19ecb9=_0x19ecb9['filter'](_0x285c5f=>!_0x285c5f['paid']);_0x19ecb9=_0x19ecb9[_0x21d74f(0x2d7)]()[_0x21d74f(0x140)]((_0x3141d5,_0x432b24)=>{const _0x551326=_0x557a,_0x327f9a=_0x557a,_0x5711f4=pesananSortField==='item'?_0x3141d5[_0x551326(0x3e0)]||'':_0x3141d5[_0x327f9a(0x351)]||'',_0x17a9f6=pesananSortField===_0x327f9a(0x3e0)?_0x432b24[_0x551326(0x3e0)]||'':_0x432b24[_0x551326(0x351)]||'',_0xdccf66=_0x5711f4[_0x327f9a(0x3af)](),_0x1bb72f=_0x17a9f6['toLowerCase']();if(_0xdccf66!==_0x1bb72f)return pesananSortMode===_0x327f9a(0x1f0)?_0xdccf66[_0x551326(0x26b)](_0x1bb72f,'id'):_0x1bb72f[_0x551326(0x26b)](_0xdccf66,'id');return(_0x432b24['createdAt']||0x0)-(_0x3141d5[_0x327f9a(0x3e3)]||0x0);}),document[_0x21d74f(0x3ca)](_0x192057(0x236))[_0x192057(0x22f)]=_0x19ecb9['length']+_0x192057(0x2f8);const _0x24e798=document['getElementById']('pesananFilterBadge');if(_0x24e798)_0x24e798['style']['display']=pesananDateMode!=='today'||_0x41c4a0||_0x39e29a?_0x192057(0x3a3):_0x21d74f(0x24c);const _0x37e044=document['getElementById'](_0x192057(0x2ee));if(!_0x37e044)return;if(_0x19ecb9['length']===0x0){const _0x46e056=_0x41c4a0||_0x39e29a||pesananDateMode!==_0x192057(0x238)?_0x192057(0x270):'Belum\x20ada\x20pesanan\x20hari\x20ini';_0x37e044[_0x21d74f(0x159)]='<div\x20class=\x22empty-state\x22><div\x20class=\x22empty-icon\x22>🍱</div><div\x20class=\x22empty-text\x22>'+_0x46e056+'</div></div>';return;}_0x37e044[_0x21d74f(0x159)]=_0x19ecb9[_0x192057(0x3c2)](_0x2f7319=>{const _0x1edfe4=_0x557a,_0x1fffe7=_0x557a,_0x245e29=deposits['some'](_0xe37435=>_0xe37435['name']&&_0xe37435[_0x1edfe4(0xf9)]['toLowerCase']()===(_0x2f7319[_0x1fffe7(0x351)]||'')['toLowerCase']()),_0x19002b=_0x2f7319[_0x1fffe7(0x1a7)]?_0x1fffe7(0x32e):_0x245e29&&!_0x2f7319['paid']?'<span\x20class=\x22badge\x20badge-deposit-used\x22\x20title=\x22Punya\x20deposit\x22>💳</span>':'',_0x47ef4c=document[_0x1fffe7(0x3ca)]('deleteDateFrom')?.['value'],_0x1113a3=document['getElementById']('deleteDateTo')?.[_0x1edfe4(0x3a5)],_0x95bdfd=_0x47ef4c&&_0x1113a3&&_0x2f7319[_0x1edfe4(0x22e)]>=_0x47ef4c&&_0x2f7319['date']<=_0x1113a3;return _0x1fffe7(0x22b)+(_0x2f7319['paid']?'paid':'')+'\x20'+(_0x95bdfd?'pending-delete':'')+_0x1edfe4(0x308)+escUtb(_0x2f7319[_0x1fffe7(0x3e0)]||'-')+'\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20class=\x22badge\x20'+(_0x2f7319['paid']?_0x1edfe4(0x2cf):_0x1edfe4(0x1f8))+'\x22>'+(_0x2f7319[_0x1edfe4(0x11f)]?_0x1edfe4(0x340):_0x1fffe7(0x298))+_0x1edfe4(0x249)+_0x19002b+_0x1edfe4(0x2a0)+(_0x95bdfd?_0x1edfe4(0x1a1):'')+_0x1fffe7(0x3d6)+escUtb(_0x2f7319[_0x1edfe4(0x351)]||'-')+(_0x2f7319['qty']>0x1?'\x20·\x20x'+_0x2f7319['qty']:'')+'</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20'+(_0x2f7319[_0x1edfe4(0x378)]?_0x1edfe4(0x257)+escUtb(_0x2f7319[_0x1edfe4(0x378)])+_0x1fffe7(0x135):'')+'\x0a\x20\x20\x20\x20\x20\x20\x20\x20'+(pesananDateMode!==_0x1edfe4(0x238)?'<div\x20class=\x22order-item-date\x22>📅\x20'+(_0x2f7319['date']||'-')+'</div>':'')+_0x1fffe7(0x224)+(_0x2f7319['paid']?_0x1edfe4(0x2ce):'btn-success')+_0x1fffe7(0x336)+_0x2f7319['firestoreId']+'\x27)\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20'+(_0x2f7319[_0x1fffe7(0x11f)]?_0x1edfe4(0x373):deposits['some'](_0x158ba9=>_0x158ba9[_0x1edfe4(0xf9)]&&_0x158ba9[_0x1edfe4(0xf9)]['toLowerCase']()===(_0x2f7319[_0x1edfe4(0x351)]||'')[_0x1edfe4(0x3af)]())?'💰\x20Tandai\x20Lunas':'✓\x20Tandai\x20Lunas')+'\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</button>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<button\x20class=\x22btn\x20btn-sm\x20btn-danger\x22\x20onclick=\x22deleteOrder(\x27'+_0x2f7319['firestoreId']+_0x1fffe7(0x30f)+rupiah((_0x2f7319[_0x1edfe4(0x12f)]||0x0)*(_0x2f7319['qty']||0x1))+'</div>\x0a\x20\x20\x20\x20</div>';})[_0x192057(0x27b)](''),updateDeleteDateInfo();},window['setInputMode']=function(_0x252d57){const _0x4fce12=_0x557a,_0x1b9dfb=_0x557a,_0x331e12=_0x252d57===_0x4fce12(0x1c9);document[_0x4fce12(0x3ca)](_0x1b9dfb(0x33e))[_0x1b9dfb(0x264)][_0x4fce12(0x218)]=_0x331e12?'block':_0x1b9dfb(0x24c),document['getElementById'](_0x4fce12(0x112))[_0x1b9dfb(0x264)]['display']=_0x331e12?'none':_0x1b9dfb(0x25d),document['getElementById']('btnModeManual')[_0x4fce12(0x264)][_0x4fce12(0x279)]=_0x331e12?_0x1b9dfb(0x386):'font-size:12px;padding:6px\x2010px',document['getElementById']('btnModeBulk')[_0x4fce12(0x264)][_0x4fce12(0x279)]=!_0x331e12?'font-size:12px;padding:6px\x2010px;background:var(--brand);color:white;border-color:var(--brand)':_0x4fce12(0x13d);if(!_0x331e12){document[_0x4fce12(0x3ca)](_0x1b9dfb(0x382))['style'][_0x4fce12(0x218)]=_0x4fce12(0x24c);const _0x37c9f7=document[_0x1b9dfb(0x3ca)](_0x4fce12(0x282));if(_0x37c9f7&&!_0x37c9f7['value'])_0x37c9f7[_0x4fce12(0x3a5)]=today();}else{const _0x49484c=document[_0x4fce12(0x3ca)](_0x4fce12(0x141));if(_0x49484c&&!_0x49484c[_0x1b9dfb(0x3a5)])_0x49484c[_0x1b9dfb(0x3a5)]=today();}};function parseBulkLine(_0x20a807){const _0x2a707b=_0x557a,_0x51ef84=_0x557a,_0x59481d=_0x20a807[_0x2a707b(0x1c5)]();if(!_0x59481d)return null;const _0x5753f0=_0x59481d[_0x51ef84(0x246)](/\s*-\s*/);if(_0x5753f0[_0x2a707b(0x3d2)]<0x3)return{'error':'Format\x20salah:\x20\x22'+_0x59481d+'\x22'};const _0x52df6a=_0x5753f0[_0x5753f0['length']-0x1][_0x51ef84(0x1c5)](),_0x38150f=_0x5753f0[_0x5753f0[_0x2a707b(0x3d2)]-0x2]['trim'](),_0x154652=_0x5753f0['slice'](0x0,_0x5753f0[_0x51ef84(0x3d2)]-0x2)[_0x2a707b(0x27b)](_0x51ef84(0x144))['trim']();if(!_0x154652)return{'error':_0x51ef84(0x358)+_0x59481d+'\x22'};if(!_0x52df6a)return{'error':'Nama\x20pembeli\x20kosong:\x20\x22'+_0x59481d+'\x22'};const _0x59b67e=_0x38150f[_0x51ef84(0x30a)](/[Rp\s\.]/g,'')[_0x2a707b(0x30a)](',','.'),_0xabc8d=parseFloat(_0x59b67e);if(isNaN(_0xabc8d)||_0xabc8d<=0x0)return{'error':_0x2a707b(0x265)+_0x38150f+'\x22'};return{'item':_0x154652,'price':_0xabc8d,'buyer':_0x52df6a,'raw':_0x59481d};}window['previewBulk']=function(){const _0x350114=_0x557a,_0x5e290b=_0x557a,_0x5e73b2=document['getElementById']('bulkInput')[_0x350114(0x3a5)]['split']('\x0a')[_0x5e290b(0x26e)](_0x3f2959=>_0x3f2959[_0x350114(0x1c5)]());if(!_0x5e73b2[_0x350114(0x3d2)]){showToast('Input\x20masih\x20kosong!','⚠️');return;}const _0x28afa6=_0x5e73b2['map'](parseBulkLine)[_0x5e290b(0x26e)](Boolean),_0x485aa3=_0x28afa6['filter'](_0x140f2e=>!_0x140f2e[_0x350114(0x212)]),_0x2b4564=_0x28afa6[_0x5e290b(0x26e)](_0x630719=>_0x630719[_0x350114(0x212)]);let _0x39065a=_0x5e290b(0x263)+_0x485aa3[_0x5e290b(0x3d2)]+'\x20valid</span>'+(_0x2b4564['length']>0x0?'\x20·\x20<span\x20style=\x22color:var(--red)\x22>'+_0x2b4564[_0x350114(0x3d2)]+_0x5e290b(0x32c):'')+'\x0a\x20\x20</div>';_0x28afa6[_0x350114(0x205)](_0x50a8c4=>{const _0x162bb7=_0x557a,_0x1c18b2=_0x557a;_0x50a8c4['error']?_0x39065a+='<div\x20class=\x22bulk-row\x20invalid\x22><div\x20class=\x22bulk-row-info\x22><div\x20class=\x22bulk-row-name\x22>⚠️\x20Error</div><div\x20class=\x22bulk-row-buyer\x22>'+_0x50a8c4['error']+_0x162bb7(0x1fe):_0x39065a+=_0x1c18b2(0x17d)+_0x50a8c4['item']+'</div><div\x20class=\x22bulk-row-buyer\x22>👤\x20'+_0x50a8c4[_0x1c18b2(0x351)]+'</div></div><div\x20class=\x22bulk-row-price\x22>'+rupiah(_0x50a8c4[_0x162bb7(0x12f)])+_0x1c18b2(0x3c8);});const _0x47e0ff=document[_0x350114(0x3ca)]('bulkPreview');_0x47e0ff[_0x350114(0x159)]=_0x39065a,_0x47e0ff['style'][_0x350114(0x218)]=_0x5e290b(0x25d);},window[_0x4599b9(0x2de)]=async function(){const _0x347490=_0x557a,_0x44e984=_0x557a,_0x3bd3b2=document[_0x347490(0x3ca)]('bulkInput')['value'][_0x347490(0x246)]('\x0a')['filter'](_0x1fbf62=>_0x1fbf62['trim']());if(!_0x3bd3b2['length']){showToast('Input\x20masih\x20kosong!','⚠️');return;}const _0x1c90e3=_0x3bd3b2[_0x347490(0x3c2)](parseBulkLine)['filter'](Boolean),_0x5f436e=_0x1c90e3[_0x347490(0x26e)](_0x35e3da=>!_0x35e3da[_0x347490(0x212)]),_0x450d5d=_0x1c90e3['filter'](_0x2f0e5b=>_0x2f0e5b[_0x347490(0x212)]);if(!_0x5f436e['length']){showToast('Tidak\x20ada\x20data\x20valid!','⚠️');return;}if(_0x450d5d[_0x347490(0x3d2)]>0x0){if(!confirm(_0x450d5d['length']+'\x20baris\x20punya\x20format\x20salah\x20dan\x20akan\x20dilewati.\x20Lanjut\x20masukkan\x20'+_0x5f436e[_0x44e984(0x3d2)]+_0x347490(0x2b0)))return;}const _0x392385=document['getElementById']('bulkDate')?.[_0x44e984(0x3a5)]||today(),_0x6b6e8b=document['getElementById'](_0x44e984(0x19e));_0x6b6e8b[_0x44e984(0x1a4)]=!![],_0x6b6e8b['textContent']=_0x347490(0x19c),setSyncBadge(_0x347490(0x29a));try{const _0x22970c=Date[_0x44e984(0x31b)]();await Promise[_0x44e984(0x362)](_0x5f436e[_0x347490(0x3c2)]((_0x3ba8b5,_0x25261c)=>addDoc(ordersCol,{'buyer':_0x3ba8b5[_0x44e984(0x351)],'item':_0x3ba8b5[_0x347490(0x3e0)],'price':_0x3ba8b5[_0x347490(0x12f)],'qty':0x1,'note':'','paid':![],'date':_0x392385,'createdAt':_0x22970c+_0x25261c}))),document[_0x347490(0x3ca)](_0x44e984(0x3b9))[_0x347490(0x3a5)]='',document[_0x347490(0x3ca)]('bulkPreview')['style']['display']='none',document[_0x347490(0x3ca)]('bulkDate')[_0x347490(0x3a5)]=today(),showToast(_0x5f436e[_0x44e984(0x3d2)]+_0x347490(0x1ac));}catch(_0x5bb183){showToast('Gagal\x20menyimpan\x20bulk!','❌'),setSyncBadge('err');}finally{_0x6b6e8b['disabled']=![],_0x6b6e8b['textContent']=_0x44e984(0x30e);}},window[_0x26043e(0x227)]=function(_0x2af680){const _0x52556f=_0x557a,_0x147765=_0x557a,_0x218817=_0x2af680==='manual';document['getElementById']('antrianFormManual')[_0x52556f(0x264)]['display']=_0x218817?'block':_0x52556f(0x24c),document['getElementById'](_0x52556f(0x161))[_0x147765(0x264)]['display']=_0x218817?_0x147765(0x24c):_0x147765(0x25d),document['getElementById'](_0x52556f(0x26c))['style']['cssText']=_0x218817?_0x147765(0x386):'font-size:12px;padding:6px\x2010px',document[_0x52556f(0x3ca)](_0x147765(0x2b4))['style'][_0x147765(0x279)]=!_0x218817?'font-size:12px;padding:6px\x2010px;background:var(--brand);color:white;border-color:var(--brand)':_0x147765(0x13d);if(!_0x218817){document['getElementById'](_0x52556f(0x2a9))['style'][_0x52556f(0x218)]='none';const _0x4c42c3=document[_0x52556f(0x3ca)](_0x147765(0x1b9));if(_0x4c42c3&&!_0x4c42c3['value'])_0x4c42c3['value']=today();}else{const _0x2a892d=document[_0x52556f(0x3ca)](_0x52556f(0x13c));if(_0x2a892d&&!_0x2a892d['value'])_0x2a892d[_0x147765(0x3a5)]=today();}},window['addAntrian']=async function(){const _0x417f28=_0x557a,_0x3e3425=_0x557a,_0x5b7d0c=document[_0x417f28(0x3ca)]('antrianItem')[_0x3e3425(0x3a5)][_0x3e3425(0x1c5)](),_0x2fc0f7=parseFloat(document['getElementById'](_0x3e3425(0x337))[_0x417f28(0x3a5)]),_0x2a818c=parseInt(document['getElementById'](_0x3e3425(0x121))[_0x3e3425(0x3a5)])||0x1,_0x130fba=document[_0x3e3425(0x3ca)]('antrianNote')[_0x417f28(0x3a5)][_0x3e3425(0x1c5)](),_0x108021=document['getElementById']('antrianItemDate')?.[_0x417f28(0x3a5)]||today();if(!_0x5b7d0c||!_0x2fc0f7){showToast(_0x417f28(0x17b),'⚠️');return;}const _0x728735=document[_0x417f28(0x3ca)](_0x3e3425(0x1c7));_0x728735['disabled']=!![],_0x728735['textContent']=_0x417f28(0x19c),setSyncBadge('loading');try{await addDoc(antrianCol,{'item':_0x5b7d0c,'price':_0x2fc0f7,'qty':_0x2a818c,'note':_0x130fba,'buyer':'','date':_0x108021,'sent':![],'claimedBy':null,'createdAt':Date[_0x417f28(0x31b)]()}),document['getElementById']('antrianItem')['value']='',document[_0x417f28(0x3ca)](_0x417f28(0x337))[_0x417f28(0x3a5)]='',document[_0x3e3425(0x3ca)](_0x417f28(0x121))[_0x3e3425(0x3a5)]='1',document['getElementById'](_0x3e3425(0x2e7))['value']='',showToast(_0x5b7d0c+'\x20ditambahkan\x20ke\x20antrian!'),setSyncBadge('ok');}catch(_0x3bfc86){showToast(_0x3e3425(0x18a),'❌'),setSyncBadge(_0x417f28(0x206));}finally{_0x728735[_0x417f28(0x1a4)]=![],_0x728735[_0x3e3425(0x22f)]=_0x3e3425(0x289);}};function parseAntrianBulkLine(_0x2e2b80){const _0x5afe5a=_0x557a,_0x4a6489=_0x557a,_0x4d5b63=_0x2e2b80[_0x5afe5a(0x1c5)]();if(!_0x4d5b63)return null;const _0x2cfb44=_0x4d5b63[_0x5afe5a(0x246)](/\s*-\s*/);if(_0x2cfb44[_0x4a6489(0x3d2)]<0x2)return{'error':_0x4a6489(0x27d)+_0x4d5b63+'\x22'};let _0x5d02ec,_0x4d4a01,_0x33a18b='';if(_0x2cfb44['length']===0x2)_0x5d02ec=_0x2cfb44[0x0]['trim'](),_0x4d4a01=_0x2cfb44[0x1]['trim']();else{const _0x2ca195=_0x2cfb44[_0x2cfb44['length']-0x1][_0x4a6489(0x1c5)](),_0x45b63e=_0x2cfb44[_0x2cfb44[_0x5afe5a(0x3d2)]-0x2][_0x5afe5a(0x1c5)](),_0x879c30=parseFloat(_0x45b63e['replace'](/[Rp\s\.]/g,'')[_0x5afe5a(0x30a)](',','.'));!isNaN(_0x879c30)&&_0x879c30>0x0?(_0x33a18b=_0x2ca195,_0x4d4a01=_0x45b63e,_0x5d02ec=_0x2cfb44[_0x4a6489(0x2d7)](0x0,_0x2cfb44[_0x4a6489(0x3d2)]-0x2)[_0x4a6489(0x27b)](_0x4a6489(0x144))[_0x4a6489(0x1c5)]()):(_0x4d4a01=_0x2ca195,_0x5d02ec=_0x2cfb44[_0x5afe5a(0x2d7)](0x0,_0x2cfb44['length']-0x1)['join'](_0x5afe5a(0x144))[_0x4a6489(0x1c5)]());}if(!_0x5d02ec)return{'error':_0x5afe5a(0x358)+_0x4d5b63+'\x22'};const _0x40191e=_0x4d4a01[_0x5afe5a(0x30a)](/[Rp\s\.]/g,'')[_0x5afe5a(0x30a)](',','.'),_0x108f22=parseFloat(_0x40191e);if(isNaN(_0x108f22)||_0x108f22<=0x0)return{'error':_0x5afe5a(0x265)+_0x4d4a01+'\x22'};return{'item':_0x5d02ec,'price':_0x108f22,'buyer':_0x33a18b,'raw':_0x4d5b63};}window[_0x26043e(0x1b7)]=function(){const _0x436617=_0x557a,_0x13a4fc=_0x557a,_0x4d5a7e=document['getElementById']('antrianBulkInput')[_0x436617(0x3a5)][_0x436617(0x246)]('\x0a')['filter'](_0xb9554f=>_0xb9554f['trim']());if(!_0x4d5a7e[_0x436617(0x3d2)]){showToast(_0x13a4fc(0x39b),'⚠️');return;}const _0x824a38=_0x4d5a7e[_0x436617(0x3c2)](parseAntrianBulkLine)[_0x13a4fc(0x26e)](Boolean),_0x1f5abe=_0x824a38[_0x436617(0x26e)](_0x1aa667=>!_0x1aa667[_0x436617(0x212)]),_0xbcad5c=_0x824a38[_0x436617(0x26e)](_0x28bf8c=>_0x28bf8c['error']);let _0x54a669=_0x436617(0x256)+_0x1f5abe[_0x436617(0x3d2)]+'\x20valid</span>'+(_0xbcad5c[_0x13a4fc(0x3d2)]>0x0?_0x436617(0x2c0)+_0xbcad5c[_0x13a4fc(0x3d2)]+'\x20error</span>':'')+_0x13a4fc(0x135);_0x824a38[_0x436617(0x205)](_0x185063=>{const _0x9d4a06=_0x557a,_0x2eff30=_0x557a;_0x185063['error']?_0x54a669+=_0x9d4a06(0x105)+_0x185063[_0x2eff30(0x212)]+'</div></div></div>':_0x54a669+='<div\x20class=\x22bulk-row\x20valid\x22><div\x20class=\x22bulk-row-info\x22><div\x20class=\x22bulk-row-name\x22>'+_0x185063[_0x9d4a06(0x3e0)]+'</div><div\x20class=\x22bulk-row-buyer\x22>'+(_0x185063[_0x9d4a06(0x351)]?_0x9d4a06(0x25a)+_0x185063[_0x9d4a06(0x351)]:_0x2eff30(0x3b2))+_0x9d4a06(0x24d)+rupiah(_0x185063['price'])+_0x9d4a06(0x3c8);});const _0x5124b3=document['getElementById'](_0x13a4fc(0x2a9));_0x5124b3[_0x13a4fc(0x159)]=_0x54a669,_0x5124b3[_0x13a4fc(0x264)]['display']='block';},window[_0x4599b9(0x34c)]=async function(){const _0x5db908=_0x557a,_0x14189b=_0x557a,_0x35303a=document[_0x5db908(0x3ca)](_0x5db908(0x188))[_0x5db908(0x3a5)][_0x5db908(0x246)]('\x0a')[_0x5db908(0x26e)](_0x4f71b9=>_0x4f71b9[_0x5db908(0x1c5)]());if(!_0x35303a[_0x5db908(0x3d2)]){showToast(_0x5db908(0x39b),'⚠️');return;}const _0x51e5e3=_0x35303a[_0x5db908(0x3c2)](parseAntrianBulkLine)[_0x14189b(0x26e)](Boolean),_0x5258e2=_0x51e5e3['filter'](_0x10b790=>!_0x10b790['error']),_0x977fcd=_0x51e5e3[_0x14189b(0x26e)](_0x28ce52=>_0x28ce52[_0x5db908(0x212)]);if(!_0x5258e2['length']){showToast(_0x5db908(0x313),'⚠️');return;}if(_0x977fcd[_0x5db908(0x3d2)]>0x0&&!confirm(_0x977fcd[_0x14189b(0x3d2)]+_0x5db908(0x2e0)+_0x5258e2[_0x5db908(0x3d2)]+_0x14189b(0x33a)))return;const _0x47acfc=document['getElementById']('antrianBulkDate')?.['value']||today(),_0x18c425=document[_0x14189b(0x3ca)]('btnSubmitAntrianBulk');_0x18c425[_0x5db908(0x1a4)]=!![],_0x18c425['textContent']=_0x14189b(0x19c),setSyncBadge(_0x14189b(0x29a));try{const _0x54fc74=Date[_0x5db908(0x31b)]();await Promise['all'](_0x5258e2['map']((_0x1c202a,_0x3421d6)=>addDoc(antrianCol,{'item':_0x1c202a['item'],'price':_0x1c202a[_0x5db908(0x12f)],'qty':0x1,'note':'','buyer':_0x1c202a['buyer']||'','date':_0x47acfc,'sent':!!_0x1c202a['buyer'],'claimedBy':_0x1c202a['buyer']||null,'createdAt':_0x54fc74+_0x3421d6,'sentAt':_0x1c202a[_0x5db908(0x351)]?_0x54fc74+_0x3421d6:null})));const _0x3a77e9=_0x5258e2[_0x5db908(0x26e)](_0x3de507=>_0x3de507['buyer']);_0x3a77e9[_0x5db908(0x3d2)]&&await Promise[_0x5db908(0x362)](_0x3a77e9['map']((_0x3fbfca,_0x34c6f8)=>addDoc(ordersCol,{'buyer':_0x3fbfca[_0x5db908(0x351)],'item':_0x3fbfca['item'],'price':_0x3fbfca['price'],'qty':0x1,'note':'','paid':![],'date':_0x47acfc,'createdAt':_0x54fc74+_0x34c6f8}))),document[_0x5db908(0x3ca)]('antrianBulkInput')[_0x5db908(0x3a5)]='',document[_0x5db908(0x3ca)](_0x5db908(0x2a9))['style'][_0x5db908(0x218)]='none',document[_0x5db908(0x3ca)](_0x14189b(0x1b9))['value']=today(),showToast(_0x5258e2[_0x5db908(0x3d2)]+_0x5db908(0x1f2)),setSyncBadge('ok');}catch(_0x38ca4e){showToast(_0x5db908(0x168),'❌'),setSyncBadge('err');}finally{_0x18c425['disabled']=![],_0x18c425[_0x5db908(0x22f)]='📥\x20Masukkan\x20Semua';}},window[_0x4599b9(0x1a6)]=async function(_0x48f318){const _0x580c1c=_0x557a,_0x1146e5=_0x557a,_0x1a2937=document[_0x580c1c(0x3ca)](_0x1146e5(0x391)+_0x48f318),_0x449fef=_0x1a2937?_0x1a2937['value']['trim']():'';if(!_0x449fef){showToast(_0x580c1c(0x3da),'⚠️'),_0x1a2937&&_0x1a2937['focus']();return;}const _0x70e2c7=antrian['find'](_0x5b6e63=>_0x5b6e63[_0x1146e5(0x3c7)]===_0x48f318);if(!_0x70e2c7)return;setSyncBadge('loading');try{const _0x5677a2=await callApi(_0x580c1c(0x137),{'id':_0x48f318,'buyer':_0x449fef,'today':today()});if(!_0x5677a2['ok']){showToast(_0x5677a2[_0x1146e5(0x32b)]===_0x1146e5(0x14b)?'Item\x20ini\x20sudah\x20terkirim\x20(mungkin\x20sudah\x20dipesan\x20lewat\x20UTB)':_0x1146e5(0x162),'⚠️'),setSyncBadge('ok');return;}showToast(_0x70e2c7[_0x580c1c(0x3e0)]+_0x1146e5(0x34b)+_0x449fef+'\x20dikirim\x20ke\x20Pesanan!\x20✓'),setSyncBadge('ok');}catch(_0x26e121){showToast('Gagal\x20kirim!','❌'),setSyncBadge(_0x580c1c(0x206));}},window[_0x4599b9(0x2db)]=async function(_0x29da6a){const _0x126807=_0x557a,_0x324ee5=_0x557a;if(!confirm('Hapus\x20item\x20antrian\x20ini?'))return;setSyncBadge(_0x126807(0x29a));try{await deleteDoc(doc(db,'antrian',_0x29da6a)),showToast('Item\x20antrian\x20dihapus','🗑️'),setSyncBadge('ok');}catch(_0x4fd70a){showToast(_0x126807(0x21d),'❌'),setSyncBadge(_0x324ee5(0x206));}},window[_0x4599b9(0x1eb)]=async function(){const _0x3ca5b1=_0x557a,_0x304759=_0x557a,_0x16c053=antrian[_0x3ca5b1(0x26e)](_0x35a218=>_0x35a218[_0x3ca5b1(0x14b)]);if(!_0x16c053['length']){showToast(_0x304759(0x1a8),'ℹ️');return;}if(!confirm('Hapus\x20'+_0x16c053[_0x3ca5b1(0x3d2)]+'\x20item\x20yang\x20sudah\x20terkirim\x20ke\x20Pesanan?'))return;setSyncBadge(_0x304759(0x29a));try{await Promise[_0x304759(0x362)](_0x16c053['map'](_0x5d477b=>deleteDoc(doc(db,_0x304759(0x226),_0x5d477b['firestoreId'])))),showToast(_0x16c053[_0x304759(0x3d2)]+_0x304759(0x202)),setSyncBadge('ok');}catch(_0x32fc30){showToast(_0x3ca5b1(0x22d),'❌'),setSyncBadge('err');}};function renderAntrian(){const _0x2f88e5=_0x557a,_0x509c2d=_0x557a,_0x24a4cc=document['getElementById'](_0x2f88e5(0x3d4)),_0x4c0f4c=document[_0x509c2d(0x3ca)]('antrianCount'),_0x31b030=document[_0x509c2d(0x3ca)](_0x2f88e5(0x3b4));if(!_0x24a4cc)return;const _0xa4071b=getFilterDates(antrianDateMode,_0x2f88e5(0x20a),_0x2f88e5(0x210)),_0x1c4b10=filterByDateRange(antrian,_0xa4071b),_0x489509=_0x1c4b10[_0x2f88e5(0x26e)](_0x29be3f=>!_0x29be3f[_0x2f88e5(0x14b)]),_0x5d8b65=_0x1c4b10['filter'](_0x2ffd50=>_0x2ffd50[_0x2f88e5(0x14b)]);if(_0x4c0f4c)_0x4c0f4c[_0x2f88e5(0x22f)]=_0x489509['length']+_0x2f88e5(0x2f8);if(_0x31b030)_0x31b030['style'][_0x2f88e5(0x218)]=_0x5d8b65[_0x2f88e5(0x3d2)]?'inline-flex':'none';if(!_0x1c4b10[_0x2f88e5(0x3d2)]){const _0x16fba2=antrianDateMode!==_0x2f88e5(0x238)?_0x509c2d(0x1bd):'Belum\x20ada\x20item\x20di\x20antrian';_0x24a4cc['innerHTML']=_0x509c2d(0x314)+_0x16fba2+'</div></div>';return;}const _0x3003a6=_0x54cb03=>{const _0x14cf64=_0x557a,_0x524c72=_0x557a,_0x4922c2=_0x54cb03[_0x14cf64(0x14b)]?'\x20antrian-sent':'',_0x242a1d=_0x54cb03['buyer']?_0x54cb03[_0x14cf64(0x351)]:'';return _0x14cf64(0x124)+_0x4922c2+'\x22\x20id=\x22antrianItem-'+_0x54cb03[_0x14cf64(0x3c7)]+_0x524c72(0x211)+escUtb(_0x54cb03['item']||'-')+(_0x54cb03['qty']>0x1?_0x14cf64(0x290)+_0x54cb03[_0x524c72(0x254)]+'</span>':'')+'</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20'+(_0x54cb03['note']?'<div\x20style=\x22font-size:11px;color:var(--text3);margin-top:2px\x22>📝\x20'+escUtb(_0x54cb03['note'])+_0x14cf64(0x135):'')+'\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20'+(antrianDateMode!=='today'?_0x524c72(0x1c0)+(_0x54cb03[_0x524c72(0x22e)]||'-')+_0x14cf64(0x135):'')+_0x524c72(0x30b)+(_0x54cb03[_0x524c72(0x14b)]?_0x14cf64(0x34d)+_0x54cb03[_0x14cf64(0x351)]+(_0x54cb03[_0x14cf64(0x3a4)]?_0x14cf64(0x11b)+_0x54cb03[_0x14cf64(0x3a4)]:'')+'</div>':_0x54cb03[_0x14cf64(0x1e7)]?'<div\x20style=\x22font-size:11px;font-weight:700;color:var(--amber);margin-top:4px\x22>🧃\x20Dipilih\x20di\x20UTB\x20oleh:\x20'+_0x54cb03[_0x14cf64(0x1e7)]+(_0x54cb03[_0x14cf64(0x3a4)]?_0x524c72(0x11b)+_0x54cb03['claimedByLokasi']:'')+'</div>':'')+'\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20'+(_0x54cb03[_0x524c72(0x14b)]&&_0x54cb03['sentAt']&&_0x54cb03[_0x14cf64(0x3e3)]?'<div\x20style=\x22font-size:11px;color:var(--text3);margin-top:2px\x22>⏱\x20Diproses:\x20'+formatDurationMMSS(_0x54cb03['sentAt']-_0x54cb03[_0x14cf64(0x3e3)])+_0x524c72(0x2a5):'')+'\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22display:flex;align-items:center;gap:6px\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22antrian-item-price\x22>'+rupiah((_0x54cb03[_0x524c72(0x12f)]||0x0)*(_0x54cb03[_0x524c72(0x254)]||0x1))+_0x524c72(0x30c)+(!_0x54cb03['sent']?_0x524c72(0x1fa)+_0x54cb03[_0x14cf64(0x3c7)]+_0x14cf64(0x3bc):'')+_0x524c72(0xfa)+(!_0x54cb03[_0x14cf64(0x14b)]?_0x14cf64(0x3bf)+_0x54cb03[_0x14cf64(0x3c7)]+'\x22\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20placeholder=\x22Ketik\x20nama\x20pembeli...\x22\x20value=\x22'+_0x242a1d+'\x22\x20autocomplete=\x22off\x22\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20onkeydown=\x22if(event.key===\x27Enter\x27)\x20sendAntrianToOrder(\x27'+_0x54cb03['firestoreId']+_0x14cf64(0x241)+_0x54cb03['firestoreId']+_0x524c72(0x14d):'')+_0x14cf64(0x3a2);};_0x24a4cc[_0x509c2d(0x159)]=_0x489509[_0x2f88e5(0x3c2)](_0x3003a6)[_0x509c2d(0x27b)]('')+(_0x5d8b65['length']?_0x509c2d(0x133)+_0x5d8b65[_0x509c2d(0x3c2)](_0x3003a6)[_0x2f88e5(0x27b)](''):'');}window[_0x4599b9(0x20e)]=function(){const _0x14201d=_0x557a,_0x4f2a9=_0x557a,_0x2f0fbd=document[_0x14201d(0x3ca)]('utbNameInput')[_0x4f2a9(0x3a5)][_0x14201d(0x1c5)]();if(!_0x2f0fbd){showToast('Isi\x20nama\x20dulu!','⚠️');return;}let _0x5c622f='';while(!_0x5c622f){_0x5c622f=prompt(_0x14201d(0x217));if(_0x5c622f===null){showToast(_0x14201d(0x318),'⚠️');return;}_0x5c622f=_0x5c622f['trim']();if(!_0x5c622f)showToast('Lokasi/lantai\x20tidak\x20boleh\x20kosong!','⚠️');}utbUserName=_0x2f0fbd,utbUserLokasi=_0x5c622f,document['getElementById']('utbNameInput')[_0x14201d(0x3a5)]='',renderUtb();},window['utbChangeName']=async function(){const _0x1dc1ac=_0x557a,_0x1956b8=_0x557a,_0x34248e=antrian[_0x1dc1ac(0x26e)](_0x243618=>!_0x243618[_0x1956b8(0x14b)]&&_0x243618[_0x1956b8(0x1e7)]===utbUserName);if(_0x34248e[_0x1956b8(0x3d2)])try{await Promise[_0x1956b8(0x362)](_0x34248e['map'](_0x5b8a62=>callApi(_0x1956b8(0x302),{'id':_0x5b8a62['firestoreId'],'name':utbUserName,'lokasi':utbUserLokasi,'claim':![]})));}catch(_0x2f2f26){}utbUserName=null,utbUserLokasi=null,renderUtb();},window['toggleUtbItem']=async function(_0x361d45,_0x4c7c20){const _0x7859c4=_0x557a,_0x35b0e9=_0x557a,_0x260fce=antrian[_0x7859c4(0x1aa)](_0x44dc74=>_0x44dc74['firestoreId']===_0x361d45);if(!_0x260fce||!utbUserName)return;if(_0x4c7c20&&_0x260fce['claimedBy']&&_0x260fce['claimedBy']!==utbUserName){renderUtb();return;}try{const _0x20a83f=await callApi(_0x35b0e9(0x302),{'id':_0x361d45,'name':utbUserName,'lokasi':utbUserLokasi,'claim':_0x4c7c20});if(_0x20a83f['ok']){_0x260fce[_0x35b0e9(0x1e7)]=_0x4c7c20?utbUserName:null,_0x260fce['claimedByLokasi']=_0x4c7c20?utbUserLokasi:null;if(_0x4c7c20)utbNotified[_0x7859c4(0x1ed)](_0x361d45);}else{if(_0x4c7c20){if(_0x20a83f[_0x7859c4(0x32b)]===_0x35b0e9(0x14b))_0x260fce[_0x7859c4(0x14b)]=!![],_0x260fce[_0x35b0e9(0x351)]=_0x260fce[_0x7859c4(0x351)]||_0x7859c4(0x2ba),notifyUtbConflict([{'id':_0x361d45,'item':_0x260fce['item'],'reason':_0x35b0e9(0x350)}]);else _0x20a83f[_0x7859c4(0x32b)]==='notfound'?(antrian=antrian['filter'](_0x504a42=>_0x504a42[_0x35b0e9(0x3c7)]!==_0x361d45),notifyUtbConflict([{'id':_0x361d45,'item':_0x260fce['item'],'reason':_0x7859c4(0x287)}])):(_0x260fce['claimedBy']=_0x20a83f['claimedBy'],_0x260fce[_0x35b0e9(0x3a4)]=_0x20a83f[_0x7859c4(0x3a4)],notifyUtbConflict([{'id':_0x361d45,'item':_0x260fce[_0x35b0e9(0x3e0)],'reason':'claimed','by':_0x20a83f[_0x35b0e9(0x1e7)]}]));}}}catch(_0x641a1d){showToast(_0x4c7c20?'Gagal\x20pilih\x20item,\x20coba\x20lagi!':_0x7859c4(0x185),'❌');}renderUtb();};function escUtb(_0x3de4de){const _0x45b761=_0x557a,_0x220e05=_0x557a;return String(_0x3de4de??'')['replace'](/[&<>"']/g,_0x2ce911=>({'&':_0x45b761(0x176),'<':'&lt;','>':'&gt;','\x22':_0x45b761(0x2d5),'\x27':'&#39;'}[_0x2ce911]));}function utbConflictText(_0x538d81){const _0xb256bd=_0x557a,_0x2590eb=_0x557a;if(_0x538d81['reason']===_0xb256bd(0x158))return _0x2590eb(0x13f)+escUtb(_0x538d81['by']||_0xb256bd(0x2ba))+_0x2590eb(0x2f7);if(_0x538d81[_0xb256bd(0x32b)]===_0xb256bd(0x287))return'sudah\x20tidak\x20tersedia';return'sudah\x20dipesan\x20orang\x20lain';}function notifyUtbConflict(_0x49b1ab){const _0x944b21=_0x557a,_0x285a2e=_0x557a,_0x11fcf8=_0x49b1ab['filter'](_0x39c2d1=>!utbNotified[_0x944b21(0x3df)](_0x39c2d1['id']));if(!_0x11fcf8[_0x944b21(0x3d2)])return;_0x11fcf8[_0x285a2e(0x205)](_0x108aa6=>utbNotified[_0x944b21(0x383)](_0x108aa6['id']));let _0x4814d5=document[_0x285a2e(0x3ca)]('utbConflictPopup');!_0x4814d5&&(_0x4814d5=document['createElement'](_0x285a2e(0x180)),_0x4814d5['id']=_0x285a2e(0x11c),_0x4814d5[_0x285a2e(0x264)]['cssText']=_0x285a2e(0x2d9),_0x4814d5[_0x944b21(0x159)]=_0x285a2e(0x1c6)+_0x285a2e(0x129)+'<div\x20style=\x22font-size:16px;font-weight:800;text-align:center;margin:6px\x200\x2012px\x22>Item\x20tidak\x20bisa\x20dipesan</div>'+_0x944b21(0x3dd)+'<div\x20style=\x22font-size:12px;color:#888;text-align:center;margin-top:12px\x22>Item\x20tersebut\x20otomatis\x20dihapus\x20dari\x20pesananmu.</div>'+_0x944b21(0x1d6)+'</div>',document[_0x285a2e(0x3b1)]['appendChild'](_0x4814d5));const _0x4c9479=_0x4814d5[_0x285a2e(0x2c9)](_0x944b21(0x23c));_0x11fcf8['forEach'](_0x4e23e4=>{const _0x25b2c3=_0x557a,_0x19fece=_0x557a,_0x2cf288=document[_0x25b2c3(0x3c3)](_0x19fece(0x180));_0x2cf288[_0x19fece(0x264)]['cssText']=_0x19fece(0x181),_0x2cf288[_0x19fece(0x159)]=_0x25b2c3(0x275)+escUtb(_0x4e23e4['item']||'-')+_0x25b2c3(0x14e)+utbConflictText(_0x4e23e4),_0x4c9479['appendChild'](_0x2cf288);});if(navigator[_0x944b21(0x2e1)])try{navigator['vibrate'](0x78);}catch(_0x1037a1){}}window['closeUtbConflict']=function(){const _0x55cafb=_0x557a,_0x86ae9=document[_0x55cafb(0x3ca)]('utbConflictPopup');if(_0x86ae9)_0x86ae9['remove']();};function detectUtbConflicts(_0x2ad0b3,_0x1f1acf){const _0xf0dae7=_0x557a,_0x4bf616=_0x557a;if(!utbUserName||!_0x2ad0b3[_0xf0dae7(0x3d2)])return;const _0x271078=new Map(_0x1f1acf['map'](_0x133aad=>[_0x133aad['firestoreId'],_0x133aad])),_0xf87aaf=[];_0x2ad0b3[_0xf0dae7(0x205)](_0x4d6568=>{const _0x46808d=_0x557a,_0xe4d5ca=_0x557a;if(_0x4d6568[_0x46808d(0x14b)]||_0x4d6568['claimedBy']!==utbUserName)return;const _0x5770e1=_0x271078['get'](_0x4d6568['firestoreId']);if(!_0x5770e1)_0xf87aaf[_0x46808d(0x167)]({'id':_0x4d6568['firestoreId'],'item':_0x4d6568[_0x46808d(0x3e0)],'reason':'notfound'});else{if(_0x5770e1['sent']&&_0x5770e1['buyer']!==utbUserName)_0xf87aaf[_0x46808d(0x167)]({'id':_0x4d6568[_0xe4d5ca(0x3c7)],'item':_0x4d6568[_0xe4d5ca(0x3e0)],'reason':'taken'});else{if(!_0x5770e1['sent']&&_0x5770e1[_0xe4d5ca(0x1e7)]&&_0x5770e1[_0xe4d5ca(0x1e7)]!==utbUserName)_0xf87aaf[_0x46808d(0x167)]({'id':_0x4d6568[_0x46808d(0x3c7)],'item':_0x4d6568[_0x46808d(0x3e0)],'reason':_0x46808d(0x158),'by':_0x5770e1[_0xe4d5ca(0x1e7)]});}}});if(_0xf87aaf['length'])notifyUtbConflict(_0xf87aaf);refreshUtbConfirmIfOpen();}function renderUtbConfirm(_0x5b9e5c){const _0x1387f2=_0x557a,_0x1d2443=_0x557a;document[_0x1387f2(0x3ca)](_0x1387f2(0x237))['textContent']=utbUserName+_0x1387f2(0x11b)+utbUserLokasi;const _0x432de3=_0x5b9e5c[_0x1387f2(0x170)]((_0x15a9a7,_0x451fb7)=>_0x15a9a7+(_0x451fb7[_0x1d2443(0x12f)]||0x0)*(_0x451fb7['qty']||0x1),0x0);document['getElementById'](_0x1d2443(0x2bd))['textContent']=rupiah(_0x432de3),document[_0x1387f2(0x3ca)](_0x1d2443(0x3ae))['innerHTML']=_0x5b9e5c[_0x1d2443(0x3c2)](_0xfb54c6=>_0x1387f2(0x2fc)+escUtb(_0xfb54c6['item']||'-')+(_0xfb54c6['qty']>0x1?'\x20x'+_0xfb54c6[_0x1387f2(0x254)]:'')+'</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20'+(_0xfb54c6['note']?_0x1d2443(0x148)+escUtb(_0xfb54c6['note'])+'</div>':'')+_0x1d2443(0x3bb)+rupiah((_0xfb54c6[_0x1d2443(0x12f)]||0x0)*(_0xfb54c6[_0x1387f2(0x254)]||0x1))+'</div>\x0a\x20\x20\x20\x20</div>')[_0x1387f2(0x27b)]('');}function refreshUtbConfirmIfOpen(){const _0x296e50=_0x557a,_0x5d2817=_0x557a,_0x17b659=document[_0x296e50(0x3ca)](_0x5d2817(0x293));if(!_0x17b659||!_0x17b659['classList']['contains']('show')||!utbUserName)return;const _0x2d4430=antrian[_0x296e50(0x26e)](_0x33dc7b=>!_0x33dc7b[_0x5d2817(0x14b)]&&_0x33dc7b['claimedBy']===utbUserName);if(!_0x2d4430['length'])closeUtbConfirm();else renderUtbConfirm(_0x2d4430);}window[_0x26043e(0x169)]=function(){const _0x563c06=_0x557a,_0x4dff96=_0x557a;if(!utbUserName)return;const _0xe8363a=antrian[_0x563c06(0x26e)](_0x1dd5bf=>!_0x1dd5bf['sent']&&_0x1dd5bf['claimedBy']===utbUserName);if(!_0xe8363a[_0x4dff96(0x3d2)]){showToast(_0x563c06(0x130),'⚠️');return;}renderUtbConfirm(_0xe8363a),document[_0x4dff96(0x3ca)](_0x4dff96(0x293))[_0x4dff96(0x1d5)]['add'](_0x563c06(0x260));},window[_0x4599b9(0x172)]=function(){const _0x3c0b92=_0x557a,_0xbad8ae=_0x557a;document[_0x3c0b92(0x3ca)]('utbConfirmModal')[_0xbad8ae(0x1d5)][_0x3c0b92(0x114)]('show');};function debounce(_0x13d07f,_0x384811=0xfa){let _0x2d3337;return(..._0x382306)=>{const _0x38e266=_0x557a;clearTimeout(_0x2d3337),_0x2d3337=setTimeout(()=>_0x13d07f[_0x38e266(0x203)](this,_0x382306),_0x384811);};}document[_0x26043e(0x3ca)](_0x4599b9(0x374))[_0x26043e(0x343)]('input',debounce(()=>window[_0x26043e(0x3a1)]()));let utbSubmitting=![];window['submitUtbOrder']=async function(){const _0x2abb49=_0x557a,_0x2ba1e0=_0x557a;if(!utbUserName||utbSubmitting)return;const _0x57c32b=antrian[_0x2abb49(0x26e)](_0x541d22=>!_0x541d22['sent']&&_0x541d22[_0x2abb49(0x1e7)]===utbUserName);if(!_0x57c32b[_0x2abb49(0x3d2)]){showToast(_0x2ba1e0(0x130),'⚠️');return;}utbSubmitting=!![];const _0x39d9ee=document[_0x2ba1e0(0x3ca)](_0x2ba1e0(0x2b9));_0x39d9ee&&(_0x39d9ee[_0x2ba1e0(0x1a4)]=!![],_0x39d9ee[_0x2ba1e0(0x22f)]=_0x2abb49(0x1c8));try{const _0x5e7cde=normText(utbUserLokasi),_0x25342f=_0x1a49e2=>{const _0x39d222=_0x557a,_0x567931=normText(_0x1a49e2);return!!_0x567931&&!!_0x5e7cde&&(_0x567931['includes'](_0x5e7cde)||_0x5e7cde[_0x39d222(0x35c)](_0x567931));},_0x45b261=await findUnpaidPending(_0x47a828=>{const _0x176e64=_0x557a,_0x4ecc49=_0x557a;if(normText(_0x47a828[_0x176e64(0x351)])!==normText(utbUserName))return![];return _0x47a828['lokasi']?_0x25342f(_0x47a828[_0x176e64(0x258)]):_0x25342f(_0x47a828[_0x4ecc49(0x378)]);});if(_0x45b261[_0x2abb49(0x3d2)]&&!await confirmUnpaidPending(utbUserName,_0x45b261))return;if(_0x39d9ee)_0x39d9ee['textContent']=_0x2ba1e0(0x235);setSyncBadge(_0x2ba1e0(0x29a));const _0x33ab92=await callApi(_0x2ba1e0(0x3e4),{'name':utbUserName,'lokasi':utbUserLokasi,'ids':_0x57c32b['map'](_0x55243f=>_0x55243f['firestoreId']),'today':today()}),_0x2572f2=new Set(_0x33ab92[_0x2ba1e0(0x14b)]),_0x26d500=_0x57c32b['filter'](_0x131a95=>_0x2572f2[_0x2abb49(0x3df)](_0x131a95[_0x2abb49(0x3c7)]));_0x26d500[_0x2ba1e0(0x205)](_0x54dc61=>{const _0x5ac15b=_0x557a;_0x54dc61[_0x5ac15b(0x14b)]=!![],_0x54dc61['buyer']=utbUserName;}),closeUtbConfirm();if(_0x33ab92['failed'][_0x2ba1e0(0x3d2)]){const _0x50ef34=new Map(_0x57c32b[_0x2ba1e0(0x3c2)](_0x24f0cb=>[_0x24f0cb[_0x2abb49(0x3c7)],_0x24f0cb]));notifyUtbConflict(_0x33ab92[_0x2abb49(0x334)][_0x2abb49(0x3c2)](_0xf2e15b=>{const _0x85a2f6=_0x557a,_0x5af818=_0x557a,_0x1bd8b1=_0x50ef34[_0x85a2f6(0x2aa)](_0xf2e15b['id'])||{};_0xf2e15b['reason']===_0x5af818(0x350)&&(_0x1bd8b1[_0x85a2f6(0x14b)]=!![],_0x1bd8b1['buyer']=_0x1bd8b1[_0x85a2f6(0x351)]||_0x5af818(0x2ba));if(_0xf2e15b[_0x5af818(0x32b)]===_0x85a2f6(0x287))antrian=antrian[_0x5af818(0x26e)](_0x46d8be=>_0x46d8be['firestoreId']!==_0xf2e15b['id']);return _0xf2e15b[_0x85a2f6(0x32b)]===_0x5af818(0x1ee)&&(_0x1bd8b1['claimedBy']=null,_0x1bd8b1[_0x85a2f6(0x3a4)]=null),{'id':_0xf2e15b['id'],'item':_0x1bd8b1[_0x5af818(0x3e0)],'reason':_0xf2e15b[_0x5af818(0x32b)]==='notfound'?'notfound':_0x85a2f6(0x350)};}));}if(!_0x26d500['length']){}else _0x33ab92[_0x2ba1e0(0x334)][_0x2ba1e0(0x3d2)]?showToast(_0x26d500[_0x2ba1e0(0x3d2)]+'\x20item\x20berhasil\x20dikirim','✅'):showToast(_0x2ba1e0(0x262));setSyncBadge('ok'),renderUtb();}catch(_0x58aab1){console['error'](_0x58aab1),showToast(_0x2abb49(0x155),'❌'),setSyncBadge('err');}finally{utbSubmitting=![],_0x39d9ee&&(_0x39d9ee[_0x2ba1e0(0x1a4)]=![],_0x39d9ee[_0x2abb49(0x22f)]=_0x2abb49(0x367));}};function updateUtbOrderBar(){const _0x7487c7=_0x557a,_0x3f3c3c=_0x557a,_0x175811=document[_0x7487c7(0x3ca)]('utbOrderBar');if(!_0x175811)return;if(!utbUserName){_0x175811[_0x7487c7(0x264)][_0x3f3c3c(0x218)]='none';return;}const _0x6c006a=antrian[_0x3f3c3c(0x26e)](_0x23229e=>!_0x23229e[_0x3f3c3c(0x14b)]&&_0x23229e['claimedBy']===utbUserName);_0x6c006a[_0x7487c7(0x3d2)]>0x0?(_0x175811[_0x3f3c3c(0x264)]['display']=_0x3f3c3c(0x25d),document[_0x3f3c3c(0x3ca)](_0x3f3c3c(0x3b8))[_0x3f3c3c(0x22f)]=_0x6c006a[_0x3f3c3c(0x3d2)],document[_0x3f3c3c(0x3ca)](_0x3f3c3c(0x2f1))[_0x3f3c3c(0x22f)]=rupiah(_0x6c006a['reduce']((_0x1a8b24,_0x287077)=>_0x1a8b24+(_0x287077['price']||0x0)*(_0x287077[_0x7487c7(0x254)]||0x1),0x0))):_0x175811[_0x7487c7(0x264)]['display']=_0x3f3c3c(0x24c);}function renderUtb(){const _0x320492=_0x557a,_0x5accbc=_0x557a,_0x172b68=document[_0x320492(0x3ca)]('utbAdminControl'),_0x42efc4=document[_0x320492(0x3ca)]('storeClosedToggle'),_0x117087=document[_0x5accbc(0x3ca)]('utbClosedUI'),_0x40eaf2=document[_0x5accbc(0x3ca)](_0x5accbc(0x22c)),_0x49553c=document['getElementById']('utbMain'),_0x2b805e=document[_0x320492(0x3ca)](_0x320492(0xfc));if(!_0x40eaf2||!_0x49553c)return;if(_0x172b68)_0x172b68[_0x320492(0x264)][_0x320492(0x218)]=isAdmin?'block':_0x5accbc(0x24c);if(_0x42efc4)_0x42efc4[_0x5accbc(0x2f4)]=storeClosed;if(storeClosed&&!isAdmin){if(_0x117087)_0x117087[_0x320492(0x264)][_0x5accbc(0x218)]=_0x5accbc(0x25d);_0x40eaf2[_0x5accbc(0x264)][_0x320492(0x218)]='none',_0x49553c[_0x5accbc(0x264)][_0x5accbc(0x218)]=_0x5accbc(0x24c);if(_0x2b805e)_0x2b805e[_0x320492(0x264)]['display']='none';return;}else{if(_0x117087)_0x117087[_0x320492(0x264)][_0x320492(0x218)]='none';}if(!utbUserName){_0x40eaf2['style'][_0x5accbc(0x218)]=_0x5accbc(0x25d),_0x49553c['style']['display']='none';if(_0x2b805e)_0x2b805e[_0x5accbc(0x264)]['display']=_0x320492(0x24c);return;}_0x40eaf2[_0x320492(0x264)][_0x320492(0x218)]=_0x5accbc(0x24c),_0x49553c[_0x320492(0x264)]['display']=_0x320492(0x25d),document['getElementById']('utbCurrentName')[_0x320492(0x22f)]=utbUserName;const _0x4a4fd4=antrian['filter'](_0x4f7ca9=>!_0x4f7ca9[_0x5accbc(0x14b)])[_0x5accbc(0x2d7)]()[_0x320492(0x140)]((_0x4df387,_0x16462f)=>(_0x4df387['createdAt']||0x0)-(_0x16462f['createdAt']||0x0));document[_0x320492(0x3ca)](_0x5accbc(0x156))['textContent']=_0x4a4fd4['length']+_0x5accbc(0x2f8);const _0x32574d=document['getElementById']('utbList');if(!_0x4a4fd4[_0x320492(0x3d2)]){_0x32574d['innerHTML']=_0x320492(0x2dd),updateUtbOrderBar();return;}_0x32574d[_0x5accbc(0x159)]=_0x4a4fd4['map'](_0x540737=>{const _0xbfbe33=_0x557a,_0x27f482=_0x557a,_0xf39698=_0x540737['claimedBy']&&_0x540737[_0xbfbe33(0x1e7)]!==utbUserName,_0x106138=_0x540737['claimedBy']===utbUserName;return _0xbfbe33(0x147)+(_0x106138?'checked':'')+'\x20'+(_0xf39698?_0x27f482(0x399):'')+_0x27f482(0x171)+(_0x106138?_0x27f482(0x2f4):'')+'\x20'+(_0xf39698?'disabled':'')+_0x27f482(0x366)+_0x540737[_0xbfbe33(0x3c7)]+_0xbfbe33(0x230)+escUtb(_0x540737[_0x27f482(0x3e0)]||'-')+(_0x540737['qty']>0x1?'\x20x'+_0x540737[_0x27f482(0x254)]:'')+'</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20'+(_0x540737[_0xbfbe33(0x378)]?'<div\x20class=\x22utb-item-note\x22>📝\x20'+escUtb(_0x540737[_0xbfbe33(0x378)])+'</div>':'')+'\x0a\x20\x20\x20\x20\x20\x20\x20\x20'+(_0xf39698?'<div\x20class=\x22utb-item-locked-by\x22>🔒\x20Dipilih\x20oleh\x20'+_0x540737['claimedBy']+(_0x540737[_0xbfbe33(0x3a4)]?_0xbfbe33(0x11b)+_0x540737[_0x27f482(0x3a4)]:'')+_0xbfbe33(0x135):'')+_0x27f482(0x1d7)+rupiah((_0x540737['price']||0x0)*(_0x540737[_0x27f482(0x254)]||0x1))+'</div>\x0a\x20\x20\x20\x20</div>';})[_0x5accbc(0x27b)](''),updateUtbOrderBar();}window[_0x26043e(0x2d4)]=async function(_0xbfc8e4){const _0x4ce731=_0x557a,_0x3e17f9=_0x557a;if(!isAdmin)return;const _0x360684=orders[_0x4ce731(0x1aa)](_0x50be82=>_0x50be82[_0x3e17f9(0x3c7)]===_0xbfc8e4);if(!_0x360684)return;if(!confirm(_0x3e17f9(0x379)+_0x360684['item']+'\x22\x20milik\x20'+_0x360684[_0x4ce731(0x351)]+'?'))return;setSyncBadge(_0x3e17f9(0x29a));try{await deleteDoc(doc(db,'orders',_0xbfc8e4));if(_0x360684[_0x3e17f9(0x357)]){const _0x30de96=antrian[_0x4ce731(0x1aa)](_0x470832=>_0x470832['firestoreId']===_0x360684['antrianId']);_0x30de96&&await updateDoc(doc(db,'antrian',_0x360684['antrianId']),{'sent':![],'buyer':null,'claimedBy':null,'claimedByLokasi':null});}showToast(_0x4ce731(0x2bf),'🗑️'),setSyncBadge('ok');}catch(_0x594391){console['error'](_0x594391),showToast(_0x3e17f9(0x3cc),'❌'),setSyncBadge(_0x3e17f9(0x206));}};function renderPesanankuPendingCard(){const _0x3b12fd=_0x557a,_0x37e0a6=_0x557a,_0xaaf0d8=document['getElementById'](_0x3b12fd(0x18b));if(!_0xaaf0d8)return;if(!utbUserName){_0xaaf0d8['innerHTML']='';return;}const _0x56a87c=antrian[_0x37e0a6(0x26e)](_0x64d200=>!_0x64d200['sent']&&_0x64d200[_0x37e0a6(0x1e7)]===utbUserName);if(!_0x56a87c[_0x37e0a6(0x3d2)]){_0xaaf0d8[_0x37e0a6(0x159)]=_0x3b12fd(0x2e6);return;}const _0x3a8491=_0x56a87c['reduce']((_0x417d97,_0xcbd960)=>_0x417d97+(_0xcbd960[_0x3b12fd(0x12f)]||0x0)*(_0xcbd960['qty']||0x1),0x0);_0xaaf0d8[_0x3b12fd(0x159)]=_0x37e0a6(0x2f5)+_0x56a87c[_0x37e0a6(0x3d2)]+_0x3b12fd(0x10c)+rupiah(_0x3a8491)+'</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22font-size:28px\x22>🛒</div>\x0a\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20<div\x20style=\x22font-size:11px;color:#92400E;margin-bottom:10px\x22>Item\x20ini\x20masih\x20di\x20keranjang\x20UTB\x20kamu\x20dan\x20belum\x20jadi\x20pesanan\x20resmi</div>\x0a\x20\x20\x20\x20\x20\x20<button\x20class=\x22btn\x20btn-primary\x20btn-sm\x20w-full\x22\x20style=\x22justify-content:center;background:#92400E\x22\x20onclick=\x22switchTab(\x27utb\x27)\x22>🧃\x20Lanjut\x20Kirim\x20Pesanan</button>\x0a\x20\x20\x20\x20</div>';}function renderPesanankuAdminManage(){const _0x37d48b=_0x557a,_0x2bc761=_0x557a,_0x581fd4=document[_0x37d48b(0x3ca)](_0x37d48b(0x370));if(!_0x581fd4)return;if(!isAdmin){_0x581fd4[_0x2bc761(0x264)][_0x2bc761(0x218)]=_0x2bc761(0x24c);const _0x5c977b=document[_0x37d48b(0x3ca)](_0x2bc761(0x1b1));if(_0x5c977b)_0x5c977b[_0x2bc761(0x159)]='';return;}_0x581fd4[_0x2bc761(0x264)]['display']='block';const _0x6fcdd=orders['filter'](_0x170211=>!0),_0x28f64c={};_0x6fcdd['forEach'](_0x18a3ac=>{const _0x406678=pesanankuDateKey(_0x18a3ac);_0x28f64c[_0x406678]=(_0x28f64c[_0x406678]||0x0)+0x1;});const _0x3539ba=Object[_0x37d48b(0x19f)](_0x28f64c)[_0x2bc761(0x140)]((_0xc75424,_0x491042)=>_0x491042[_0x37d48b(0x26b)](_0xc75424)),_0x115e73=document['getElementById']('myOrdersDateToggleList');if(!_0x115e73)return;if(!_0x3539ba['length']){_0x115e73[_0x2bc761(0x159)]='<div\x20style=\x22font-size:12px;color:var(--text3);text-align:center;padding:10px\x200\x22>Belum\x20ada\x20pesanan\x20UTB\x20yang\x20masuk</div>';return;}_0x115e73[_0x37d48b(0x159)]=_0x3539ba[_0x37d48b(0x3c2)]((_0x546346,_0x2b315f)=>{const _0x34ba74=_0x557a,_0x4dc0a5=_0x557a,_0x278fcf=!!pesanankuVisibleDates[_0x546346],_0x4cf74c=_0x2b315f===_0x3539ba[_0x34ba74(0x3d2)]-0x1;return _0x4dc0a5(0x2dc)+(_0x4cf74c?'':_0x4dc0a5(0x1f7))+_0x4dc0a5(0x200)+(_0x546346==='-'?_0x34ba74(0x347):formatTanggalIndo(_0x546346))+_0x4dc0a5(0x31e)+_0x28f64c[_0x546346]+_0x34ba74(0x2f8)+(_0x278fcf?'\x20·\x20terlihat\x20oleh\x20user':'')+'</div>\x0a\x20\x20\x20\x20\x20\x20</div>\x0a\x0a\x20\x20\x20\x20\x20\x20<!--\x20FITUR\x20BARU:\x20Dibungkus\x20div\x20dengan\x20gap\x20agar\x20tombol\x20dan\x20toggle\x20sejajar\x20-->\x0a\x20\x20\x20\x20\x20\x20<div\x20style=\x22display:flex;align-items:center;gap:12px\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22switch\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<input\x20type=\x22checkbox\x22\x20'+(_0x278fcf?'checked':'')+_0x34ba74(0x274)+_0x546346+_0x34ba74(0x2ca)+_0x546346+_0x4dc0a5(0x39e);})[_0x2bc761(0x27b)]('');}window['togglePesanankuDate']=async function(_0x8f265,_0x501d22){const _0x2226ed=_0x557a,_0x3f3f67=_0x557a;if(!isAdmin){showToast('Hanya\x20admin\x20yang\x20bisa\x20mengatur\x20tampilan\x20tanggal','🔒');return;}setSyncBadge(_0x2226ed(0x29a));try{let _0x574827={};_0x501d22?(Object['keys'](pesanankuVisibleDates)[_0x2226ed(0x205)](_0x5f2e0d=>{_0x574827[_0x5f2e0d]=![];}),_0x574827[_0x8f265]=!![]):_0x574827[_0x8f265]=![],await setDoc(doc(db,_0x3f3f67(0x12b),'pesanankuVisibility'),{'dates':_0x574827},{'merge':!![]}),showToast(_0x501d22?_0x2226ed(0x2af)+formatTanggalIndo(_0x8f265)+_0x2226ed(0x1fb):'Tanggal\x20disembunyikan',_0x501d22?_0x2226ed(0x341):'🙈'),setSyncBadge('ok');}catch(_0x2819c9){console[_0x2226ed(0x212)](_0x2226ed(0x1cd),_0x2819c9),showToast(_0x3f3f67(0x208),'❌'),setSyncBadge('err'),renderMyOrders();}},window[_0x26043e(0x1d8)]=async function(_0xdd4c79){const _0x3f16b9=_0x557a,_0x48ed65=_0x557a;if(!isAdmin){showToast(_0x3f16b9(0x271),'🔒');return;}const _0x5e4fcb=orders['filter'](_0x51e77e=>!0),_0x398a0d=[...new Set(_0x5e4fcb[_0x3f16b9(0x3c2)](_0x3c942e=>pesanankuDateKey(_0x3c942e)))];if(!_0x398a0d[_0x48ed65(0x3d2)]){showToast(_0x3f16b9(0x1d9),'ℹ️');return;}const _0x34c2cb={};_0x398a0d['forEach'](_0x3912fe=>{_0x34c2cb[_0x3912fe]=_0xdd4c79;}),setSyncBadge('loading');try{await setDoc(doc(db,_0x3f16b9(0x12b),'pesanankuVisibility'),{'dates':_0x34c2cb},{'merge':!![]}),showToast(_0xdd4c79?_0x3f16b9(0x207):'Semua\x20tanggal\x20disembunyikan\x20dari\x20user',_0xdd4c79?'✅':'🚫'),setSyncBadge('ok');}catch(_0x2bd3da){console[_0x3f16b9(0x212)](_0x48ed65(0x28c),_0x2bd3da),showToast(_0x48ed65(0x2b5),'❌'),setSyncBadge('err');}},window[_0x4599b9(0x35a)]=async function(_0x22f648){const _0x5a3268=_0x557a,_0x2b83de=_0x557a;if(!isAdmin)return;const _0x5b1f6a=orders['filter'](_0x5e19bb=>pesanankuDateKey(_0x5e19bb)===_0x22f648);if(!_0x5b1f6a['length'])return;const _0x548245=_0x22f648==='-'?_0x5a3268(0x347):formatTanggalIndo(_0x22f648),_0x4a31d1=_0x2b83de(0x322)+_0x5b1f6a['length']+'\x20pesanan\x20UTB\x20secara\x20PERMANEN\x20pada\x20tanggal:\x0a'+_0x548245+_0x2b83de(0x103);if(!confirm(_0x4a31d1))return;setSyncBadge(_0x2b83de(0x29a));try{const _0x178c31=writeBatch(db);_0x5b1f6a[_0x2b83de(0x205)](_0x53d8d5=>{const _0x1bd0b6=_0x557a,_0x6a452d=_0x557a;_0x178c31['delete'](doc(db,_0x1bd0b6(0x1b6),_0x53d8d5[_0x6a452d(0x3c7)])),_0x53d8d5[_0x1bd0b6(0x357)]&&_0x178c31[_0x6a452d(0x1ed)](doc(db,_0x6a452d(0x226),_0x53d8d5[_0x1bd0b6(0x357)]));}),await _0x178c31[_0x2b83de(0x136)](),showToast('✅\x20'+_0x5b1f6a[_0x2b83de(0x3d2)]+_0x2b83de(0x104),_0x5a3268(0x2fe)),setSyncBadge('ok');}catch(_0x4ef791){console['error'](_0x5a3268(0x175),_0x4ef791),showToast(_0x2b83de(0x3a8),'❌'),setSyncBadge(_0x5a3268(0x206));}},window[_0x4599b9(0x2e8)]=function renderMyOrders(){const _0x5a0769=_0x557a,_0x4f60d4=_0x557a,_0x5cc050=document[_0x5a0769(0x3ca)](_0x4f60d4(0x319));if(!_0x5cc050)return;renderPesanankuPendingCard(),renderPesanankuAdminManage();let _0x4f9e66=orders[_0x5a0769(0x26e)](_0x45f01a=>!0);_0x4f9e66=_0x4f9e66['filter'](_0x40cb7e=>pesanankuVisibleDates[pesanankuDateKey(_0x40cb7e)]===!![]);const _0x2bdc78=document['getElementById']('filterMyOrdersBuyer'),_0x2b59b4=_0x2bdc78?_0x2bdc78['value']['toLowerCase']()[_0x5a0769(0x1c5)]():'';_0x2b59b4&&(_0x4f9e66=_0x4f9e66[_0x4f60d4(0x26e)](_0x5a4e31=>(_0x5a4e31[_0x5a0769(0x351)]||'')[_0x5a0769(0x3af)]()[_0x4f60d4(0x35c)](_0x2b59b4)));_0x4f9e66=_0x4f9e66['slice']()['sort']((_0x54fed4,_0x101531)=>(_0x101531[_0x4f60d4(0x3e3)]||0x0)-(_0x54fed4[_0x4f60d4(0x3e3)]||0x0));const _0xee3ad7=_0x4f9e66[_0x4f60d4(0x170)]((_0x42f238,_0x181ed7)=>_0x42f238+(_0x181ed7[_0x5a0769(0x12f)]||0x0)*(_0x181ed7['qty']||0x1),0x0),_0x241a24=document['getElementById'](_0x4f60d4(0x17f));if(_0x241a24)_0x241a24[_0x5a0769(0x22f)]=rupiah(_0xee3ad7);document[_0x4f60d4(0x3ca)](_0x5a0769(0x2da))[_0x4f60d4(0x22f)]=_0x4f9e66[_0x5a0769(0x3d2)]+_0x5a0769(0x2f8);if(!_0x4f9e66['length']){let _0x2ea5c8;if(_0x2b59b4)_0x2ea5c8=_0x4f60d4(0x34f);else{if(!isAdmin&&pesanankuSettingsError)_0x2ea5c8=_0x4f60d4(0x375);else{if(!ordersLoaded||!isAdmin&&!pesanankuSettingsLoaded)_0x2ea5c8='Memuat\x20data\x20pesanan...';else{if(!isAdmin)_0x2ea5c8=_0x5a0769(0x349);else _0x2ea5c8=_0x5a0769(0x3ab);}}}_0x5cc050['innerHTML']=_0x5a0769(0x291)+_0x2ea5c8+'</div></div>';return;}_0x5cc050[_0x5a0769(0x159)]=_0x4f9e66[_0x5a0769(0x3c2)](_0x62148b=>_0x4f60d4(0x22b)+(_0x62148b['paid']?'paid':'')+_0x5a0769(0x308)+escUtb(_0x62148b[_0x5a0769(0x3e0)]||'-')+'\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20class=\x22badge\x20'+(_0x62148b['paid']?_0x5a0769(0x2cf):_0x5a0769(0x1f8))+'\x22>'+(_0x62148b['paid']?_0x4f60d4(0x340):_0x5a0769(0x298))+'</span>'+(_0x62148b['source']==='utb'?'<span\x20class=\x22badge\x22\x20style=\x22background:#EFF6FF;color:#1D4ED8;border:1px\x20solid\x20#BFDBFE\x22>🧃\x20UTB</span>':'')+'\x0a\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22order-item-buyer\x22>👤\x20'+escUtb(_0x62148b['buyer']||'-')+(_0x62148b['qty']>0x1?_0x5a0769(0x3e6)+_0x62148b['qty']:'')+_0x5a0769(0x216)+(_0x62148b['lokasi']?_0x4f60d4(0x284)+escUtb(_0x62148b['lokasi'])+_0x4f60d4(0x135):'')+'\x0a\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22order-item-date\x22>📅\x20'+formatTanggalIndo(_0x62148b['date'])+'</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20'+(isAdmin?_0x5a0769(0x10d)+_0x62148b[_0x5a0769(0x3c7)]+'\x27)\x22>🗑\x20Hapus</button></div>':'')+_0x5a0769(0x1e4)+rupiah((_0x62148b[_0x4f60d4(0x12f)]||0x0)*(_0x62148b[_0x5a0769(0x254)]||0x1))+'</div>\x0a\x20\x20\x20\x20</div>')[_0x5a0769(0x27b)]('');},window[_0x26043e(0x229)]=async function(){const _0x1ac50e=_0x557a,_0x16cca6=_0x557a,_0x354140=document[_0x1ac50e(0x3ca)](_0x16cca6(0x32a))['value']['trim'](),_0x5762bd=parseFloat(document['getElementById'](_0x1ac50e(0x1bc))[_0x1ac50e(0x3a5)]),_0x408b86=document[_0x16cca6(0x3ca)]('depNote')['value']['trim']();if(!_0x354140||!_0x5762bd||_0x5762bd<=0x0){showToast(_0x16cca6(0x3ce),'⚠️');return;}const _0x580837=document['getElementById'](_0x16cca6(0x1d2));_0x580837[_0x16cca6(0x1a4)]=!![],_0x580837[_0x16cca6(0x22f)]='⏳\x20Menyimpan...',setSyncBadge('loading');try{await addDoc(depositsCol,{'name':_0x354140,'amount':_0x5762bd,'usedAmount':0x0,'note':_0x408b86,'date':today(),'createdAt':Date[_0x16cca6(0x31b)]()}),document[_0x16cca6(0x3ca)]('depName')['value']='',document[_0x16cca6(0x3ca)]('depAmount')['value']='',document['getElementById']('depNote')[_0x1ac50e(0x3a5)]='',showToast(_0x16cca6(0x269)+_0x354140+_0x1ac50e(0x369)),setSyncBadge('ok');}catch(_0xba66e){showToast('Gagal\x20menyimpan\x20deposit!','❌'),setSyncBadge(_0x16cca6(0x206));}finally{_0x580837[_0x16cca6(0x1a4)]=![],_0x580837[_0x16cca6(0x22f)]='💰\x20Simpan\x20Deposit';}},window['deleteDeposit']=async function(_0x3aa92b){const _0x2e168a=_0x557a,_0x5171e7=_0x557a;if(!confirm('Hapus\x20deposit\x20ini?'))return;setSyncBadge(_0x2e168a(0x29a));try{await deleteDoc(doc(db,_0x2e168a(0x286),_0x3aa92b)),showToast(_0x5171e7(0x368),_0x5171e7(0x2fe)),setSyncBadge('ok');}catch(_0x4f4e33){showToast(_0x5171e7(0x21d),'❌'),setSyncBadge(_0x5171e7(0x206));}};function getDepositSisaById(_0x5bdc56){const _0x194274=_0x557a,_0x5aa7da=_0x557a,_0x5ea4f7=typeof _0x5bdc56[_0x194274(0x115)]===_0x5aa7da(0x179)?_0x5bdc56[_0x5aa7da(0x115)]:getDepositUsedByName(_0x5bdc56['name']);return Math[_0x5aa7da(0x21e)](0x0,(_0x5bdc56['amount']||0x0)-_0x5ea4f7);}function getDepositUsedByName(_0x122975){const _0x2d479b=_0x557a,_0x1e11f1=_0x557a;return orders['filter'](_0xa3d1d7=>_0xa3d1d7[_0x2d479b(0x351)]&&_0xa3d1d7[_0x2d479b(0x351)][_0x1e11f1(0x3af)]()===_0x122975[_0x2d479b(0x3af)]()&&_0xa3d1d7['paid']&&_0xa3d1d7[_0x2d479b(0x1a7)])[_0x2d479b(0x170)]((_0x793b58,_0x2a55e3)=>_0x793b58+(_0x2a55e3[_0x2d479b(0x12f)]||0x0)*(_0x2a55e3['qty']||0x1),0x0);}function getDepositTotalByName(_0x4b7c80){const _0x413350=_0x557a,_0x51ee8f=_0x557a;return deposits[_0x413350(0x26e)](_0x26c14b=>_0x26c14b['name']&&_0x26c14b[_0x51ee8f(0xf9)][_0x51ee8f(0x3af)]()===_0x4b7c80[_0x51ee8f(0x3af)]())[_0x51ee8f(0x170)]((_0x1ccda7,_0x2cde11)=>_0x1ccda7+(_0x2cde11['amount']||0x0),0x0);}async function autoCleanDepletedDeposits(){const _0x34a822=_0x557a,_0x330ce9=_0x557a,_0x49fca2=deposits[_0x34a822(0x26e)](_0x1504c3=>getDepositSisaById(_0x1504c3)<=0x0);if(!_0x49fca2[_0x34a822(0x3d2)])return;try{await Promise['all'](_0x49fca2['map'](_0x3d4e0d=>deleteDoc(doc(db,_0x34a822(0x286),_0x3d4e0d['firestoreId'])))),_0x49fca2['length']===0x1?showToast(_0x34a822(0x269)+_0x49fca2[0x0]['name']+_0x34a822(0x384)):showToast(_0x49fca2['length']+_0x34a822(0x123));}catch(_0x2298f6){}}function renderDeposits(){const _0x230581=_0x557a,_0x54d02e=_0x557a,_0x4e78d1=document['getElementById'](_0x230581(0x1de)),_0x4b7691=deposits['filter'](_0xf3da9b=>getDepositSisaById(_0xf3da9b)>0x0),_0x698bb=deposits['slice']()['sort']((_0x47a79a,_0x2c87d9)=>_0x2c87d9['createdAt']-_0x47a79a[_0x54d02e(0x3e3)]),_0xa11cdf=_0x4b7691[_0x54d02e(0x170)]((_0x10be29,_0x52cfb1)=>_0x10be29+(_0x52cfb1[_0x230581(0x225)]||0x0),0x0),_0x2dd762=_0x4b7691[_0x230581(0x170)]((_0x31cac8,_0x12a922)=>_0x31cac8+getDepositSisaById(_0x12a922),0x0),_0x45cdbc=_0xa11cdf-_0x2dd762;document['getElementById'](_0x230581(0x106))[_0x54d02e(0x22f)]=_0x4b7691[_0x54d02e(0x3d2)]+_0x54d02e(0x1ef);const _0x1fd68a=document[_0x230581(0x3ca)]('totalDeposit'),_0x2e899c=document[_0x230581(0x3ca)](_0x230581(0x38e)),_0x225eae=document[_0x230581(0x3ca)]('totalDepositSisa');if(_0x1fd68a)_0x1fd68a[_0x54d02e(0x22f)]=rupiah(_0xa11cdf);if(_0x2e899c)_0x2e899c[_0x54d02e(0x22f)]=rupiah(Math[_0x230581(0x21e)](0x0,_0x45cdbc));if(_0x225eae)_0x225eae['textContent']=rupiah(_0x2dd762);if(!_0x698bb[_0x54d02e(0x3d2)]){_0x4e78d1[_0x54d02e(0x159)]=_0x230581(0x273);return;}const _0x1333b1=_0x698bb[_0x54d02e(0x26e)](_0x6bb3a7=>getDepositSisaById(_0x6bb3a7)>0x0),_0x1e193b=_0x698bb[_0x54d02e(0x26e)](_0x44e4fe=>getDepositSisaById(_0x44e4fe)<=0x0),_0x2804fa=_0x158f29=>{const _0x39738b=_0x557a,_0x2d2b69=_0x557a,_0x13f3c7=getDepositSisaById(_0x158f29),_0xb07029=(_0x158f29[_0x39738b(0x225)]||0x0)-_0x13f3c7,_0x19aad4=_0x158f29[_0x39738b(0x225)]>0x0?Math[_0x2d2b69(0x21e)](0x0,Math['min'](0x64,Math[_0x39738b(0x2e9)](_0x13f3c7/_0x158f29[_0x39738b(0x225)]*0x64))):0x0,_0x9e9cb1=_0x13f3c7<=0x0,_0x1ff052=_0x13f3c7>0x0&&_0x13f3c7<_0x158f29[_0x39738b(0x225)],_0x368f37=_0x9e9cb1?_0x2d2b69(0x3cd):_0x1ff052?_0x2d2b69(0x23d):_0x39738b(0x187),_0x42eab0=_0x9e9cb1?'red':_0x1ff052?_0x2d2b69(0x29d):'',_0x2669c9=_0x9e9cb1?'red':_0x1ff052?_0x39738b(0x29d):'',_0x1d0fdf=_0x9e9cb1?_0x39738b(0x2b8):_0x1ff052?_0x39738b(0x300)+rupiah(_0x13f3c7):'🟢\x20Sisa\x20'+rupiah(_0x13f3c7),_0x2e4c2b=_0xb07029>0x0?_0x2d2b69(0x311)+rupiah(_0xb07029):'';return'\x0a\x20\x20\x20\x20<div\x20class=\x22deposit-item\x20'+_0x368f37+'\x22\x20id=\x22dep-'+_0x158f29['firestoreId']+_0x2d2b69(0x3be)+escUtb(_0x158f29[_0x2d2b69(0xf9)])+_0x39738b(0x16b)+escUtb(_0x158f29['date'])+(_0x158f29[_0x2d2b69(0x378)]?'\x20·\x20📝\x20'+escUtb(_0x158f29['note']):'')+_0x2e4c2b+'</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22font-size:11px;font-weight:700;margin-top:4px;color:'+(_0x9e9cb1?_0x39738b(0x134):_0x1ff052?'#92400E':_0x39738b(0x120))+'\x22>'+_0x1d0fdf+'</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22deposit-balance-bar\x22><div\x20class=\x22deposit-balance-fill\x20'+_0x2669c9+'\x22\x20style=\x22width:'+_0x19aad4+_0x39738b(0x110)+_0x42eab0+'\x22>'+rupiah(_0x158f29[_0x39738b(0x225)])+_0x39738b(0x216)+(_0x9e9cb1?_0x2d2b69(0x2c4)+_0x158f29['firestoreId']+_0x2d2b69(0x385):'<button\x20class=\x22btn\x20btn-sm\x20btn-danger\x22\x20onclick=\x22deleteDeposit(\x27'+_0x158f29['firestoreId']+_0x39738b(0x3bc))+_0x39738b(0x27c);};let _0x38d8e6='';_0x1333b1[_0x54d02e(0x3d2)]&&(_0x38d8e6+=_0x1333b1[_0x230581(0x3c2)](_0x2804fa)['join']('')),_0x1e193b[_0x230581(0x3d2)]&&(_0x38d8e6+=_0x230581(0x3b0)+_0x1e193b[_0x230581(0x3d2)]+')\x20—\x20segera\x20dihapus</div>',_0x38d8e6+=_0x1e193b['map'](_0x2804fa)['join'](''),autoCleanDepletedDeposits()),!_0x1333b1['length']&&!_0x1e193b[_0x54d02e(0x3d2)]&&(_0x38d8e6='<div\x20class=\x22empty-state\x22><div\x20class=\x22empty-icon\x22>💼</div><div\x20class=\x22empty-text\x22>Belum\x20ada\x20deposit\x20tersimpan</div></div>'),_0x4e78d1['innerHTML']=_0x38d8e6;}window['setPeriod']=function(_0x5ef266,_0xa2b518){const _0x3eba0d=_0x557a,_0x31f69f=_0x557a;currentPeriod=_0x5ef266,document[_0x3eba0d(0x2b2)]('.period-tab')[_0x3eba0d(0x205)](_0x12205d=>_0x12205d[_0x31f69f(0x1d5)]['remove'](_0x31f69f(0x38a))),_0xa2b518['classList'][_0x31f69f(0x383)](_0x3eba0d(0x38a));const _0x981408=document['getElementById'](_0x3eba0d(0x1d3));if(_0x981408)_0x981408[_0x31f69f(0x264)][_0x31f69f(0x218)]=_0x5ef266===_0x31f69f(0x1ab)?_0x3eba0d(0x25d):_0x31f69f(0x24c);renderSummary();};function getDateRange(_0x407545){const _0x3c3b1b=_0x557a,_0x138785=_0x557a,_0x59aaa6=new Date(),_0x14ce9a=[];function _0x5ad59b(_0x30c201){const _0x596a0a=_0x557a,_0x28830c=_0x557a,_0x2fbfcf=_0x30c201['getFullYear'](),_0x189206=String(_0x30c201['getMonth']()+0x1)['padStart'](0x2,'0'),_0x82b8cf=String(_0x30c201[_0x596a0a(0x394)]())[_0x596a0a(0x1e2)](0x2,'0');return _0x2fbfcf+'-'+_0x189206+'-'+_0x82b8cf;}if(_0x407545===_0x3c3b1b(0x19b))return[_0x5ad59b(_0x59aaa6)];if(_0x407545==='custom'){const _0x5024a9=document[_0x3c3b1b(0x3ca)](_0x138785(0x111))?.['value'],_0x4ecb88=document[_0x3c3b1b(0x3ca)]('summaryDateTo')?.['value'];if(!_0x5024a9||!_0x4ecb88)return[_0x5ad59b(_0x59aaa6)];const _0xfb6764=new Date(_0x5024a9+_0x3c3b1b(0x201)),_0x32f5b9=new Date(_0x4ecb88+_0x138785(0x201)),_0x350784=new Date(_0xfb6764);while(_0x350784<=_0x32f5b9){_0x14ce9a['push'](_0x5ad59b(_0x350784)),_0x350784[_0x3c3b1b(0xfe)](_0x350784[_0x138785(0x394)]()+0x1);}return _0x14ce9a['length']?_0x14ce9a:[_0x5ad59b(_0x59aaa6)];}const _0x4bb320=_0x407545===_0x3c3b1b(0x33c)?0x6:0x1d;for(let _0x5d3dba=_0x4bb320;_0x5d3dba>=0x0;_0x5d3dba--){const _0x5e820e=new Date(_0x59aaa6);_0x5e820e['setDate'](_0x5e820e['getDate']()-_0x5d3dba),_0x14ce9a['push'](_0x5ad59b(_0x5e820e));}return _0x14ce9a;}window['renderSummary']=function(){const _0x36a4f0=_0x557a,_0x4c032f=_0x557a,_0x123cce=getDateRange(currentPeriod),_0x3e89da=orders[_0x36a4f0(0x26e)](_0x27976e=>_0x123cce['includes'](_0x27976e[_0x36a4f0(0x22e)])),_0x333cf0=_0x3e89da['reduce']((_0x5f492b,_0x441090)=>_0x5f492b+_0x441090['price']*_0x441090['qty'],0x0),_0x157e4c=_0x3e89da[_0x4c032f(0x26e)](_0x5c84cf=>_0x5c84cf[_0x4c032f(0x11f)])[_0x4c032f(0x170)]((_0x2d190b,_0x59ccbc)=>_0x2d190b+_0x59ccbc[_0x36a4f0(0x12f)]*_0x59ccbc[_0x4c032f(0x254)],0x0),_0x2f3cbc=_0x333cf0-_0x157e4c,_0x4b7788=_0x3e89da[_0x4c032f(0x3d2)],_0x2ad5b8=new Set(_0x3e89da[_0x36a4f0(0x3c2)](_0x1d0952=>_0x1d0952[_0x36a4f0(0x351)]))['size'],_0x2eafe2={};_0x3e89da['forEach'](_0x17ab51=>{const _0x432592=_0x557a,_0x11e73b=_0x557a;if(!_0x2eafe2[_0x17ab51['item']])_0x2eafe2[_0x17ab51['item']]={'count':0x0,'total':0x0};_0x2eafe2[_0x17ab51[_0x432592(0x3e0)]]['count']+=_0x17ab51['qty'],_0x2eafe2[_0x17ab51['item']][_0x11e73b(0x381)]+=_0x17ab51[_0x11e73b(0x12f)]*_0x17ab51[_0x432592(0x254)];});const _0xc7aa80=Object[_0x4c032f(0x376)](_0x2eafe2)[_0x36a4f0(0x140)]((_0x90cb6c,_0x1d300a)=>_0x1d300a[0x1][_0x4c032f(0x15f)]-_0x90cb6c[0x1][_0x36a4f0(0x15f)])[_0x36a4f0(0x2d7)](0x0,0x5);let _0x582bb4='';if(currentPeriod!=='daily'){const _0x563a9d=_0x123cce['map'](_0x1ad2ab=>({'date':_0x1ad2ab,'total':orders['filter'](_0x3a037d=>_0x3a037d[_0x4c032f(0x22e)]===_0x1ad2ab)[_0x36a4f0(0x170)]((_0x4cb6d1,_0x1e0e07)=>_0x4cb6d1+_0x1e0e07[_0x36a4f0(0x12f)]*_0x1e0e07[_0x4c032f(0x254)],0x0)})),_0x427c4a=Math[_0x4c032f(0x21e)](..._0x563a9d['map'](_0x4f2f91=>_0x4f2f91['total']),0x1),_0x1cd0d4=currentPeriod===_0x36a4f0(0x33c)?_0x563a9d:_0x563a9d['filter']((_0x475274,_0xe4ee7c)=>_0xe4ee7c%0x3===0x0||_0xe4ee7c===_0x563a9d[_0x36a4f0(0x3d2)]-0x1);_0x582bb4=_0x36a4f0(0x363)+_0x1cd0d4[_0x4c032f(0x3c2)](_0x239b96=>{const _0x587cd4=_0x557a,_0xba9d72=_0x557a,_0x5d00af=Math['max'](Math[_0x587cd4(0x2e9)](_0x239b96[_0xba9d72(0x381)]/_0x427c4a*0x48),0x3),_0x31050d=_0x239b96['date']===today(),_0x3551e7=currentPeriod===_0xba9d72(0x33c)?new Date(_0x239b96['date']+'T00:00:00')['toLocaleDateString'](_0xba9d72(0x3bd),{'weekday':_0x587cd4(0x2b6)}):_0x239b96[_0xba9d72(0x22e)][_0x587cd4(0x246)]('-')[0x2];return'<div\x20class=\x22bar-wrap\x22><div\x20class=\x22bar\x20'+(_0x31050d?_0x587cd4(0x2d2):'')+'\x22\x20style=\x22height:'+_0x5d00af+'px\x22\x20title=\x22'+rupiah(_0x239b96['total'])+'\x22></div><div\x20class=\x22bar-label\x22>'+_0x3551e7+_0xba9d72(0x3c8);})[_0x4c032f(0x27b)]('')+'\x0a\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20</div>';}const _0x43d1ec={};_0x3e89da['forEach'](_0x551861=>{const _0x2216e8=_0x557a,_0x2106b5=_0x557a;if(!_0x43d1ec[_0x551861['buyer']])_0x43d1ec[_0x551861[_0x2216e8(0x351)]]={'total':0x0,'paid':0x0,'count':0x0};_0x43d1ec[_0x551861['buyer']]['total']+=_0x551861[_0x2106b5(0x12f)]*_0x551861[_0x2216e8(0x254)],_0x43d1ec[_0x551861[_0x2106b5(0x351)]][_0x2106b5(0x15f)]+=0x1;if(_0x551861[_0x2106b5(0x11f)])_0x43d1ec[_0x551861[_0x2216e8(0x351)]][_0x2106b5(0x11f)]+=_0x551861['price']*_0x551861['qty'];});const _0x411c1a=currentPeriod===_0x36a4f0(0x19b)?'Hari\x20Ini':currentPeriod===_0x36a4f0(0x33c)?_0x4c032f(0x2d3):currentPeriod==='monthly'?_0x36a4f0(0x193):((()=>{const _0x1480a7=_0x557a,_0x209d5d=_0x557a,_0x362741=document[_0x1480a7(0x3ca)]('summaryDateFrom')?.[_0x1480a7(0x3a5)],_0x2a75d9=document[_0x209d5d(0x3ca)]('summaryDateTo')?.[_0x209d5d(0x3a5)];return _0x362741&&_0x2a75d9?_0x362741+'\x20s/d\x20'+_0x2a75d9:'Periode\x20Kustom';})()),_0x296dda=document[_0x36a4f0(0x3ca)](_0x36a4f0(0x163)),_0x3489c4=document[_0x4c032f(0x250)]&&document['activeElement']['id']===_0x4c032f(0x163),_0x21227f=_0x296dda?_0x296dda[_0x36a4f0(0x3a5)]:'';document[_0x4c032f(0x3ca)](_0x4c032f(0x2f2))[_0x4c032f(0x159)]='\x0a\x20\x20\x20\x20<div\x20style=\x22font-size:12px;font-weight:600;color:var(--text3);margin-bottom:12px;text-transform:uppercase;letter-spacing:0.5px\x22>'+_0x411c1a+_0x4c032f(0x3c4)+rupiah(_0x333cf0)+'</div><div\x20class=\x22stat-sub\x22>'+_0x4b7788+_0x36a4f0(0x29b)+rupiah(_0x157e4c)+'</div><div\x20class=\x22stat-sub\x22>'+(_0x157e4c>0x0?Math['round'](_0x157e4c/_0x333cf0*0x64):0x0)+_0x36a4f0(0x3ba)+rupiah(_0x2f3cbc)+'</div><div\x20class=\x22stat-sub\x22>piutang</div></div>\x0a\x20\x20\x20\x20\x20\x20<div\x20class=\x22stat-card\x22><div\x20class=\x22stat-label\x22>Jumlah\x20Pembeli</div><div\x20class=\x22stat-value\x20blue\x22>'+_0x2ad5b8+_0x4c032f(0x24b)+_0x582bb4+_0x4c032f(0x2c1)+(_0xc7aa80[_0x36a4f0(0x3d2)]>0x0?_0x4c032f(0x377)+_0xc7aa80[_0x4c032f(0x3c2)](([_0xedcc40,_0x537aca],_0x75c5c8)=>'\x0a\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22flex\x20justify-between\x20items-center\x22\x20style=\x22padding:8px\x200;border-bottom:'+(_0x75c5c8<_0xc7aa80[_0x36a4f0(0x3d2)]-0x1?_0x36a4f0(0x36b):'none')+_0x36a4f0(0x35b)+['🥇','🥈','🥉',_0x4c032f(0x3a9),_0x36a4f0(0x3c0)][_0x75c5c8]+'\x20'+escUtb(_0xedcc40)+'</span><div\x20style=\x22font-size:11px;color:var(--text3)\x22>Terjual\x20'+_0x537aca[_0x36a4f0(0x15f)]+_0x36a4f0(0x15b)+rupiah(_0x537aca['total'])+_0x36a4f0(0x27e))[_0x36a4f0(0x27b)]('')+'\x0a\x20\x20\x20\x20</div>':'')+_0x36a4f0(0x2c1)+(Object['keys'](_0x43d1ec)[_0x36a4f0(0x3d2)]>0x0?_0x36a4f0(0x2a2)+escUtb(_0x21227f)+_0x4c032f(0x10b)+((()=>{const _0x22f938=_0x557a,_0x205a37=_0x557a;let _0x40ddd2=Object['entries'](_0x43d1ec);if(_0x21227f[_0x22f938(0x1c5)]())_0x40ddd2=_0x40ddd2['filter'](([_0x29b154])=>_0x29b154['toLowerCase']()[_0x22f938(0x35c)](_0x21227f[_0x205a37(0x3af)]()['trim']()));_0x40ddd2=_0x40ddd2['sort']((_0x26a519,_0x52a3f7)=>{const _0x17df65=_0x557a,_0x3ffcfa=_0x557a,_0x1bf5df=_0x26a519[0x0][_0x17df65(0x3af)](),_0x2fa39e=_0x52a3f7[0x0]['toLowerCase']();return ringSortMode==='asc'?_0x1bf5df['localeCompare'](_0x2fa39e,'id'):_0x2fa39e[_0x3ffcfa(0x26b)](_0x1bf5df,'id');});if(!_0x40ddd2['length'])return'<div\x20style=\x22text-align:center;color:var(--text3);font-size:13px;padding:12px\x200\x22>Tidak\x20ada\x20data</div>';return _0x40ddd2[_0x205a37(0x3c2)](([_0x5b0e1c,_0x4bd3d3],_0x49d47f)=>{const _0x302767=_0x557a,_0x5bb5ef=_0x557a,_0x6424a5=_0x4bd3d3['paid']>=_0x4bd3d3[_0x302767(0x381)];return'<div\x20class=\x22flex\x20justify-between\x20items-center\x20summary-buyer-row\x20'+(_0x6424a5?'all-paid':'')+_0x5bb5ef(0x142)+(_0x6424a5?_0x302767(0x267):'0')+';border-bottom:'+(_0x49d47f<_0x40ddd2[_0x302767(0x3d2)]-0x1?_0x302767(0x36b):'none')+_0x302767(0x38f)+escUtb(_0x5b0e1c)+(_0x6424a5?_0x5bb5ef(0x3dc):'')+_0x5bb5ef(0x1f1)+(_0x6424a5?_0x302767(0x2c5):_0x5bb5ef(0x3de))+_0x302767(0x199)+_0x4bd3d3[_0x5bb5ef(0x15f)]+_0x302767(0x128)+rupiah(_0x4bd3d3['paid'])+'</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22font-size:13px;font-weight:700;font-family:\x27DM\x20Mono\x27,monospace;color:'+(_0x6424a5?'var(--green-dark)':'var(--text)')+'\x22>'+rupiah(_0x4bd3d3['total'])+_0x5bb5ef(0x3d5);})['join']('');})())+_0x4c032f(0x27c):_0x36a4f0(0x39d))+_0x36a4f0(0x1dc);if(_0x3489c4){const _0x4ba52f=document[_0x36a4f0(0x3ca)](_0x4c032f(0x163));_0x4ba52f&&(_0x4ba52f['focus'](),_0x4ba52f['setSelectionRange'](_0x21227f[_0x36a4f0(0x3d2)],_0x21227f[_0x36a4f0(0x3d2)]));}};const BUYER_KEY_SEP='␟';function buyerGroupKey(_0x524457){const _0x187f9f=_0x557a,_0x3abd9c=_0x557a,_0x5046bb=(_0x524457[_0x187f9f(0x351)]||'')[_0x3abd9c(0x1c5)](),_0x40e508=(_0x524457['lokasi']||'')['trim']();return _0x5046bb+BUYER_KEY_SEP+_0x40e508;}function buyerGroupParts(_0x33d655){const _0x1b8a4e=_0x557a,_0x439016=_0x33d655['indexOf'](BUYER_KEY_SEP);return _0x439016===-0x1?{'name':_0x33d655,'lokasi':''}:{'name':_0x33d655[_0x1b8a4e(0x2d7)](0x0,_0x439016),'lokasi':_0x33d655['slice'](_0x439016+0x1)};}function buyerGroupLabel(_0x1405cd,_0xcbd7a8){const _0x181e64=_0x557a;return _0xcbd7a8?_0x1405cd+_0x181e64(0x11b)+_0xcbd7a8:_0x1405cd;}function jsStr(_0xdfa1cc){const _0x218807=_0x557a;return String(_0xdfa1cc)[_0x218807(0x30a)](/\\/g,'\x5c\x5c')['replace'](/'/g,'\x5c\x27');}function updateTagihanItemDropdown(_0x1153d1){const _0x31fe76=_0x557a,_0x2340b7=_0x557a,_0x3f7f1b=document[_0x31fe76(0x3ca)](_0x2340b7(0x354));if(!_0x3f7f1b)return;const _0x36bd8f=_0x3f7f1b[_0x31fe76(0x3a5)],_0xfb939d=[...new Set(_0x1153d1[_0x31fe76(0x3c2)](_0x4ce9cb=>_0x4ce9cb['item'])['filter'](Boolean))][_0x2340b7(0x140)]();let _0x43cbd6='<option\x20value=\x22\x22>--\x20Pilih\x20Item\x20untuk\x20Direkap\x20--</option>';_0xfb939d[_0x2340b7(0x205)](_0x83fb27=>{const _0x15b33f=_0x557a,_0x49d4cf=_0x557a,_0x328434=_0x1153d1['filter'](_0x1f98f6=>_0x1f98f6[_0x15b33f(0x3e0)]===_0x83fb27)[_0x49d4cf(0x170)]((_0x2b716c,_0x533a78)=>_0x2b716c+(_0x533a78['qty']||0x1),0x0);_0x43cbd6+='<option\x20value=\x22'+jsStr(_0x83fb27)+'\x22>'+_0x83fb27+'\x20('+_0x328434+_0x49d4cf(0x2e5);}),_0x3f7f1b['innerHTML']=_0x43cbd6;if(_0xfb939d['includes'](_0x36bd8f))_0x3f7f1b[_0x2340b7(0x3a5)]=_0x36bd8f;showRekapItem();}window[_0x4599b9(0x380)]=function(){const _0x1f2089=_0x557a,_0x26c7fb=_0x557a,_0x2ce402=document['getElementById']('tagihanItemSelect'),_0x1f892b=document[_0x1f2089(0x3ca)]('tagihanItemPreview');if(!_0x2ce402||!_0x1f892b)return;const _0x18cc5c=_0x2ce402[_0x1f2089(0x3a5)];if(!_0x18cc5c){_0x1f892b['style']['display']='none';return;}const _0x50ffbc=getFilterDates(tagihanDateMode,_0x26c7fb(0x344),'tagihanDateTo'),_0x33d27e=filterByDateRange(orders,_0x50ffbc)[_0x1f2089(0x26e)](_0x4b2712=>_0x4b2712[_0x1f2089(0x3e0)]===_0x18cc5c);if(!_0x33d27e[_0x1f2089(0x3d2)]){_0x1f892b[_0x26c7fb(0x264)]['display']='none';return;}const _0xbe83ec={};let _0x37c0fb=0x0,_0x1f948b=0x0;_0x33d27e['forEach'](_0x5c7beb=>{const _0x563fd6=_0x557a,_0x45f6be=_0x557a,_0x3f5417=buyerGroupKey(_0x5c7beb);if(!_0xbe83ec[_0x3f5417])_0xbe83ec[_0x3f5417]={'name':_0x5c7beb[_0x563fd6(0x351)],'lokasi':_0x5c7beb[_0x563fd6(0x258)],'qty':0x0,'total':0x0,'unpaid':0x0};_0xbe83ec[_0x3f5417]['qty']+=_0x5c7beb[_0x563fd6(0x254)]||0x1,_0xbe83ec[_0x3f5417][_0x563fd6(0x381)]+=_0x5c7beb[_0x45f6be(0x12f)]*(_0x5c7beb['qty']||0x1);if(!_0x5c7beb[_0x45f6be(0x11f)])_0xbe83ec[_0x3f5417][_0x563fd6(0x1b0)]+=_0x5c7beb[_0x563fd6(0x12f)]*(_0x5c7beb['qty']||0x1);_0x37c0fb+=_0x5c7beb['qty']||0x1,_0x1f948b+=_0x5c7beb['price']*(_0x5c7beb[_0x563fd6(0x254)]||0x1);});const _0x148415=getTagihanPeriodLabel();let _0x473fec=_0x1f2089(0x122)+_0x18cc5c+'*\x0a';_0x473fec+=_0x26c7fb(0x390)+_0x148415+_0x26c7fb(0x19a),Object['values'](_0xbe83ec)[_0x26c7fb(0x140)]((_0x3d137f,_0x1e0bec)=>_0x3d137f[_0x1f2089(0xf9)][_0x1f2089(0x26b)](_0x1e0bec[_0x1f2089(0xf9)],'id'))['forEach']((_0x10bd38,_0x100dba)=>{const _0xc07f69=_0x557a,_0x345614=_0x557a,_0xb5b52b=_0x10bd38[_0xc07f69(0x1b0)]>0x0?_0x345614(0x315):_0xc07f69(0x2a1),_0x2ec3ff=buyerGroupLabel(_0x10bd38[_0xc07f69(0xf9)],_0x10bd38[_0x345614(0x258)]);_0x473fec+=_0x100dba+0x1+_0x345614(0x36f)+_0x2ec3ff+_0x345614(0x1dd)+_0x10bd38[_0x345614(0x254)]+'\x20porsi\x20('+_0xb5b52b+')\x0a';}),_0x473fec+=_0x1f2089(0x2cd),_0x473fec+=_0x1f2089(0x331)+_0x37c0fb+'\x20porsi*\x0a',_0x473fec+=_0x26c7fb(0x21f)+rupiah(_0x1f948b)+'*\x0a';const _0x494ad0=_0x473fec[_0x26c7fb(0x30a)](/\\/g,'\x5c\x5c')['replace'](/`/g,'\x5c`');_0x1f892b[_0x26c7fb(0x159)]=_0x1f2089(0x37e)+_0x473fec+'</pre>\x0a\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20<div\x20class=\x22bill-actions\x22>\x0a\x20\x20\x20\x20\x20\x20<button\x20class=\x22btn\x20btn-ghost\x20btn-sm\x22\x20style=\x22background:white\x22\x20onclick=\x22copyBill(`'+_0x494ad0+'`)\x22>📋\x20Copy\x20Rekap</button>\x0a\x20\x20\x20\x20\x20\x20<button\x20class=\x22btn\x20btn-primary\x20btn-sm\x22\x20style=\x22background:#6D28D9\x22\x20onclick=\x22shareBill(`'+_0x494ad0+'`)\x22>📤\x20Share\x20/\x20WA</button>\x0a\x20\x20\x20\x20</div>\x0a\x20\x20',_0x1f892b[_0x1f2089(0x264)][_0x26c7fb(0x218)]='block';},window[_0x4599b9(0x2ed)]=function(){const _0x59cd7e=_0x557a,_0x4886a8=_0x557a,_0x457cb1=getFilterDates(tagihanDateMode,'tagihanDateFrom','tagihanDateTo'),_0xd8f016=filterByDateRange(orders,_0x457cb1),_0x4fe3b6={};updateTagihanItemDropdown(_0xd8f016),_0xd8f016[_0x59cd7e(0x205)](_0x15fcf5=>{const _0x1e2f4d=_0x557a,_0x17fd99=_0x557a,_0x290130=buyerGroupKey(_0x15fcf5);if(!_0x4fe3b6[_0x290130]){const {name:_0x593579,lokasi:_0x4904d}=buyerGroupParts(_0x290130);_0x4fe3b6[_0x290130]={'name':_0x593579,'lokasi':_0x4904d,'total':0x0,'count':0x0,'unpaid':0x0};}_0x4fe3b6[_0x290130][_0x1e2f4d(0x381)]+=_0x15fcf5[_0x1e2f4d(0x12f)]*_0x15fcf5[_0x17fd99(0x254)],_0x4fe3b6[_0x290130][_0x17fd99(0x15f)]+=0x1;if(!_0x15fcf5[_0x17fd99(0x11f)])_0x4fe3b6[_0x290130]['unpaid']+=_0x15fcf5[_0x1e2f4d(0x12f)]*_0x15fcf5['qty'];});const _0x28d2ad=document[_0x59cd7e(0x3ca)](_0x4886a8(0xfb));if(_0x28d2ad)_0x28d2ad['style']['display']=tagihanDateMode!==_0x4886a8(0x238)?_0x4886a8(0x3a3):_0x59cd7e(0x24c);const _0x23a9d2=Object[_0x59cd7e(0xf7)](_0x4fe3b6)['reduce']((_0x4a41d6,_0x1c8f63)=>_0x4a41d6+_0x1c8f63[_0x59cd7e(0x1b0)],0x0),_0x23d2e2=Object[_0x59cd7e(0xf7)](_0x4fe3b6)[_0x4886a8(0x26e)](_0xd5f346=>_0xd5f346['unpaid']>0x0)[_0x59cd7e(0x3d2)],_0x18c497=document['getElementById'](_0x4886a8(0x3a0));_0x23d2e2>0x0?_0x18c497['innerHTML']='\x0a\x20\x20\x20\x20\x20\x20<div\x20style=\x22background:linear-gradient(135deg,#FFF0EB,#FFE4D9);border:1.5px\x20solid\x20#FFB899;border-radius:var(--radius);padding:14px\x2016px;margin-bottom:14px\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22display:flex;align-items:center;justify-content:space-between;margin-bottom:10px\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22font-size:13px;font-weight:800;color:var(--brand)\x22>⏳\x20'+_0x23d2e2+_0x59cd7e(0x339)+rupiah(_0x23a9d2)+_0x4886a8(0x1b4):_0x18c497[_0x4886a8(0x159)]='';const _0x28de67=document[_0x59cd7e(0x3ca)]('buyerList');if(!Object[_0x4886a8(0x19f)](_0x4fe3b6)[_0x59cd7e(0x3d2)]){const _0x55168a=tagihanDateMode!=='today'?_0x4886a8(0x1b5):_0x4886a8(0x1bf);_0x28de67[_0x59cd7e(0x159)]=_0x4886a8(0x2a6)+_0x55168a+_0x4886a8(0x3c8),document[_0x4886a8(0x3ca)](_0x4886a8(0x10f))[_0x4886a8(0x159)]='';return;}const _0x9b89c5=document[_0x4886a8(0x3ca)](_0x59cd7e(0x100)),_0x58745e=_0x9b89c5?_0x9b89c5['value'][_0x4886a8(0x3af)]()[_0x59cd7e(0x1c5)]():'';let _0x2c509d=Object[_0x59cd7e(0x376)](_0x4fe3b6);_0x58745e&&(_0x2c509d=_0x2c509d['filter'](([,_0x1f62da])=>_0x1f62da[_0x4886a8(0xf9)][_0x59cd7e(0x3af)]()['includes'](_0x58745e)||_0x1f62da['lokasi']['toLowerCase']()[_0x4886a8(0x35c)](_0x58745e)));_0x2c509d=_0x2c509d['sort']((_0x188818,_0x5285d1)=>{const _0x58b2a2=_0x557a,_0x5bcd14=_0x557a;let _0x3b67a3,_0x6753d7;if(tagihanSortField===_0x58b2a2(0x381))return _0x3b67a3=_0x188818[0x1]['total'],_0x6753d7=_0x5285d1[0x1][_0x58b2a2(0x381)],tagihanSortMode===_0x5bcd14(0x1f0)?_0x3b67a3-_0x6753d7:_0x6753d7-_0x3b67a3;else{if(tagihanSortField===_0x5bcd14(0x1b0))return _0x3b67a3=_0x188818[0x1]['unpaid'],_0x6753d7=_0x5285d1[0x1][_0x58b2a2(0x1b0)],tagihanSortMode===_0x58b2a2(0x1f0)?_0x3b67a3-_0x6753d7:_0x6753d7-_0x3b67a3;else{if(tagihanSortField==='count')return _0x3b67a3=_0x188818[0x1]['count'],_0x6753d7=_0x5285d1[0x1]['count'],tagihanSortMode===_0x58b2a2(0x1f0)?_0x3b67a3-_0x6753d7:_0x6753d7-_0x3b67a3;else{const _0x4fe556=(_0x188818[0x1][_0x58b2a2(0xf9)]+_0x188818[0x1]['lokasi'])[_0x58b2a2(0x3af)](),_0x4321eb=(_0x5285d1[0x1]['name']+_0x5285d1[0x1][_0x58b2a2(0x258)])[_0x5bcd14(0x3af)]();return tagihanSortMode==='asc'?_0x4fe556[_0x58b2a2(0x26b)](_0x4321eb,'id'):_0x4321eb[_0x5bcd14(0x26b)](_0x4fe556,'id');}}}});if(!_0x2c509d[_0x59cd7e(0x3d2)]){_0x28de67['innerHTML']=_0x4886a8(0x320);return;}_0x28de67['innerHTML']='<div\x20class=\x22buyer-select\x22>'+_0x2c509d[_0x59cd7e(0x3c2)](([_0x34e9ec,_0x2f14a2])=>{const _0x4518a2=_0x557a,_0x4caa03=_0x557a,_0xf3c94b=_0x2f14a2['unpaid']===0x0,_0x18ee64=getDepositTotalByName(_0x2f14a2[_0x4518a2(0xf9)]),_0x4cf1e3=getDepositUsedByName(_0x2f14a2['name']),_0x532be8=_0x18ee64-_0x4cf1e3,_0x2e4254=_0x18ee64>0x0?_0x4518a2(0x3b6)+rupiah(_0x532be8)+'</span>':'',_0x757f36=buyerGroupLabel(_0x2f14a2[_0x4518a2(0xf9)],_0x2f14a2['lokasi']);return _0x4518a2(0x2fa)+(selectedBuyer===_0x34e9ec?_0x4518a2(0x1e1):'')+'\x20'+(_0xf3c94b?_0x4caa03(0x1f5):'')+_0x4caa03(0x11a)+escUtb(jsStr(_0x34e9ec))+_0x4518a2(0x388)+(_0x2f14a2[_0x4caa03(0x1b0)]>0x0?_0x4518a2(0x17c):_0x4caa03(0x127))+'\x22>'+initials(_0x2f14a2[_0x4518a2(0xf9)])+_0x4518a2(0x25f)+escUtb(_0x757f36)+(_0xf3c94b?'\x20<span\x20style=\x22font-size:12px;background:#BBF7D0;color:#15803D;padding:1px\x207px;border-radius:10px;font-weight:700\x22>✓\x20LUNAS</span>':'')+_0x2e4254+'</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22buyer-total\x22>'+_0x2f14a2[_0x4518a2(0x15f)]+_0x4518a2(0x3b3)+rupiah(_0x2f14a2[_0x4caa03(0x381)])+_0x4caa03(0x1bb)+(_0x2f14a2['unpaid']>0x0?_0x4518a2(0x1ea)+rupiah(_0x2f14a2[_0x4518a2(0x1b0)])+_0x4caa03(0x16a):'<span\x20style=\x22color:#15803D;font-weight:700\x22>✅\x20Lunas\x20semua</span>')+_0x4518a2(0xff);})['join']('')+'</div>';if(selectedBuyer)renderBill(selectedBuyer);},window[_0x4599b9(0x152)]=function(_0x32d1b9){const _0x57a7ba=_0x557a;selectedBuyer=_0x32d1b9,window[_0x57a7ba(0x2ed)](),renderBill(_0x32d1b9);};function buildBillText(_0x3d59c8,_0x34bc83){const _0x58524d=_0x557a,_0x124d68=_0x557a,{name:_0x31fd10,lokasi:_0x27a824}=buyerGroupParts(_0x3d59c8),_0x7876be=getFilterDates(tagihanDateMode,_0x58524d(0x344),_0x58524d(0x342)),_0x403033=filterByDateRange(orders,_0x7876be),_0x459c65=_0x403033['filter'](_0x508dbb=>buyerGroupKey(_0x508dbb)===_0x3d59c8&&(_0x34bc83?!_0x508dbb['paid']:!![]));if(!_0x459c65['length'])return null;const _0x4d9bf9=_0x459c65[_0x58524d(0x170)]((_0xac5ce4,_0x4fa509)=>_0xac5ce4+_0x4fa509['price']*_0x4fa509[_0x58524d(0x254)],0x0),_0x43c483=new Date(),_0x479f90=_0x43c483['toLocaleDateString']('id-ID',{'day':_0x124d68(0x25e),'month':_0x58524d(0x2f0),'year':'numeric'}),_0x130a95=_0x43c483['toLocaleTimeString'](_0x124d68(0x3bd),{'hour':'2-digit','minute':'2-digit'}),_0xbc2094=getTagihanPeriodLabel(),_0x229e5a=buyerGroupLabel(_0x31fd10,_0x27a824);let _0x5a30c3=_0x58524d(0x39f)+_0xbc2094+_0x58524d(0x160)+_0x479f90+',\x20'+_0x130a95+_0x58524d(0x165)+_0x229e5a+_0x124d68(0x37c);return _0x459c65['forEach'](_0xfd4e9c=>{const _0x1a9c95=_0x557a,_0x2fb027=_0x557a,_0x55d8ab=_0xfd4e9c[_0x1a9c95(0x12f)]*_0xfd4e9c[_0x1a9c95(0x254)];_0x5a30c3+='•\x20'+_0xfd4e9c[_0x2fb027(0x3e0)];if(_0xfd4e9c[_0x2fb027(0x254)]>0x1)_0x5a30c3+=_0x1a9c95(0x191)+_0xfd4e9c[_0x2fb027(0x254)]+')';if(_0xfd4e9c[_0x1a9c95(0x378)])_0x5a30c3+='\x20['+_0xfd4e9c[_0x1a9c95(0x378)]+']';_0x5a30c3+='\x0a\x20\x20📅\x20'+formatTanggalIndo(_0xfd4e9c[_0x1a9c95(0x22e)]),_0x5a30c3+=_0x1a9c95(0x1dc)+rupiah(_0xfd4e9c['price'])+(_0xfd4e9c['qty']>0x1?_0x1a9c95(0x2ad)+_0xfd4e9c['qty']+_0x2fb027(0x117)+rupiah(_0x55d8ab):''),_0x5a30c3+=_0xfd4e9c[_0x1a9c95(0x11f)]?'\x20✅':'\x20⏳',_0x5a30c3+='\x0a';}),_0x5a30c3+='━━━━━━━━━━━━━━━━━━━\x0a💰\x20TOTAL:\x20*'+rupiah(_0x4d9bf9)+'*\x0a',_0x5a30c3+=_0x34bc83?'⏳\x20Status:\x20*BELUM\x20LUNAS*\x0a':_0x459c65[_0x58524d(0x3e1)](_0x5858f5=>_0x5858f5['paid'])?_0x58524d(0x1a0):'⏳\x20Ada\x20yang\x20belum\x20lunas\x0a',_0x5a30c3+=_0x58524d(0x3e5),_0x5a30c3;}function renderBill(_0x22804f){const _0x295075=_0x557a,_0x4dd83c=_0x557a,_0x5eaaf1=buildBillText(_0x22804f,![]);if(!_0x5eaaf1)return;const {name:_0x3764c4,lokasi:_0x580af6}=buyerGroupParts(_0x22804f),_0x540f59=buyerGroupLabel(_0x3764c4,_0x580af6),_0x669107=_0x5eaaf1[_0x295075(0x30a)](/\\/g,'\x5c\x5c')[_0x4dd83c(0x30a)](/`/g,'\x5c`');document[_0x295075(0x3ca)]('billPreview')['innerHTML']=_0x295075(0x2d1)+escUtb(_0x540f59)+_0x4dd83c(0x307)+_0x5eaaf1+_0x295075(0x116)+_0x669107+_0x4dd83c(0x119)+_0x669107+'`)\x22>📤\x20Share\x20/\x20WA</button>\x0a\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20</div>';}function buildAllUnpaidText(){const _0x10a3a7=_0x557a,_0x224edf=_0x557a,_0x3b892d=getFilterDates(tagihanDateMode,_0x10a3a7(0x344),_0x224edf(0x342)),_0x3114e6=filterByDateRange(orders,_0x3b892d)['filter'](_0x27e070=>!_0x27e070[_0x10a3a7(0x11f)]),_0x408d2e=[...new Set(_0x3114e6[_0x10a3a7(0x3c2)](_0x23b6dd=>buyerGroupKey(_0x23b6dd)))];if(!_0x408d2e[_0x224edf(0x3d2)])return null;const _0x4fca59=new Date(),_0xf20e62=_0x4fca59[_0x10a3a7(0x23a)]('id-ID',{'day':'numeric','month':'long','year':_0x10a3a7(0x25e)}),_0x31cb2a=_0x4fca59['toLocaleTimeString'](_0x10a3a7(0x3bd),{'hour':'2-digit','minute':_0x224edf(0x276)}),_0x97e2dd=getTagihanPeriodLabel();let _0x3b1e97='🍉\x20*JAJANYUK\x20—\x20REKAP\x20PESANAN*\x0a📅\x20Periode:\x20'+_0x97e2dd+_0x10a3a7(0x160)+_0xf20e62+',\x20'+_0x31cb2a+'\x0a━━━━━━━━━━━━━━━━━━━\x0a';const _0x4e5016={'name':_0x224edf(0x1f4),'total':_0x10a3a7(0x285),'unpaid':'Belum\x20Bayar','count':'Jml\x20Item'},_0x75ccdd=tagihanSortMode===_0x10a3a7(0x1f0)?'↑\x20Terkecil->Terbesar':'↓\x20Terbesar->Terkecil',_0x122456=tagihanSortField===_0x224edf(0xf9)?tagihanSortMode===_0x224edf(0x1f0)?_0x224edf(0x28d):_0x224edf(0x2a7):(_0x4e5016[tagihanSortField]||'')+'\x20'+_0x75ccdd;_0x3b1e97+=_0x224edf(0x232)+_0x122456+'\x0a━━━━━━━━━━━━━━━━━━━\x0a';const _0x1b0613={};_0x408d2e[_0x10a3a7(0x205)](_0x3a5708=>{const _0x5258c7=_0x557a,_0x2a1c99=_0x557a,_0x1d8ee9=_0x3114e6['filter'](_0x364e9e=>buyerGroupKey(_0x364e9e)===_0x3a5708),{name:_0x22bc6e,lokasi:_0x207bb8}=buyerGroupParts(_0x3a5708);_0x1b0613[_0x3a5708]={'name':_0x22bc6e,'lokasi':_0x207bb8,'orders':_0x1d8ee9,'total':_0x1d8ee9['reduce']((_0x2cd394,_0x39285b)=>_0x2cd394+_0x39285b[_0x5258c7(0x12f)]*_0x39285b['qty'],0x0),'count':_0x1d8ee9[_0x5258c7(0x3d2)],'unpaid':_0x1d8ee9['reduce']((_0x5201be,_0x1e7625)=>_0x5201be+_0x1e7625['price']*_0x1e7625[_0x2a1c99(0x254)],0x0)};});const _0x246f47=Object['keys'](_0x1b0613)[_0x224edf(0x140)]((_0x4c929f,_0x43ddf4)=>{const _0x277f11=_0x557a,_0x4f7001=_0x557a;if(tagihanSortField===_0x277f11(0x381)||tagihanSortField===_0x277f11(0x1b0))return tagihanSortMode==='asc'?_0x1b0613[_0x4c929f][_0x277f11(0x381)]-_0x1b0613[_0x43ddf4][_0x277f11(0x381)]:_0x1b0613[_0x43ddf4]['total']-_0x1b0613[_0x4c929f][_0x4f7001(0x381)];else{if(tagihanSortField===_0x277f11(0x15f))return tagihanSortMode===_0x4f7001(0x1f0)?_0x1b0613[_0x4c929f][_0x277f11(0x15f)]-_0x1b0613[_0x43ddf4]['count']:_0x1b0613[_0x43ddf4][_0x277f11(0x15f)]-_0x1b0613[_0x4c929f]['count'];else{const _0xc2663a=(_0x1b0613[_0x4c929f][_0x4f7001(0xf9)]+_0x1b0613[_0x4c929f][_0x4f7001(0x258)])[_0x4f7001(0x3af)](),_0x2d747b=(_0x1b0613[_0x43ddf4]['name']+_0x1b0613[_0x43ddf4]['lokasi'])['toLowerCase']();return tagihanSortMode===_0x277f11(0x1f0)?_0xc2663a[_0x4f7001(0x26b)](_0x2d747b,'id'):_0x2d747b[_0x277f11(0x26b)](_0xc2663a,'id');}}});let _0xe889f1=0x0;return _0x246f47[_0x10a3a7(0x205)]((_0x2f4a43,_0x67b450)=>{const _0x406e0e=_0x557a,_0x1c4352=_0x557a,{orders:_0x4a1da9,total:_0x324f41,name:_0x845f72,lokasi:_0xea318}=_0x1b0613[_0x2f4a43];_0xe889f1+=_0x324f41,_0x3b1e97+=_0x406e0e(0x28f)+buyerGroupLabel(_0x845f72,_0xea318)+'*\x0a',_0x4a1da9[_0x1c4352(0x205)](_0x19cc7a=>{const _0x2f8ad8=_0x557a,_0x2d6d6c=_0x557a;_0x3b1e97+=_0x2f8ad8(0x397)+_0x19cc7a['item'];if(_0x19cc7a[_0x2f8ad8(0x254)]>0x1)_0x3b1e97+=_0x2d6d6c(0x191)+_0x19cc7a[_0x2d6d6c(0x254)]+')';if(_0x19cc7a['note'])_0x3b1e97+='\x20['+_0x19cc7a[_0x2f8ad8(0x378)]+']';_0x3b1e97+=_0x2f8ad8(0x34b)+rupiah(_0x19cc7a[_0x2f8ad8(0x12f)]*_0x19cc7a['qty'])+'\x0a',_0x3b1e97+=_0x2d6d6c(0x2bb)+formatTanggalIndo(_0x19cc7a[_0x2d6d6c(0x22e)])+'\x0a';}),_0x3b1e97+='\x20\x20💰\x20Subtotal:\x20*'+rupiah(_0x324f41)+'*\x0a';if(_0x67b450<_0x246f47['length']-0x1)_0x3b1e97+=_0x1c4352(0x283);}),_0x3b1e97+=_0x224edf(0x1e0),_0x3b1e97;}window['showAllUnpaidBill']=function(){const _0xc4c4ed=_0x557a,_0x3d8c3a=_0x557a,_0x1a0c44=buildAllUnpaidText();if(!_0x1a0c44){showToast(_0xc4c4ed(0x259),'✅');return;}const _0x3cd501=_0x1a0c44[_0xc4c4ed(0x30a)](/\\/g,'\x5c\x5c')[_0xc4c4ed(0x30a)](/`/g,'\x5c`'),_0x321ba1={'name':_0xc4c4ed(0x234),'total':_0xc4c4ed(0x222),'unpaid':_0xc4c4ed(0x332),'count':_0x3d8c3a(0x1b2)},_0x5a935a=tagihanSortMode===_0x3d8c3a(0x1f0)?'↑':'↓',_0xce65cc=(_0x321ba1[tagihanSortField]||'Nama')+'\x20'+_0x5a935a;selectedBuyer=null,document['getElementById'](_0xc4c4ed(0x252))[_0xc4c4ed(0x2b2)]('.buyer-option')[_0xc4c4ed(0x205)](_0x21d6c4=>_0x21d6c4['classList'][_0xc4c4ed(0x114)](_0xc4c4ed(0x1e1))),document[_0x3d8c3a(0x3ca)]('billPreview')[_0xc4c4ed(0x159)]=_0x3d8c3a(0x197)+_0xce65cc+_0x3d8c3a(0x157)+_0x1a0c44+_0x3d8c3a(0x116)+_0x3cd501+_0x3d8c3a(0x119)+_0x3cd501+'`)\x22>📤\x20Share\x20/\x20WA</button>\x0a\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20</div>',document[_0xc4c4ed(0x3ca)](_0x3d8c3a(0x10f))['scrollIntoView']({'behavior':_0x3d8c3a(0x12c),'block':'start'});},window['shareAllUnpaidBill']=function(){const _0x2fe5a0=buildAllUnpaidText();if(!_0x2fe5a0){showToast('Tidak\x20ada\x20tagihan\x20belum\x20bayar','✅');return;}shareBill(_0x2fe5a0);},window[_0x4599b9(0x16e)]=function(_0x18822a){const _0x1e1441=_0x557a,_0x1783c7=_0x557a;navigator['clipboard'][_0x1e1441(0x28a)](_0x18822a)[_0x1783c7(0x1cb)](()=>showToast('Tagihan\x20disalin!'))[_0x1e1441(0x3a7)](()=>{const _0x4b36cd=_0x557a,_0xd0883d=_0x557a,_0x45d31f=document['createElement']('textarea');_0x45d31f['value']=_0x18822a,document['body'][_0x4b36cd(0x17e)](_0x45d31f),_0x45d31f[_0xd0883d(0x1fc)](),document[_0xd0883d(0x2c7)](_0xd0883d(0x371)),document[_0x4b36cd(0x3b1)][_0xd0883d(0x173)](_0x45d31f),showToast('Tagihan\x20disalin!');});},window[_0x26043e(0x316)]=function(_0x1537e5){const _0x236bbf=_0x557a,_0x59410c=_0x557a;navigator[_0x236bbf(0x21c)]?navigator['share']({'text':_0x1537e5})[_0x236bbf(0x3a7)](()=>{}):window[_0x59410c(0x15d)](_0x59410c(0x3d8)+encodeURIComponent(_0x1537e5),'_blank');};function renderQris(){const _0x1f3b89=_0x557a,_0xb6e054=_0x557a;getDoc(doc(db,_0x1f3b89(0x12b),_0xb6e054(0x36c)))[_0xb6e054(0x1cb)](_0x24d112=>{const _0x3c94c5=_0x557a,_0x2c752a=_0x557a;if(_0x24d112['exists']()&&_0x24d112['data']()[_0x3c94c5(0x36a)]){const _0x965182=_0x24d112[_0x3c94c5(0x345)]()[_0x3c94c5(0x36a)];document[_0x2c752a(0x3ca)](_0x2c752a(0x3d9))['src']=_0x965182,document['getElementById']('qrisImgFull')['src']=_0x965182;}})[_0x1f3b89(0x3a7)](()=>{});}window['handleQrisUpload']=async function(_0x1f9a26){const _0x1e9f88=_0x557a,_0x3e4f09=_0x557a,_0x342d1e=_0x1f9a26[_0x1e9f88(0x1ff)][_0x1e9f88(0x355)][0x0];if(!_0x342d1e)return;const _0x315c4a=new FileReader();_0x315c4a[_0x3e4f09(0x118)]=async function(_0x36529b){const _0x178ed4=_0x557a,_0x2bd005=_0x557a;try{setSyncBadge(_0x178ed4(0x29a)),await setDoc(doc(db,_0x2bd005(0x12b),'qris'),{'imageBase64':_0x36529b[_0x2bd005(0x1ff)][_0x2bd005(0x186)]}),renderQris(),showToast('QRIS\x20berhasil\x20disimpan!\x20🎉'),setSyncBadge('ok');}catch(_0x39efb5){showToast(_0x178ed4(0x37a),'❌'),setSyncBadge(_0x178ed4(0x206));}},_0x315c4a['readAsDataURL'](_0x342d1e);},window[_0x26043e(0x309)]=async function(){if(!confirm('Ganti\x20gambar\x20QRIS?'))return;try{await deleteDoc(doc(db,'settings','qris')),renderQris();}catch(_0x22b36d){showToast('Gagal\x20hapus\x20QRIS!','❌');}};function renderQrisNominals(){const _0x3d8d1a=_0x557a,_0x4dd4f8=_0x557a,_0xdbb164=orders[_0x3d8d1a(0x26e)](_0x3143e0=>_0x3143e0['date']===today()),_0x1f8f80={};_0xdbb164[_0x4dd4f8(0x205)](_0x51089d=>{const _0x4616ee=_0x557a,_0x4dbc5d=_0x557a;if(!_0x1f8f80[_0x51089d['buyer']])_0x1f8f80[_0x51089d[_0x4616ee(0x351)]]={'total':0x0,'unpaid':0x0};_0x1f8f80[_0x51089d[_0x4dbc5d(0x351)]]['total']+=_0x51089d[_0x4dbc5d(0x12f)]*_0x51089d[_0x4616ee(0x254)];if(!_0x51089d['paid'])_0x1f8f80[_0x51089d[_0x4616ee(0x351)]]['unpaid']+=_0x51089d[_0x4616ee(0x12f)]*_0x51089d[_0x4dbc5d(0x254)];});const _0x97fdcc=_0xdbb164['reduce']((_0x5de27b,_0x683238)=>_0x5de27b+_0x683238[_0x4dd4f8(0x12f)]*_0x683238[_0x3d8d1a(0x254)],0x0),_0x1a1270=_0xdbb164[_0x3d8d1a(0x26e)](_0x50b292=>!_0x50b292[_0x3d8d1a(0x11f)])[_0x4dd4f8(0x170)]((_0x58d81e,_0x2b783b)=>_0x58d81e+_0x2b783b[_0x4dd4f8(0x12f)]*_0x2b783b[_0x3d8d1a(0x254)],0x0),_0x890d22=document['getElementById'](_0x3d8d1a(0x1a2));if(!Object['keys'](_0x1f8f80)[_0x4dd4f8(0x3d2)]){_0x890d22[_0x4dd4f8(0x159)]='<span\x20style=\x22font-size:13px;color:var(--text2)\x22>Belum\x20ada\x20pesanan\x20hari\x20ini</span>';return;}let _0x110431='';Object[_0x4dd4f8(0x376)](_0x1f8f80)[_0x3d8d1a(0x205)](([_0x2f8c4f,_0x4e5943])=>{const _0x708469=_0x557a,_0x445073=_0x557a;if(_0x4e5943[_0x708469(0x1b0)]>0x0)_0x110431+=_0x708469(0x30d)+_0x4e5943['unpaid']+',\x20\x27'+escUtb(jsStr(_0x2f8c4f))+'\x27)\x22\x20title=\x22Tagihan\x20'+escUtb(_0x2f8c4f)+'\x22>'+escUtb(initials(_0x2f8c4f))+'\x20'+rupiah(_0x4e5943['unpaid'])+'</span>';});if(_0x1a1270>0x0)_0x110431+='<span\x20class=\x22nominal-chip\x22\x20style=\x22border-color:var(--red);color:var(--red)\x22\x20onclick=\x22copyNominal('+_0x1a1270+_0x3d8d1a(0x255)+rupiah(_0x1a1270)+'</span>';_0x110431+='<span\x20class=\x22nominal-chip\x22\x20style=\x22border-color:var(--green-dark);color:var(--green-dark)\x22\x20onclick=\x22copyNominal('+_0x97fdcc+_0x4dd4f8(0x198)+rupiah(_0x97fdcc)+'</span>',_0x890d22[_0x4dd4f8(0x159)]=_0x110431;}window[_0x26043e(0x3c5)]=function(_0x355c8c,_0x2f1c30){const _0x54dd48=_0x557a,_0x5546ee=_0x557a,_0x4a4c14=Math[_0x54dd48(0x2e9)](_0x355c8c)[_0x5546ee(0x14f)]();navigator[_0x5546ee(0x18c)]['writeText'](_0x4a4c14)[_0x54dd48(0x3a7)](()=>{const _0x317c7a=_0x557a,_0x14de2b=_0x557a,_0x260422=document['createElement'](_0x317c7a(0x34a));_0x260422[_0x317c7a(0x3a5)]=_0x4a4c14,document[_0x317c7a(0x3b1)]['appendChild'](_0x260422),_0x260422[_0x14de2b(0x1fc)](),document['execCommand'](_0x317c7a(0x371)),document[_0x317c7a(0x3b1)]['removeChild'](_0x260422);}),qrisOverlayNominal=rupiah(_0x355c8c),showToast(_0x5546ee(0x125)+rupiah(_0x355c8c)+'\x20disalin!','💰');},window[_0x26043e(0x233)]=function(){const _0x1f4909=_0x557a,_0x5b7a51=_0x557a;document[_0x1f4909(0x3ca)](_0x1f4909(0x1d0))['style']['display']=_0x1f4909(0x310),document[_0x1f4909(0x3ca)]('qrisOverlayNominal')['textContent']=qrisOverlayNominal||'',document['body'][_0x1f4909(0x264)]['overflow']=_0x5b7a51(0x31d);},window['closeQrisFullscreen']=function(){const _0x10567c=_0x557a,_0x258dac=_0x557a;document[_0x10567c(0x3ca)](_0x258dac(0x1d0))['style'][_0x258dac(0x218)]=_0x258dac(0x24c),document['body'][_0x10567c(0x264)][_0x258dac(0x145)]='';},document[_0x4599b9(0x3ca)]('qrisOverlay')['addEventListener'](_0x26043e(0x240),function(_0x1aab68){const _0x3d457c=_0x557a,_0x1ca705=_0x557a;if(_0x1aab68[_0x3d457c(0x1ff)]===this)window[_0x1ca705(0x19d)]();}),document[_0x4599b9(0x3ca)](_0x4599b9(0x293))[_0x4599b9(0x343)](_0x26043e(0x240),function(_0x203fe8){const _0x2f5cb4=_0x557a,_0x4552f4=_0x557a;if(_0x203fe8[_0x2f5cb4(0x1ff)]===this)window[_0x2f5cb4(0x172)]();});function startProductsListener(){const _0x3f8d8f=_0x557a,_0x4af300=_0x557a;if(productsLoadedOnce)return;productsLoadedOnce=!![];const _0x3d9873=localStorage[_0x3f8d8f(0x27f)](_0x3f8d8f(0x204));if(_0x3d9873)try{products=JSON[_0x4af300(0x303)](_0x3d9873);if(isTabActive(_0x4af300(0x1da)))window['renderProducts']();}catch(_0x4ed383){console[_0x4af300(0x261)](_0x4af300(0x14a),_0x4ed383);}onSnapshot(query(productsCol,orderBy('order',_0x4af300(0x1f0))),_0x419bf6=>{const _0x94e2a3=_0x557a,_0x89c545=_0x557a;products=_0x419bf6[_0x94e2a3(0x389)]['map'](_0xf065b3=>({'firestoreId':_0xf065b3['id'],..._0xf065b3[_0x89c545(0x345)]()})),localStorage[_0x89c545(0x26d)]('jajanyuk_katalog',JSON[_0x94e2a3(0x393)](products));if(isTabActive(_0x94e2a3(0x1da)))window[_0x89c545(0x1db)]();},_0x1f6c1d=>console['error']('Products\x20listener\x20error:',_0x1f6c1d));}window[_0x26043e(0x33b)]=function(_0x4ce758){const _0x2a4d4b=_0x557a,_0x55ff06=_0x557a,_0x179d97=_0x4ce758[_0x2a4d4b(0x1ff)]['files'][0x0];if(!_0x179d97)return;const _0x4f8422=new FileReader();_0x4f8422[_0x55ff06(0x118)]=function(_0x1facb9){const _0x1e14cf=_0x557a,_0x5df9b2=new Image();_0x5df9b2['onload']=function(){const _0x347cb5=_0x557a,_0x9c1ce2=_0x557a,_0x309662=document['createElement']('canvas'),_0x46f5a9=0x258;let _0x44be65=_0x5df9b2['width'],_0x106d3e=_0x5df9b2['height'];_0x44be65>_0x106d3e?_0x44be65>_0x46f5a9&&(_0x106d3e*=_0x46f5a9/_0x44be65,_0x44be65=_0x46f5a9):_0x106d3e>_0x46f5a9&&(_0x44be65*=_0x46f5a9/_0x106d3e,_0x106d3e=_0x46f5a9);_0x309662['width']=_0x44be65,_0x309662['height']=_0x106d3e;const _0x573c41=_0x309662['getContext']('2d');_0x573c41[_0x347cb5(0x2a4)](_0x5df9b2,0x0,0x0,_0x44be65,_0x106d3e),tempProductImage=_0x309662[_0x9c1ce2(0x146)](_0x9c1ce2(0x346),0.7);const _0x31448f=document[_0x9c1ce2(0x3ca)](_0x9c1ce2(0x1af));_0x31448f['innerHTML']='<img\x20src=\x22'+tempProductImage+'\x22\x20style=\x22max-width:100%;max-height:160px;border-radius:var(--radius-sm);object-fit:cover;\x22>';},_0x5df9b2[_0x1e14cf(0x2be)]=_0x1facb9['target']['result'];},_0x4f8422[_0x2a4d4b(0x24a)](_0x179d97);},window['openProductForm']=function(_0x46f6c7=null){const _0x1ecdd2=_0x557a,_0x52dff9=_0x557a;editingProductId=_0x46f6c7;const _0x20b755=document[_0x1ecdd2(0x3ca)](_0x52dff9(0x12a)),_0x515885=document[_0x1ecdd2(0x3ca)]('productFormTitle'),_0x45fdaa=document[_0x1ecdd2(0x3ca)]('productImageDropzone');if(_0x46f6c7){const _0x219c4a=products['find'](_0xb2092a=>_0xb2092a[_0x1ecdd2(0x3c7)]===_0x46f6c7);if(!_0x219c4a)return;_0x515885[_0x1ecdd2(0x159)]=_0x1ecdd2(0x25b),document['getElementById'](_0x1ecdd2(0x2f9))['value']=_0x219c4a['name']||'',document['getElementById'](_0x1ecdd2(0x10e))[_0x1ecdd2(0x3a5)]=_0x219c4a[_0x52dff9(0x2fd)]||'',document['getElementById'](_0x52dff9(0x335))['value']=_0x219c4a[_0x1ecdd2(0x12f)]||'',document[_0x1ecdd2(0x3ca)]('productAvailable')['checked']=_0x219c4a[_0x1ecdd2(0x2e4)]!==![],document['getElementById'](_0x52dff9(0x101))[_0x1ecdd2(0x22f)]=_0x219c4a[_0x52dff9(0x2e4)]!==![]?_0x1ecdd2(0x330):_0x1ecdd2(0x113),tempProductImage=_0x219c4a['image']||'',_0x45fdaa[_0x52dff9(0x159)]=tempProductImage?_0x52dff9(0x243)+tempProductImage+_0x52dff9(0x1d4):'<div\x20class=\x22upload-icon\x22>📷</div><div\x20class=\x22upload-text\x22>Ketuk\x20untuk\x20upload\x20gambar</div>';}else _0x515885[_0x52dff9(0x159)]=_0x1ecdd2(0x2df),document['getElementById'](_0x52dff9(0x2f9))['value']='',document[_0x1ecdd2(0x3ca)]('productDesc')['value']='',document['getElementById']('productPrice')['value']='',document[_0x52dff9(0x3ca)](_0x52dff9(0x31c))[_0x52dff9(0x2f4)]=!![],document[_0x1ecdd2(0x3ca)]('productAvailableHint')[_0x52dff9(0x22f)]=_0x1ecdd2(0x330),tempProductImage='',_0x45fdaa['innerHTML']='<div\x20class=\x22upload-icon\x22>📷</div><div\x20class=\x22upload-text\x22>Ketuk\x20untuk\x20upload\x20gambar\x20produk</div>';_0x20b755[_0x1ecdd2(0x264)][_0x1ecdd2(0x218)]=_0x52dff9(0x25d),_0x20b755[_0x52dff9(0x194)]({'behavior':'smooth'});},window['closeProductForm']=function(){const _0x119ca3=_0x557a,_0x47f2ca=_0x557a,_0xb5e101=document[_0x119ca3(0x3ca)]('productFormCard');if(_0xb5e101)_0xb5e101[_0x119ca3(0x264)][_0x47f2ca(0x218)]=_0x47f2ca(0x24c);editingProductId=null;},window[_0x4599b9(0x31f)]=async function(){const _0x4eb07e=_0x557a,_0x255ff5=_0x557a,_0xad3c1e=document['getElementById'](_0x4eb07e(0x2f9))[_0x4eb07e(0x3a5)][_0x4eb07e(0x1c5)](),_0x4e6098=document[_0x4eb07e(0x3ca)](_0x255ff5(0x10e))['value']['trim'](),_0x3f5bac=parseFloat(document[_0x4eb07e(0x3ca)]('productPrice')['value']),_0x5be400=document[_0x255ff5(0x3ca)](_0x255ff5(0x31c))[_0x255ff5(0x2f4)];if(!_0xad3c1e||!_0x3f5bac){showToast('Nama\x20dan\x20harga\x20wajib\x20diisi!','⚠️');return;}const _0x130505=document['getElementById']('btnSaveProduct');_0x130505[_0x4eb07e(0x1a4)]=!![],_0x130505[_0x4eb07e(0x22f)]=_0x4eb07e(0x19c),setSyncBadge(_0x4eb07e(0x29a));try{if(editingProductId)await updateDoc(doc(db,'products',editingProductId),{'name':_0xad3c1e,'desc':_0x4e6098,'price':_0x3f5bac,'available':_0x5be400,'image':tempProductImage}),showToast(_0x255ff5(0x1ca));else{const _0x1ce593=products['length']>0x0?Math[_0x4eb07e(0x21e)](...products['map'](_0x1b7e7a=>_0x1b7e7a['order']||0x0)):0x0;await addDoc(productsCol,{'name':_0xad3c1e,'desc':_0x4e6098,'price':_0x3f5bac,'available':_0x5be400,'image':tempProductImage,'order':_0x1ce593+0x1,'createdAt':Date[_0x255ff5(0x31b)]()}),showToast(_0x4eb07e(0x299));}closeProductForm(),setSyncBadge('ok');}catch(_0x15db72){showToast('Gagal\x20menyimpan\x20produk','❌'),setSyncBadge(_0x255ff5(0x206));}finally{_0x130505[_0x4eb07e(0x1a4)]=![],_0x130505[_0x4eb07e(0x22f)]=_0x4eb07e(0x2d6);}},window[_0x4599b9(0x1db)]=function(){const _0x32908f=_0x557a,_0x2fa148=_0x557a,_0xffbd66=document['getElementById'](_0x32908f(0x25c)),_0x4b320f=document[_0x32908f(0x3ca)](_0x2fa148(0x328)),_0x548234=document[_0x2fa148(0x3ca)]('productSortHint'),_0x265d14=document[_0x2fa148(0x3ca)](_0x2fa148(0x107));if(!_0xffbd66)return;_0x4b320f[_0x32908f(0x22f)]=products['length']+'\x20item';if(products[_0x32908f(0x3d2)]===0x0){_0xffbd66[_0x32908f(0x159)]='',_0x265d14['style']['display']=_0x2fa148(0x25d),_0x548234[_0x32908f(0x264)][_0x2fa148(0x218)]=_0x2fa148(0x24c);return;}_0x265d14[_0x2fa148(0x264)][_0x32908f(0x218)]='none',_0x548234['style']['display']=isAdmin&&products['length']>0x1?_0x2fa148(0x25d):_0x2fa148(0x24c),_0xffbd66['innerHTML']=products[_0x32908f(0x3c2)](_0x17cf1c=>{const _0x4d8285=_0x557a,_0x2ce9c6=_0x557a,_0x2230e9=_0x17cf1c['available']!==![],_0xab7be7=_0x17cf1c[_0x4d8285(0x189)]?'<img\x20src=\x22'+_0x17cf1c[_0x4d8285(0x189)]+_0x4d8285(0x292)+_0x17cf1c['name']+'\x22>':_0x2ce9c6(0x1e5),_0x551d13=!_0x2230e9?_0x2ce9c6(0x209):'',_0x20c2a5=isAdmin?_0x4d8285(0x178):'';return'\x0a\x20\x20\x20\x20<div\x20class=\x22product-card\x20'+(!_0x2230e9?'unavailable':'')+_0x2ce9c6(0x132)+_0x17cf1c[_0x4d8285(0x3c7)]+_0x4d8285(0x1a3)+_0x17cf1c['firestoreId']+_0x2ce9c6(0x1c3)+_0x20c2a5+_0x551d13+_0xab7be7+_0x2ce9c6(0x326)+_0x17cf1c['name']+_0x2ce9c6(0x3cb)+rupiah(_0x17cf1c['price'])+_0x2ce9c6(0x216)+(_0x17cf1c[_0x4d8285(0x2fd)]?'<div\x20class=\x22product-card-desc\x22>'+_0x17cf1c[_0x2ce9c6(0x2fd)]+'</div>':'')+_0x2ce9c6(0x27c);})['join'](''),initSortable();};function initSortable(){const _0x557985=_0x557a,_0x5f1d67=_0x557a;if(!isAdmin||typeof Sortable==='undefined')return;const _0x97f697=document['getElementById'](_0x557985(0x25c));if(sortableInstance)sortableInstance[_0x557985(0xfd)]();sortableInstance=new Sortable(_0x97f697,{'handle':'.product-drag-handle','animation':0x96,'ghostClass':_0x5f1d67(0x195),'chosenClass':_0x5f1d67(0x153),'dragClass':_0x557985(0x245),'onEnd':async function(){const _0x32cab9=_0x557a,_0x11f01b=_0x557a,_0x55f54a=_0x97f697['querySelectorAll'](_0x32cab9(0x242)),_0x4648a8=writeBatch(db);_0x55f54a[_0x11f01b(0x205)]((_0x59f5ff,_0x3dc800)=>{const _0x1f5521=_0x557a,_0x62da35=_0x557a;_0x4648a8[_0x1f5521(0x131)](doc(db,'products',_0x59f5ff[_0x1f5521(0x2cb)](_0x62da35(0x277))),{'order':_0x3dc800});}),setSyncBadge(_0x11f01b(0x29a));try{await _0x4648a8['commit'](),setSyncBadge('ok');}catch(_0x39f65f){setSyncBadge(_0x32cab9(0x206));}}});}window['openProductDetail']=function(_0x4315ca){const _0x133297=_0x557a,_0x155889=_0x557a;if(window['event']&&window[_0x133297(0x215)][_0x155889(0x1ff)]['classList'][_0x133297(0x20d)](_0x133297(0x296)))return;const _0x587260=products[_0x133297(0x1aa)](_0x7b5457=>_0x7b5457['firestoreId']===_0x4315ca);if(!_0x587260)return;const _0x12d535=_0x587260['available']!==![],_0x4bc2f1=document['getElementById'](_0x133297(0x228));_0x4bc2f1['className']='product-detail-img-wrap\x20'+(!_0x12d535?_0x155889(0x183):''),_0x4bc2f1['innerHTML']=_0x587260['image']?_0x133297(0x243)+_0x587260[_0x155889(0x189)]+_0x155889(0x272)+_0x587260['name']+'\x22>'+(!_0x12d535?'<div\x20class=\x22product-badge\x20habis\x22>HABIS</div>':''):_0x155889(0x3db)+(!_0x12d535?_0x133297(0x209):''),document[_0x133297(0x3ca)](_0x155889(0x365))[_0x155889(0x22f)]=_0x587260['name'],document[_0x155889(0x3ca)](_0x155889(0x149))[_0x155889(0x22f)]=rupiah(_0x587260[_0x133297(0x12f)]),document['getElementById']('productDetailDesc')[_0x133297(0x22f)]=_0x587260[_0x155889(0x2fd)]||_0x133297(0x1cc);const _0x59b3f8=document['getElementById']('productDetailAdminActions');_0x59b3f8[_0x133297(0x264)][_0x133297(0x218)]=isAdmin?_0x155889(0x310):_0x133297(0x24c),_0x59b3f8[_0x155889(0x139)]['id']=_0x4315ca,document[_0x155889(0x3ca)](_0x155889(0x154))['classList'][_0x155889(0x383)]('show');},window['closeProductDetail']=function(){const _0x1146e8=_0x557a,_0x3697cc=_0x557a;document[_0x1146e8(0x3ca)](_0x1146e8(0x154))[_0x1146e8(0x1d5)][_0x3697cc(0x114)](_0x1146e8(0x260));},window['editProductFromDetail']=function(){const _0x5b8fc2=_0x557a,_0x4c5f36=_0x557a,_0x2d7384=document[_0x5b8fc2(0x3ca)](_0x5b8fc2(0x20c))[_0x5b8fc2(0x139)]['id'];closeProductDetail(),openProductForm(_0x2d7384);},window[_0x4599b9(0x2bc)]=async function(){const _0x2fb6bf=_0x557a,_0x499dc6=_0x557a,_0x28b2f7=document[_0x2fb6bf(0x3ca)](_0x2fb6bf(0x20c))['dataset']['id'];if(!confirm(_0x499dc6(0x213)))return;closeProductDetail(),setSyncBadge('loading');try{await deleteDoc(doc(db,'products',_0x28b2f7)),showToast(_0x499dc6(0x2e3)),setSyncBadge('ok');}catch(_0xfcc03d){showToast(_0x2fb6bf(0x3d7),'❌'),setSyncBadge(_0x2fb6bf(0x206));}},document[_0x4599b9(0x3ca)](_0x26043e(0x154))['addEventListener']('click',function(_0x29af92){if(_0x29af92['target']===this)window['closeProductDetail']();});function playAdminAlert(){const _0x335d51=_0x557a,_0xc966c0=_0x557a;try{const _0x47bfbe=window[_0x335d51(0x306)]||window[_0xc966c0(0x219)];if(!_0x47bfbe)return;const _0x313465=new _0x47bfbe(),_0x1095f3=(_0x38a418,_0x94e324,_0x100b3d)=>{const _0x99ff2b=_0x557a,_0x52b775=_0x557a,_0x901f2f=_0x313465[_0x99ff2b(0x177)](),_0x5207f8=_0x313465['createGain']();_0x901f2f[_0x52b775(0x248)](_0x5207f8),_0x5207f8[_0x99ff2b(0x248)](_0x313465['destination']),_0x901f2f['type']='sine',_0x901f2f['frequency']['setValueAtTime'](_0x38a418,_0x94e324),_0x5207f8[_0x52b775(0x39c)][_0x52b775(0x360)](0.15,_0x94e324),_0x5207f8['gain'][_0x52b775(0x348)](0.001,_0x94e324+_0x100b3d),_0x901f2f[_0x99ff2b(0x220)](_0x94e324),_0x901f2f['stop'](_0x94e324+_0x100b3d);};_0x1095f3(0x370,_0x313465[_0x335d51(0x324)],0.3),_0x1095f3(1108.73,_0x313465[_0x335d51(0x324)]+0.15,0.5);}catch(_0x12bb94){console[_0xc966c0(0x261)](_0xc966c0(0x321),_0x12bb94);}}function showSystemNotification(_0x3a0844,_0x682508){const _0x58451e=_0x557a,_0x197434=_0x557a;if(!('Notification'in window))return;if(Notification[_0x58451e(0x21a)]==='granted'){const _0x46317f=new Notification(_0x3a0844,{'body':_0x682508,'icon':_0x197434(0x1ba),'badge':'images/jajanyukLogo.png','vibrate':[0xc8,0x64,0xc8]});_0x46317f[_0x58451e(0x17a)]=function(){const _0x1dac73=_0x557a,_0x38cdae=_0x557a;window[_0x1dac73(0x295)](),this[_0x38cdae(0x3ad)]();};}}!sessionStorage[_0x4599b9(0x27f)](_0x26043e(0x143))&&(localStorage[_0x26043e(0x2ea)]('jajanyuk_katalog'),sessionStorage[_0x4599b9(0x26d)](_0x26043e(0x143),_0x26043e(0x244)));applyAdminAccess(),updateDeleteDateInfo();const antrianItemDateEl=document[_0x26043e(0x3ca)](_0x26043e(0x13c));if(antrianItemDateEl&&!antrianItemDateEl[_0x26043e(0x3a5)])antrianItemDateEl[_0x4599b9(0x3a5)]=today();const inItemDateEl=document[_0x26043e(0x3ca)]('inItemDate');if(inItemDateEl&&!inItemDateEl['value'])inItemDateEl[_0x26043e(0x3a5)]=today();document[_0x4599b9(0x3ca)](_0x4599b9(0x374))[_0x26043e(0x343)](_0x26043e(0x304),debounce(()=>window[_0x4599b9(0x3a1)]())),document['getElementById']('filterStatus')[_0x4599b9(0x343)]('change',()=>window['renderOrders']());const filterTagihanBuyerEl=document[_0x26043e(0x3ca)](_0x26043e(0x100));if(filterTagihanBuyerEl)filterTagihanBuyerEl[_0x26043e(0x343)](_0x4599b9(0x304),()=>window[_0x4599b9(0x2ed)]());const filterMyOrdersBuyerEl=document[_0x4599b9(0x3ca)](_0x4599b9(0x2cc));if(filterMyOrdersBuyerEl)filterMyOrdersBuyerEl[_0x26043e(0x343)](_0x4599b9(0x304),()=>renderMyOrders());document[_0x4599b9(0x3ca)]('deleteDateFrom')[_0x26043e(0x343)](_0x26043e(0x37d),updateDeleteDateInfo),document[_0x26043e(0x3ca)](_0x26043e(0x2ae))['addEventListener']('change',updateDeleteDateInfo);const loadingOverlay=document[_0x26043e(0x3ca)]('loadingOverlay');if(loadingOverlay)loadingOverlay['style']['display']=_0x26043e(0x24c);const _setPesanan=window['setPesananDateFilter'];window[_0x4599b9(0x192)]=function(_0x21e903,_0x447f8d){_setPesanan(_0x21e903,_0x447f8d),updateOrdersListener();};const _setTagihan=window[_0x26043e(0x1ce)];window[_0x26043e(0x1ce)]=function(_0x24c756,_0x2f0498){_setTagihan(_0x24c756,_0x2f0498),updateOrdersListener();};const _setPeriod=window['setPeriod'];function _0x4788(){const _0x3ec9d6=['twfZDwSGC2vIywDHAsbbzg1PBG','8j+tIIbvCNv0yw46ia','B3bLBLfYAxngDwXSC2nYzwvU','tMfTyq','4O+Zie1LBMDPCMLTlI4U','B3jKzxjdB3vUDa','DxrIq29UzMLYBuj1EwvYtMfTzq','Dg9KyxK','C3DPDgnOvgfI','Dg9mB2nHBgveyxrLu3rYAw5N','r2fNywWGDxbKyxrLiq','i3v0yKnVBMzSAwn0tgLZDa','CgfYDgLHBa','qEkgKvO','C3rHCNrZv2L0Aa','y2XPy2S','jYKIpGOGicaGicaGicaGpgj1DhrVBIbJBgfZCZ0Iyw50CMLHBI1Zzw5Klwj0BIiGB25JBgLJAZ0IC2vUzefUDhjPyw5uB09YzgvYkcC','lNbYB2r1y3qTy2fYza','pgLTzYbZCMm9iG','Dhj1zq','ChjVzhvJDc1JyxjKlwrYywC','C3bSAxq','8j+tRsbuAwrHAYbHzgeGCgvZyw5HBIbKyxjPia','y29UBMvJDa','pc9ZCgfUpGOGicaGicaGicaG','CMvHzefZrgf0yvvsta','pc9KAxy+pgrPDIbJBgfZCZ0IC3rHDc1ZDwiIpM9Yyw5NihvUAwS8l2rPDJ48l2rPDJ4kicaGidWVzgL2pGOGicaG','BM9Uzq','pc9KAxy+pc9KAxy+pgrPDIbJBgfZCZ0IyNvSAY1YB3CTChjPy2uIpG','y29SB3i','B2jQzwn0','ywn0AxzLrwXLBwvUDa','zgvSzxrLt3jKzxjZqNLeyxrL','yNv5zxjmAxn0','C2v0ugvZyw5HBLnVCNrgAwvSza','Cxr5','lcaNC2vTDweGyMvSDw0GyMf5yxiNksiGDgL0Bgu9iLrVDgfSigjLBhvTigjHEwfYiJ7IJ7mG','pgrPDIbZDhLSzt0IzM9UDc1ZAxPLoJeYChG7zM9UDc13zwLNAhq6nZaWo2nVBg9YoNzHCIGTlxrLEhqYktTTyxjNAw4TyM90Dg9ToJHWEci+uhjLDMLLDZOGphnWyw4GC3r5Bgu9iMnVBg9YoNzHCIGTlwDYzwvUlwrHCMSPiJ4','pgrPDIbJBgfZCZ0IB3jKzxiTAxrLBs1KzxrHAwXZiJ7WN5oDia','Bg9RyxnP','vgLKywSGywrHihrHz2LOyw4GyMvSDw0GyMf5yxi','8j+rPca','4PYp77IpievKAxqGuhjVzhvR','ChjVzhvJDeDYAwq','yMXVy2S','BNvTzxjPyW','pc9KAxy+cIaGicaGicaGpgrPDIbJBgfZCZ0IyNv5zxiTAw5MBYi+cIaGicaGicaGica8zgL2ignSyxnZpsjIDxLLCI1Uyw1LiJ4','C2HVDW','Bg9N','ugvZyw5HBIbRyw11igjLCMHHC2LSigrPA2LYAw0HipcFJOK','pgrPDIbZDhLSzt0IzM9UDc1ZAxPLoJeYChG7zM9UDc13zwLNAhq6nZaWo2nVBg9YoNzHCIGTlxrLEhqYktTTyxjNAw4TyM90Dg9ToJHWEci+cIaGicbqCMv2Awv3oIa8C3bHBIbZDhLSzt0Iy29SB3i6DMfYkc0Tz3jLzw4TzgfYAYKIpG','C3r5Bgu','sgfYz2eGDgLKywSGDMfSAwqGiG','zg9Jq2HHBMDLCW','nNb4','BMf2qw50CMLHBG','rgvWB3nPDca','r2fNywWGy2vRihbLBMrPBMDHBG','Bg9JywXLq29TCgfYzq','yNrUqw50CMLHBK1HBNvHBa','C2v0sxrLBq','zMLSDgvY','zgvSzxrLt3jKzxi','vgLKywSGywrHihbLC2fUyw4GEwfUzYbJB2nVAYbKzw5Nyw4GzMLSDgvY','sgfUEweGywrTAw4GEwfUzYbIAxnHig1LBMDHDhvYihrHBxbPBgfUihrHBMDNywW','iIbHBhq9iG','pgrPDIbJBgfZCZ0Izw1WDhKTC3rHDguIpJXKAxyGy2XHC3m9iMvTChr5lwLJB24IpVcFKRW8l2rPDJ48zgL2ignSyxnZpsjLBxb0Es10zxH0iJ5czwX1BsbHzgeGzgvWB3nPDcb0zxjZAw1Wyw48l2rPDJ48l2rPDJ4','ig9Uy2HHBMDLpsj0B2DNBgvqzxnHBMfUA3veyxrLkcC','8j+NGYa8yJ4','mI1KAwDPDa','zgf0ys1Pza','zg9J','y3nZvgv4Da','8j+BOE+4JW','AM9PBG','cIaGicaGidWVzgL2pGOGicaGpc9KAxy+','rM9YBwf0ihnHBgfOoIaI','pc9KAxy+cIaGicaGicaGpc9KAxy+','z2v0sxrLBq','mJaYmc0Wms0Wmq','8j+xKE+4JYbiyxb1CW','yNvSA0rHDgu','icdILidILidILidILidILidILidILidILidILidILidILidILidILidILidILidILidILiak','pgrPDIbJBgfZCZ0IB3jKzxiTAxrLBs1KzxrHAwXZiJ7WN5onia','vg90ywWGvgfNAwHHBG','zgvWB3nPDhm','BM90zM91BMq','z2v0vgLTzq','4P6vifrHBwjHAcbRzsbbBNrYAwfU','D3jPDgvuzxH0','twfZDwTRyw4GueLoihvUDhvRigTVBMzPCM1HC2KGA2vSDwfY','u2v0igfSBcbWzxnHBMfUA3uGDMLZAwjPBgL0EsbLCNjVCJO','tMfTysbblt5A','BwLU','cVcFKAqGkG','idXZCgfUihn0EwXLpsjMB250lxnPEMu6mtjWEdTJB2XVCJP2yxiOls10zxH0mYKIpNG','pgrPDIbJBgfZCZ0Izw1WDhKTC3rHDguIpJXKAxyGy2XHC3m9iMvTChr5lwLJB24IpVcFK6y8l2rPDJ48zgL2ignSyxnZpsjLBxb0Es10zxH0iJ4','iIbJBgfZCZ0IChjVzhvJDc1JyxjKlwLTzYiGywX0psi','DxrIq29UzMLYBu1VzgfS','oduXmte2teTcAxjg','zM9JDxm','ChjVzhvJDc1KCMfNlwHHBMrSzq','BMf2txLpCMrLCNm','4O+ZiejLBhvT','uhjVzhvRigrPDgfTyMfOA2fUisdWN46j','Bg9HzgLUzW','ihrYyw5ZywTZAtWVzgL2pJWVzgL2pGOGicaGica8zgL2ignSyxnZpsjZDgf0lwnHCMqIpJXKAxyGy2XHC3m9iNn0yxqTBgfIzwWIpLn1zgfOiejHEwfYpc9KAxy+pgrPDIbJBgfZCZ0IC3rHDc12ywX1zsbNCMvLBIi+','ywrTAw5nB2rHBa','B3jHBMDL','Dg9KyxLezwj1zW','Dg9Nz2XL','cIaGicaGicaGica','4PYfieX1BMfZ','pgrPDIbJBgfZCZ0Iy2fYzci+cIaGicaGidXKAxyGC3r5Bgu9iMrPC3bSyxK6zMXLEdTHBgLNBI1PDgvTCZPJzw50zxi7ANvZDgLMEs1JB250zw50oNnWywnLlwjLDhDLzw47BwfYz2LUlwjVDhrVBtOXmhb4iJ4kicaGicaGica8zgL2ignSyxnZpsjZzwn0Aw9UlxrPDgXLiIbZDhLSzt0IzM9UDc1ZAxPLoJeZChG7BwfYz2LUlwjVDhrVBtOWiJ7WN5gLifbLCIbqzw1IzwXPpc9KAxy+cIaGicaGicaGpgrPDIbZDhLSzt0IzgLZCgXHEtPMBgv4o2DHCdO2ChG7ywXPz24TAxrLBxm6y2vUDgvYiJ4kicaGicaGicaGidWHls0GuevsqKfjs0fooIbnyxn1A2THBIb2ywX1zsbWzw5JyxjPyw4GywDHCIb0zxH0ihrPzgfRigHPBgfUzYaTlt4kicaGicaGicaGidXPBNb1Dcb0ExbLpsj0zxH0iIbJBgfZCZ0IzMLSDgvYlwLUChv0iIbPzd0IzMLSDgvYuMLUz0j1EwvYiIbWBgfJzwHVBgrLCJ0I8j+uJsboyw1HlI4UiIbZDhLSzt0ID2LKDgG6mteWChG7zM9UDc1ZAxPLoJeYChG7CgfKzgLUzZO2ChGGmtbWEciGB25PBNb1Dd0ICMvUzgvYu3vTBwfYEsGPiIb2ywX1zt0I','mJK1BhziD0jR','zhjHD0LTywDL','icHTBtPZCYK8l2rPDJ4','pgrPDIbJBgfZCZ0Izw1WDhKTC3rHDguIpJXKAxyGy2XHC3m9iMvTChr5lwLJB24IpVcFP748l2rPDJ48zgL2ignSyxnZpsjLBxb0Es10zxH0iJ4','tMfTysbAlt5b','BxLVCMrLCNm','yw50CMLHBKj1BgTqCMv2Awv3','z2v0','zxHPC3rZ','zNjVBq','imoxia','zgvSzxrLrgf0zvrV','vgfUz2DHBca','ihbLC2fUyw4GEwfUzYb2ywXPzd8','CgLUuhjLC3m','CxvLCNLtzwXLy3rVCKfSBa','qw50CMLHBIbSAxn0zw5LCIbLCNjVCJO','yNrUqw50CMLHBKj1BgS','r2fNywWGBwvUz3vIywGGDgfTCgLSyw4H','C2HVCNq','q3vZDg9Trgf0zvDYyxa','8j+uTcbiywjPCYdIGjqGywTHBIbVDg9TyxrPCYbKAwHHChvZ','DxrIq29UzMLYBuj0BG','B3jHBMCGBgfPBG','icaGipcFK4uG','zgvSzxrLuhjVzhvJDezYB21ezxrHAwW','DxrIq29UzMLYBvrVDgfS','C3jJ','ugvZyw5HBIbKAwHHChvZicyGyw50CMLHBIbKAxnPBMTYB25Ryw4','imk3idXZCgfUihn0EwXLpsjJB2XVCJP2yxiOls1YzwqPiJ4','cIaGica','pgrPDIbZDhLSzt0IzgLZCgXHEtPMBgv4o2P1C3rPzNKTy29UDgvUDdPZCgfJzs1Izxr3zwvUo2zVBNqTC2L6ztOXnhb4o2zVBNqTD2vPz2H0oJGWmdTTyxjNAw4TDg9WoJeYChG7CgfKzgLUzY10B3a6mtbWEdTIB3jKzxiTDg9WoJfWEcbKyxnOzwqGi2rKzci+phnWyw4+vg90ywWGyMvSDw0GyMf5yxi8l3nWyw4+phnWyw4GC3r5Bgu9iMnVBg9YoNzHCIGTlxjLzcWJremYnJi2ksi+','ntGZntK0ouTvqMLMCG','pgj1DhrVBIbJBgfZCZ0IyNrUigj0BI1ZBsbIDg4TzgfUz2vYiIbVBMnSAwnRpsjKzwXLDgvezxbVC2L0kcC','iZe2qtm0qq','Aw5jDgvT','zxHLy0nVBw1HBMq','Aw5oB3rL','CxvLCNLtzwXLy3rVCG','jYWGDgHPCY5JAgvJA2vKksi+cIaGicaGicaGica8C3bHBIbJBgfZCZ0IC2XPzgvYiJ48l3nWyw4+cIaGicaGicaGpc9SywjLBd4kicaGicaGica8yNv0Dg9UignSyxnZpsjIDg4GyNrUlxnTigj0BI1Kyw5NzxiIihn0EwXLpsjWywrKAw5NoJrWEca4ChG7igzVBNqTC2L6ztOXm3b4oYiGB25JBgLJAZ0IzgvSzxrLugvZyw5HBMT1qNLeyxrLkcC','z2v0qxr0CMLIDxrL','zMLSDgvYtxLpCMrLCNncDxLLCG','4Psb4Psb4Psb4Psb4Psb4Psb4Psb4Psb4Psb4Psb4Psb4Psb4Psb4Psb4Psb4Psb4Psb4Psb4PsbcG','yNrUlxDHCM5PBMC','yMfKz2uTCgfPza','C3LUyY1SB2fKAw5N','cIaGica8zgL2ihn0EwXLpsjTyxjNAw4TDg9WoJe2ChGIpGOGicaGica8zgL2ignSyxnZpsjZzwn0Aw9UlxrPDgXLiJ7WN6E+ifbYzxzPzxCGvgfNAwHHBIdIGjqG','y3vYCMvUDa','nYbiyxjPifrLCMfRAgLY','zgvSzxrLtxLpCMrLCG','jNf1B3q7','8j+sVIbtAw1Wyw4GuhjVzhvR','C2XPy2u','y2vPBa','Cg9ZAxrPB246zML4zwq7Aw5Zzxq6mdT6lwLUzgv4oJeWmdaWmdTIywnRz3jVDw5KoNjNyMeOmcWWldaSlJu1ktTKAxnWBgf5oMzSzxG7ywXPz24TAxrLBxm6y2vUDgvYo2P1C3rPzNKTy29UDgvUDdPJzw50zxi7CgfKzgLUzZOYmhb4','BxLpCMrLCNndB3vUDa','zgvSzxrLqw50CMLHBG','cIaGica8zgL2ihn0EwXLpsjKAxnWBgf5oMzSzxG7ywXPz24TAxrLBxm6y2vUDgvYo2P1C3rPzNKTy29UDgvUDdPZCgfJzs1Izxr3zwvUo3bHzgrPBMC6ohb4idjWEdS','pgrPDIbJBgfZCZ0Izw1WDhKTC3rHDguIpJXKAxyGy2XHC3m9iMvTChr5lwLJB24IpVcFP4m8l2rPDJ48zgL2ignSyxnZpsjLBxb0Es10zxH0iJ5czwX1BsbHzgeGAxrLBsb0zxjZzwrPysb1BNr1AYbKAxbLC2fUpc9KAxy+pc9KAxy+','C3vIBwL0qNvSAW','4P6vifrHBwjHAcbqCM9KDwSGqMfYDq','igjHCMLZigvYCM9YigfRyw4GzgLSzxDHDgKUieXHBMP1DcbTyxn1A2THBIa','DMLICMf0zq','zgf0zxm','uhjVzhvRigrPAgfWDxmHipcFL5hVUi8','yxzHAwXHyMXL','ihbVCNnPktWVB3b0Aw9UpG','cIaGicaGidXKAxyGC3r5Bgu9iMjHy2TNCM91BMq6DMfYkc0Tz3jLzw4TBgLNAhqPo2jVCMrLCJOXlJvWEcbZB2XPzcaJodzfrKfdo2jVCMrLCI1YywrPDxm6DMfYkc0TCMfKAxvZktTWywrKAw5NoJeYChGGmtzWEdTTyxjNAw4TyM90Dg9ToJe0ChG7zgLZCgXHEtPMBgv4o2fSAwDUlwL0zw1ZoMnLBNrLCJTNyxa6mtbWEci+cIaGicaGicaGpgrPDIbZDhLSzt0IzM9UDc1ZAxPLoJiWChGIpUkCHtWVzgL2pGOGicaGicaGidXKAxyGC3r5Bgu9iMzVBNqTC2L6ztOXmNb4o2zVBNqTD2vPz2H0oJyWmdTJB2XVCJP2yxiOls1NCMvLBI1KyxjRksi+vgLKywSGywrHihbLC2fUyw4GEwfUzYbWzw5KAw5NlcbZzw11ysbZDwrHAcb0zxjRAxjPBtWVzgL2pGOGicaGica8l2rPDJ4','yw50CMLHBK5VDgu','CMvUzgvYtxLpCMrLCNm','CM91BMq','CMvTB3zLsxrLBq','rgL0yw5KywKGyMvSDw0GyMf5yxi','8j+sSokgKW','CMvUzgvYqNv5zxjmAxn0','B3jKzxjmAxn0','CM90yxrLkdbKzwCP','Bg9UzW','DxrIu2vSzwn0zwruB3rHBa','C3vTBwfYEunVBNrLBNq','4PQG77IpifbfuKLor0fuqu4HcGO','y2HLy2TLza','cIaGica8zgL2ihn0EwXLpsjIywnRz3jVDw5KoMXPBMvHCI1NCMfKAwvUDcGXmZvKzwCSi0zgrJDfocWJrKvgm0m3ktTIB3jKzxi6ms41ChGGC29SAwqGi0zerty4qtTIB3jKzxiTCMfKAxvZoNzHCIGTlxjHzgL1CYK7CgfKzgLUzZOXnhb4ide2ChG7BwfYz2LUlwjVDhrVBtOXnhb4iJ4kicaGicaGpgrPDIbZDhLSzt0IzgLZCgXHEtPMBgv4o2fSAwDUlwL0zw1ZoMnLBNrLCJTQDxn0Awz5lwnVBNrLBNq6C3bHy2uTyMv0D2vLBJTTyxjNAw4TyM90Dg9ToJeWChGIpGOGicaGicaGidXKAxy+cIaGicaGicaGica8zgL2ihn0EwXLpsjMB250lxnPEMu6mtnWEdTMB250lxDLAwDODdO4mda7y29SB3i6iZKYndaWrsi+4O+Zia','4P6vifrHBwjHAcbqzxnHBMfU','pc9IpG','igL0zw0','ChjVzhvJDe5HBwu','cIaGicaGidXKAxyGy2XHC3m9iMj1EwvYlw9WDgLVBIa','8j+BOE+4JYbbzg1PBG','cIaGica8zgL2ignSyxnZpsj1DgiTy29UzMLYBs1PDgvTiJ4kicaGicaGpgrPDJ4kicaGicaGica8zgL2ignSyxnZpsj1DgiTy29UzMLYBs1PDgvTlw5HBwuIpG','zgvZyW','8j+xKE+4JW','igrPDgfTyMfOA2fUiq','8j+FOsbtAxnHia','CMLUz2THC2fU','l2fWAs91DgiVy2XHAw0','CgfYC2u','Aw5WDxq','CgvZyw5HBKrHDgvuBW','qxvKAw9dB250zxH0','pc9KAxy+cIaGicaGidXKAxyGy2XHC3m9iMjPBgWTChjLDMLLDYi+phbYzt4','iJ4kicaGicaGpgrPDIbJBgfZCZ0IB3jKzxiTAxrLBs1PBMzViJ4kicaGicaGica8zgL2ignSyxnZpsjVCMrLCI1PDgvTlw5HBwuIpGOGicaGicaGicaG','y2HHBMDLuxjPCW','CMvWBgfJzq','cIaGicaGicaGicaGia','pc9KAxy+cIaGicaGicaGicaGia','phnWyw4Gy2XHC3m9iM5VBwLUywWTy2HPCciGB25JBgLJAZ0Iy29WEu5VBwLUywWO','8j+tPsbnyxn1A2THBIbtzw11yq','jYKIpVcFL5eGsgfWDxm8l2j1DhrVBJ4kicaGicaGica8l2rPDJ4kicaGicaGpc9KAxy+cIaGicaGidXKAxyGy2XHC3m9iM9YzgvYlwL0zw0TChjPy2uIpG','zMXLEa','imk3ifrLCNbHA2fPia','ugLSAwGGCMvUDgfUzYb0yw5Nz2fSihrLCMXLyMLOigrHAhvSDse','vgLKywSGywrHigrHDgeGDMfSAwqH','pgrPDIbJBgfZCZ0Izw1WDhKTC3rHDguIpJXKAxyGy2XHC3m9iMvTChr5lwLJB24IpVcFL5lVUi88l2rPDJ48zgL2ignSyxnZpsjLBxb0Es10zxH0iJ4','4O+ZiejLBhvTieX1BMfZ','C2HHCMvcAwXS','ig1LBML0igXHz2K','tg9RyxnPl2XHBNrHAsb3ywPPyIbKAwLZAsb1BNr1AYbSyw5QDxqH','BxLpCMrLCNnmAxn0','pc9ZDhjVBMC+imk3ia','BM93','ChjVzhvJDef2ywLSywjSzq','AgLKzgvU','pc9KAxy+cIaGicaGicaGpgrPDIbZDhLSzt0IzM9UDc1ZAxPLoJeXChG7y29SB3i6DMfYkc0TDgv4DdmPiJ4','C2f2zvbYB2r1y3q','pgrPDIbJBgfZCZ0Izw1WDhKTC3rHDguIpJXKAxyGy2XHC3m9iMvTChr5lwLJB24IpVcFLi08l2rPDJ48zgL2ignSyxnZpsjLBxb0Es10zxH0iJ5uAwrHAYbHzgeGCgvTyMvSAsb5yw5NignVy29Rpc9KAxy+pc9KAxy+','qxvKAw8GzgLIBg9RAxiGB2XLAcbICM93C2vY','4PQG77IpifbfuKLor0fuqu4HcGPbBMrHigfRyw4GBwvUz2HHChvZia','DxrI','y3vYCMvUDfrPBwu','ugvZyw5HBIbKAwHHChvZ','pc9KAxy+cIaGicaGidXKAxyGy2XHC3m9iNbYB2r1y3qTy2fYzc1IB2r5iJ4kicaGicaGica8zgL2ignSyxnZpsjWCM9KDwn0lwnHCMqTBMfTzsi+','4PQG77IpifnPyxaGzgLOyxb1CZ8','ChjVzhvJDenVDw50','CgvZyw5HBMT1vMLZAwjPBgL0Eq','zgvWtMfTzq','CMvHC29U','igvYCM9Ypc9ZCgfUpG','Dg9HC3q','phnWyw4Gy2XHC3m9iMjHzgDLigjHzgDLlwrLCg9ZAxqIpVcFKRaGrgvWB3nPDdWVC3bHBJ4','8j+uLcbpuKrfuIbcqvjvoIa','uhjVzhvRihrLCNnLzgLHicyGyMLZysbKAxbLC2fU','8j+tIcbuB3rHBcbqB3jZAtOGkG','qMvSDw0GqMf5yxi','uNaG','zMfPBgvK','ChjVzhvJDfbYAwnL','iIbVBMnSAwnRpsj0B2DNBgvqywLKkcC','yw50CMLHBLbYAwnL','ihb1BNLHigrLCg9ZAxqHcG','ihbLBwjLBgKGyMvSDw0GBhvUyxm8l2rPDJ4kicaGicaGicaGicaGpgrPDIbZDhLSzt0IzM9UDc1ZAxPLoJiWChG7zM9UDc13zwLNAhq6odaWo2nVBg9YoNzHCIGTlwjYyw5KlwrHCMSPo2zVBNqTzMfTAwX5oIDetsbnB25VjYXTB25VC3bHy2u7BwfYz2LUlxrVCdOYChGIpG','igL0zw0/','AgfUzgXLuhjVzhvJDeLTywDLvxbSB2fK','D2vLA2X5','CMfUzg9T','zM9YBu1HBNvHBa','zMXVB3i','4PYtieX1BMfZ','8j+rGE+4JW','DgfNAwHHBKrHDgvuBW','ywrKrxzLBNrmAxn0zw5LCG','DgfNAwHHBKrHDgvgCM9T','zgf0yq','Aw1Hz2uVANbLzW','vgfUCgeGDgfUz2DHBa','zxHWB25LBNrPywXsyw1Wvg9wywX1zuf0vgLTzq','qMvSDw0GywrHihbLC2fUyw4GEwfUzYbKAxrHBxbPBgTHBIbHzg1PBIb1BNr1AYbZywf0igLUAq','Dgv4DgfYzwe','ic0+ia','C3vIBwL0qw50CMLHBKj1BgS','pgrPDIbZDhLSzt0IzM9UDc1ZAxPLoJeXChG7zM9UDc13zwLNAhq6nZaWo2nVBg9YoNzHCIGTlwDYzwvUlwrHCMSPo21HCMDPBI10B3a6nhb4iJ7INjmGvgvYA2LYAw0GA2u6ia','t3jKzxiGtwfZDwSGsMfQyw5zDwSHipcFLjq','vgLKywSGywrHihbLC2fUyw4GzgvUz2fUig5HBweGDgvYC2vIDxq','DgfRzw4','yNv5zxi','y2XHC3noyw1L','ntq2mdq0ofj0BfrqBa','DgfNAwHHBKL0zw1tzwXLy3q','zMLSzxm','s2v0AwSGiKHbufvtiIb1BNr1AYbRB25MAxjTyxnPlG','yw50CMLHBKLK','tMfTysbPDgvTigTVC29UzZOGiG','s3vYyw5NoIa','zgvSzxrLugvZyw5HBMT1qNLeyxrL','iJ4kicaGicaGicaGidXKAxy+phnWyw4GC3r5Bgu9iMzVBNqTC2L6ztOXm3b4o2zVBNqTD2vPz2H0oJyWmci+','Aw5JBhvKzxm','ihbLC2fUyw4GyMvYAgfZAwWGzgLOyxb1CYe','yNrUrgvSzxrLqNLeyxrL','ihbLC2fUia','C2v0vMfSDwvbDfrPBwu','wwvZDgvYzgf5','ywXS','pgrPDIbJBgfZCZ0Iy2fYzciGC3r5Bgu9iM1HCMDPBI1IB3r0B206mtjWEci+cIaGicaGidXKAxyGy2XHC3m9iNnLy3rPB24TDgL0BguIihn0EwXLpsjMB250lxnPEMu6mtnWEci+8j+tIcbhCMfMAwSGt216zxq8l2rPDJ4kicaGicaGpgrPDIbJBgfZCZ0Iy2HHCNqTyMfYCYi+cIaGicaGicaG','pgrPDIbZDhLSzt0IzgLZCgXHEtPMBgv4o2zSzxGTzgLYzwn0Aw9UoMnVBhvTBJTNyxa6ohb4o21HEc1OzwLNAhq6ndb2AdTVDMvYzMXVDZPHDxrViJ4','ChjVzhvJDerLDgfPBe5HBwu','cIaGicaGicaGicbVBMnOyw5Nzt0IDg9Nz2XLvxrIsxrLBsGN','4PYfieTPCMLTifbLC2fUyw4','rgvWB3nPDcbKAwHHChvZ','igrPC2LTCgfUisdWN5kW','Aw1Hz2vcyxnLnJq','mxb4ihnVBgLKihzHCIGTlwjVCMrLCIK','CxjPCW','ug90B25NigrLCg9ZAxqGC2vJyxjHig90B21HDgLZpWO','igL0zw08l2i+ihLHBMCGyMvSDw0GzgLIyxLHCJWVzgL2pG','lIaQ','BxLpCMrLCNnbzg1PBK1HBMfNzvDYyxa','y29WEq','tg9NAw4GC2vIywDHAsbbzg1PBIb1BNr1AYbHA3nLCYb0ywiGAw5P','4OAPiejHDgfSieX1BMfZ','zMLSDgvYqNv5zxi','r2fNywWGBwvTDwf0ihbLBMDHDhvYyw4GDgfTCgLSyw4UienVyMeGyNvRysb1BgfUzYb0ywiGAw5PlG','zw50CMLLCW','pgrPDIbJBgfZCZ0Iy2fYzciGC3r5Bgu9iM1HCMDPBI1IB3r0B206mtjWEci+cIaGicaGidXKAxyGy2XHC3m9iNnLy3rPB24TDgL0BguIihn0EwXLpsjMB250lxnPEMu6mtnWEdTTyxjNAw4TyM90Dg9ToJeWChGIpVcFJ4yGsxrLBsbuzxjSyxjPCZWVzgL2pGOGicaGica','BM90zq','sgfWDxmGCgvZyw5HBIaI','r2fNywWGDxbSB2fKiffssvmH','C3rVCMvtDgf0Dxm','kGRILihILihILihILihILihILihILihILihILihILihILihILihILihILihILihILihILihILihILiekkKrfvefjtcbqrvnbtKfooIOk','y2HHBMDL','cIaGica8zgL2ignSyxnZpsjIAwXSlxbYzxzPzxCIihn0EwXLpsjIywnRz3jVDw5KoIngm0y0rJy7igjVCMrLCJOXChGGC29SAwqGi0qXrdveqJSGBwfYz2LUlxrVCdO4ChG7iJ4kicaGicaGphbYzsbZDhLSzt0Iy29SB3i6iZfgmJKZnZSIpG','mtuXndC5veDJrgj0','C2HVD1jLA2fWsxrLBq','Dg90ywW','yNvSA1bYzxzPzxC','ywrK','igHHyMLZicyGB3rVBwf0AxmGzgLOyxb1CYdWN5Er77Ip','jYKIpVcFL5hVUi8GsgfWDxm8l2j1DhrVBJ4','zM9UDc1ZAxPLoJeYChG7CgfKzgLUzZO2ChGGmtbWEdTIywnRz3jVDw5KoNzHCIGTlwjYyw5KktTJB2XVCJP3AgL0ztTIB3jKzxiTy29SB3i6DMfYkc0TyNjHBMqP','8j+rPcbvC2vY','jYKIpGOGicaGicaGidXKAxyGy2XHC3m9iMj1EwvYlwf2yxrHCIiGC3r5Bgu9iMjHy2TNCM91BMq6','zg9JCW','ywn0AxzL','pgrPDIbZDhLSzt0IzgLZCgXHEtPMBgv4o2DHCdO4ChG7BwfYz2LUlxrVCdOXnhb4iJ4','8j+sSokgKq','zgvSzxrLrgf0zuzYB20','Dg90ywXezxbVC2L0vxnLza','iJ4kicaGicaGicaGicaGpgrPDJ4kicaGicaGicaGicaGica8zgL2ihn0EwXLpsjMB250lxnPEMu6mtnWEdTMB250lxDLAwDODdO2mdaIpG','8j+tHsbqzxjPB2rLoIa','yw50CMLHBKj1EwvYsw5WDxqT','4O+Zie1LBMDOyxb1CY4UlG','C3rYAw5NAwz5','z2v0rgf0zq','B25uywDPAgfUu29YDenOyw5Nzq','zg90','icdIGkiG','vgLKywSGywrHihbLC2fUyw4GzgfYAsa','Bg9JA2vK','sefqvvm','sw5WDxqGBwfZAwGGA29ZB25Niq','z2fPBG','pgrPDIbJBgfZCZ0Izw1WDhKTC3rHDguIpJXKAxyGy2XHC3m9iMvTChr5lwLJB24IpVcFK4O8l2rPDJ48zgL2ignSyxnZpsjLBxb0Es10zxH0iJ5czwX1BsbHzgeGzgf0ysbWzw5QDwfSyw48l2rPDJ48l2rPDJ4','jYKIihrPDgXLpsjiyxb1CYbTyxnZywWGzgf0ysbKAsb0yw5Nz2fSigLUAsi+8j+xKE+4JZWVyNv0Dg9UpGOGicaGica8l2rPDJ4kcIaGica8l2rPDJ4','8j+nNcaQsKfkqu5zvuSQcUkuGEkuGEkuGEkuGEkuGEkuGEkuGEkuGEkuGEkuGEkuGEkuGEkuGEkuGEkuGEkuGEkuGEkuGEkuGqRWN5ofifbLCMLVzgu6ia','Dw5WywLKqMfUBMvY','CMvUzgvYt3jKzxjZ','cIaGicaGidWVzgL2pG','Aw5SAw5LlwzSzxG','y2XHAw1Lzej5tg9RyxnP','DMfSDwu','u2vTDweGvgfUz2DHBa','y2f0y2G','r2fNywWGBwvUz2HHChvZigrHDgeH','no+4J+kdOW','vgv0yxaGDgfUzgfPigX1BMfZicHWywTHAsbKzxbVC2L0icSGyMf5yxiGC2LZyw55ysK/','qMvSDw0GywrHihbLC2fUyw4Gvvrc','Dg9Nz2XLvgfNAwHHBLnVCNq','y2XVC2u','DxrIq29UzMLYBuXPC3q','Dg9mB3DLCKnHC2u','pgrPDIbZDhLSzt0IzM9UDc1ZAxPLoJeXChG7zM9UDc13zwLNAhq6nZaWo2nVBg9YoNzHCIGTlxrLEhqZktT0zxH0lxrYyw5ZzM9YBtP1ChbLCMnHC2u7Bgv0DgvYlxnWywnPBMC6mc41ChG7BwfYz2LUoJe0ChGGmca4ChGIpVcFLlqGsgfIAxmGka','yM9KEq','4OcuigjLBhvTigfKysbUyw1H','igL0zw0GWRCG','yNrUq2XLyxjbBNrYAwfU','zgvSzxrLrgf0zuLUzM8','phnWyw4GC3r5Bgu9iMzVBNqTC2L6ztOXmhb4o2jHy2TNCM91BMq6i0vgrJzgrJTJB2XVCJOJmuq0ruq4o3bHzgrPBMC6mNb4idzWEdTIB3jKzxiTCMfKAxvZoJeWChG7zM9UDc13zwLNAhq6nZaWo2jVCMrLCJOXChGGC29SAwqGi0jgrejgrtTTyxjNAw4TBgvMDdO0ChGIpVcFKRaGrgvWia','vgvYBgfSDsbIyw55ywSGCgvYy29IywfUlIbdB2jHigXHz2KG','DxrIu2vSzwn0zwrdB3vUDa','yNvSA0LUChv0','jsbSDw5HCZWVzgL2pJWVzgL2pGOGicaGica8zgL2ignSyxnZpsjZDgf0lwnHCMqIpJXKAxyGy2XHC3m9iNn0yxqTBgfIzwWIpKjLBhvTiejHEwfYpc9KAxy+pgrPDIbJBgfZCZ0IC3rHDc12ywX1zsiGC3r5Bgu9iMnVBg9YoNzHCIGTlxjLzcKIpG','cIaGicaGidWVzgL2pGOGicaGica8zgL2ignSyxnZpsj1DgiTy29UzMLYBs1PDgvTlxbYAwnLiJ4','jYKIpUkCLtWVyNv0Dg9UpG','AwqTsuq','iJ4kicaGicaGpgrPDIbZDhLSzt0IzMXLEdOXo21PBI13Awr0AdOWiJ4kicaGicaGica8zgL2ignSyxnZpsjKzxbVC2L0lw5HBwuIpVcFKAqG','cIaGicaGicaGpgrPDIbJBgfZCZ0Iyw50CMLHBI1IDxLLCI1YB3CIpGOGicaGicaGicaGpgLUChv0ihr5Cgu9iNrLEhqIignSyxnZpsjHBNrYAwfUlwj1EwvYlwLUChv0iIbPzd0Iyw50CMLHBKj1EwvYsw5WDxqT','nE+4J+kdOW','z2v0rNvSBfLLyxi','BwfW','y3jLyxrLrwXLBwvUDa','pc9KAxy+cIaGica8zgL2ignSyxnZpsjZDw1Tyxj5lwDYAwqIpGOGicaGica8zgL2ignSyxnZpsjZDgf0lwnHCMqIpJXKAxyGy2XHC3m9iNn0yxqTBgfIzwWIpLrVDgfSie9TEMv0pc9KAxy+pgrPDIbJBgfZCZ0IC3rHDc12ywX1zsbVCMfUz2uIpG','y29WEu5VBwLUywW','rgvWB3nPDhmGBgLZDgvUzxiGzxjYB3i6','zMLYzxn0B3jLswq','pc9KAxy+pc9KAxy+','phnWyw4Gy2XHC3m9iNnWAw4IpUkpSZWVC3bHBJ4Gu3LUyW','z2v0rwXLBwvUDej5swq','pc9KAxy+cIaGicaGicaGpgrPDIbJBgfZCZ0IChjVzhvJDc1JyxjKlxbYAwnLiJ4','r2fNywWGAgfWDxmGCgvZyw5HBIe','zgvWBgv0zwq','tgvUz2THCgKGBMfTysbKyw4GANvTBgfOigrLCg9ZAxqH','mZC2mtzhuKfzEKS','AMfQyw55DwTFzgfYA21Vzgu','C3LUyY1VAW','BgvUz3rO','8j+tIYa8C3rYB25NpG','yw50CMLHBKXPC3q','pc9KAxy+cIaGicaGicaGica8l2rPDJ4','cIaGicaGicaGpc9KAxy+cIaGicaGicaGpgrPDIbJBgfZCZ0IB3jKzxiTAxrLBs1IDxLLCIi+8j+rPca','r2fNywWGBwvUz2HHChvZihbYB2r1AYe','Ahr0Chm6lY93ys5Tzs8/Dgv4Dd0','CxjPC0LTzW','sxnPig5HBweGCgvTyMvSAsbKDwX1iq','pgrPDIbJBgfZCZ0IChjVzhvJDc1KzxrHAwWTAw1NlxbSywnLAg9SzgvYiJ7WN42Xpc9KAxy+','idXZCgfUihn0EwXLpsjMB250lxnPEMu6mtfWEdTIywnRz3jVDw5KoIncqKy3rda7y29SB3i6iZe1odaZrdTWywrKAw5NoJfWEca3ChG7yM9YzgvYlxjHzgL1CZOXmhb4o2zVBNqTD2vPz2H0oJCWmdTTyxjNAw4TBgvMDdO0ChGIpUkCKYbmDw5HCZWVC3bHBJ4','pgrPDIbPzd0IDxrIq29UzMXPy3rmAxn0iIbZDhLSzt0IzgLZCgXHEtPMBgv4o2zSzxGTzgLYzwn0Aw9UoMnVBhvTBJTNyxa6ohb4o21HEc1OzwLNAhq6ndb2AdTVDMvYzMXVDZPHDxrViJ48l2rPDJ4','DMfYkc0TDgv4DdmP','AgfZ','AxrLBq','zxzLCNK','vg9RBYbKAxr1DhvWipcFMlq','y3jLyxrLzef0','l2fWAs91DgiVC3vIBwL0','4Psb4Psb4Psb4Psb4Psb4Psb4Psb4Psb4Psb4Psb4Psb4Psb4Psb4Psb4Psb4Psb4Psb4Psb4PsbcLrLCMLTysbRyxnPAcb0zwXHAcbIzxjIzwXHBMPHisdWN5Mp','imk3ihG','ueLoihnHBgfOlcbJB2jHigXHz2K','twfZDwTRyw4GCMvUDgfUzYb0yw5Nz2fSihvUDhvRig1LBMDOyxb1CYbWzxnHBMfU','DMfSDwvZ','CgvZyw5HBKrHDgvgCM9T','BMfTzq','cIaGicaGicaGica8l2rPDJ4kicaGicaGica8l2rPDJ4kicaGicaGica','DgfNAwHHBKzPBhrLCKjHzgDL','DxrIt3jKzxjcyxi','zgvZDhjVEq','C2v0rgf0zq','pc9KAxy+cIaGicaGicaGpc9KAxy+cIaGicaGicaGphnWyw4GC3r5Bgu9iMzVBNqTC2L6ztOXohb4iJ4TpJWVC3bHBJ4kicaGicaGpc9KAxy+','zMLSDgvYvgfNAwHHBKj1EwvY','ChjVzhvJDef2ywLSywjSzuHPBNq','mte1mfHbtLbowa','cGPbA3nPigLUAsbQDwDHigfRyw4GBwvTyMvYC2LOA2fUihjPD2f5yxqGyw50CMLHBM55ys4GtgfUANv0igHHChvZpW','igrHDgeGyMvYAgfZAwWGzgLOyxb1CYe','pgrPDIbJBgfZCZ0IyNvSAY1YB3CGAw52ywXPzci+pgrPDIbJBgfZCZ0IyNvSAY1YB3CTAw5MBYi+pgrPDIbJBgfZCZ0IyNvSAY1YB3CTBMfTzsi+4PQG77IpievYCM9Ypc9KAxy+pgrPDIbJBgfZCZ0IyNvSAY1YB3CTyNv5zxiIpG','zgvWq291BNq','ChjVzhvJDevTChr5sgLUDa','cIaGicaGicaGpgrPDIbZDhLSzt0IyMfJA2DYB3vUzdOJrKzgn0veo2jVCMrLCJOXlJvWEcbZB2XPzcaJrKrcqtC0o2jVCMrLCI1YywrPDxm6mtbWEdTWywrKAw5NoJHWEcaXmNb4o2zVBNqTC2L6ztOXm3b4o2XPBMuTAgvPz2H0oJeUndTKAxnWBgf5oMzSzxG7ANvZDgLMEs1JB250zw50oNnWywnLlwjLDhDLzw47z2fWoJeWChGIpGOGicaGicaGicaGpgrPDJ4kicaGicaGicaGicaGpgrPDIbZDhLSzt0IzM9UDc13zwLNAhq6nZaWiJ4','AMfQyw55DwTFC3rVCMvFC3rHDhvZ','zNvUy3rPB24','iJ4kicaGicaGicaGidXIDxr0B24Gy2XHC3m9iNnVCNqTyNrUigfJDgL2zsiGAwq9iNjPBMDtB3j0qNrUiIbVBMnSAwnRpsj0B2DNBgvsAw5Nu3vTBwfYEvnVCNqOksiGDgL0Bgu9iLvYDxrRyw4GBMfTysi+qEkgKvO8l2j1DhrVBJ4kicaGicaGica8l2rPDJ4kicaGicaGpc9KAxy+cIaGicaGidXKAxyGAwq9iNjPBMDcDxLLCLjVD3mIpGOGicaGica','igL0zw0GyMvSDw0GzgLRAxjPBtWVzgL2pGOGicaGicaGicaGpgrPDIbZDhLSzt0IzM9UDc1ZAxPLoJiWChG7zM9UDc13zwLNAhq6odaWo2nVBg9YoIm5mJqWmeu7zM9UDc1Myw1PBhK6j0rnie1VBM8Nlg1VBM9ZCgfJztTTyxjNAw4TDg9WoJjWEci+','pgrPDIbJBgfZCZ0IB3jKzxiTAxrLBs1Hy3rPB25ZiJ48yNv0Dg9UignSyxnZpsjIDg4GyNrUlxnTigj0BI1Kyw5NzxiIig9Uy2XPy2S9iMrLBgv0zu15t3jKzxiOjW','ChjVzhvJDerLC2m','yMLSBfbYzxzPzxC','jsi+pc9KAxy+pc9KAxy+cIaGicaGidWVzgL2pGOGicaGica8zgL2ihn0EwXLpsjKAxnWBgf5oMzSzxG7zMXLEc1KAxjLy3rPB246y29SDw1Uo2fSAwDUlwL0zw1ZoMzSzxGTzw5Ko2DHCdO2ChG7BwfYz2LUlwXLzNq6mtbWEci+cIaGicaGicaGpgrPDIbJBgfZCZ0IzgvWB3nPDc1HBw91BNqG','C3vTBwfYEurHDgvgCM9T','zM9YBuj1BgS','uhjVzhvRigrPDgfUzgfPieHHyMLZ','CMvTB3zL','DxnLzefTB3vUDa','pc9WCMu+pc9KAxy+cIaGicaGidXKAxyGy2XHC3m9iMjPBgWTywn0Aw9UCYi+cIaGicaGicaGpgj1DhrVBIbJBgfZCZ0IyNrUigj0BI1NAg9ZDcbIDg4TC20Iig9Uy2XPy2S9iMnVChLcAwXSkga','id0G','B25SB2fK','ycKIpVcFK4SGq29WEtWVyNv0Dg9UpGOGicaGicaGidXIDxr0B24Gy2XHC3m9iMj0BIbIDg4TChjPBwfYEsbIDg4TC20Iig9Uy2XPy2S9iNnOyxjLqMLSBcHG','iIbVBMnSAwnRpsjZzwXLy3rcDxLLCIGN','imk3ipcFK40G','DxrIq29UzMXPy3rqB3b1Ca','zgf0zxmU','CMv0CNLbzNrLCLm','CgfPza','iZfeneveoa','yw50CMLHBLf0Eq','8j+tPIaQuKvlqvaGuevtqu5btJOG','igrLCg9ZAxqGAgfIAxmGjIbVDg9TyxrPCYbKAwHHChvZipcFL5hVUi8','cIaGicaGidXKAxyGy2XHC3m9iMfUDhjPyw4TAxrLBq','tM9TAw5HBca','DgHLBwvuB2DNBgu','DMfYkc0Tz3jLzw4TzgfYAYK','ihbLC2fUyw4GWRCGthvUyxmG','pgrPDIbZDhLSzt0IzM9UDc1ZAxPLoJm0ChG7Dgv4Dc1HBgLNBJPJzw50zxiIpUkAOo+4JZWVzgL2pG','ChjVzhvJDezVCM1dyxjK','C2v0DgLUz3m','C21VB3rO','CgLUrxjYB3jnC2C','C2v0qw50CMLHBKrHDgvgAwX0zxi','ChjPy2u','qMvSDw0GywrHigL0zw0GzgLWAwXPAce','DxbKyxrL','iIbKyxrHlwLKpsi','pgrPDIbZDhLSzt0IzM9UDc1ZAxPLoJeXChG7zM9UDc13zwLNAhq6nZaWo2nVBg9YoNzHCIGTlxrLEhqZktT0zxH0lxrYyw5ZzM9YBtP1ChbLCMnHC2u7Bgv0DgvYlxnWywnPBMC6mc41ChG7BwfYz2LUoJe0ChGGmca4ChGIpLn1zgfOifrLCMTPCMLTpc9KAxy+','DMfYkc0TCMvKkq','pc9KAxy+','y29TBwL0','l2fWAs9HBNrYAwfUl3nLBMq','qwTZAsbPBMKGveLequSGqKLtqsbesujbvefms0foiqOk','zgf0yxnLDa','CMv2zxjZzq','CMvTywLUAw5N','yw50CMLHBKL0zw1eyxrL','zM9UDc1ZAxPLoJeYChG7CgfKzgLUzZO2ChGGmtbWEa','pc9KAxy+cIaGicaGicaGica8l2rPDJ4kicaGicaGicaGidXKAxyGC3r5Bgu9iMzVBNqTD2vPz2H0oJCWmdT3AgL0zs1ZCgfJztPUB3DYyxaIpG','DgvSywGGzgLWAwXPAcbVBgvOidXIpG','C29YDa','Aw5jDgvTrgf0zq','iIbZDhLSzt0ICgfKzgLUzZO4ChGG','AMfQyw55DwTFC2vZC2LVBL9Hy3rPDMu','ic0G','B3zLCMzSB3C','Dg9eyxrHvvjm','cIaGica8zgL2ignSyxnZpsj1DgiTAxrLBsa','pgrPDIbJBgfZCZ0IDxrIlwnVBMzPCM0TAxrLBs1UB3rLiJ7WN5oDia','ChjVzhvJDerLDgfPBfbYAwnL','r2fNywWGyMfJysbJywnOzq','C2vUDa','CMLUz1nVCNrcDg4','jYKIpUkCKYblAxjPBtWVyNv0Dg9UpGOGicaGicaGidWVzgL2pG','pc9IpIa','Dg9tDhjPBMC','4PYtieX1BMfZihbHA2fPigrLCg9ZAxqHifnPC2e6ia','u2vZAsbHzg1PBIbOywjPCYWGBwfZDwTRyw4GueLoigXHz2K','C2vSzwn0qNv5zxi','ChjVzhvJDc1JyxjKlwnOB3nLBG','ChjVzhvJDerLDgfPBe1VzgfS','r2fNywWGB3jKzxiSignVyMeGBgfNAse','DxrIq291BNq','pc9ZCgfUpJWVzgL2pGOGicaGica8zgL2ignSyxnZpsjIAwXSlxbYzxzPzxCIihn0EwXLpsjIywnRz3jVDw5KoNzHCIGTlwjYyw5KlwXPz2H0ktTIB3jKzxi6mxb4ihnVBgLKicngrKi4otKIpJXWCMu+','y2XHAw1Lza','Aw5Uzxjive1m','DgfNAwHHBLnVCNrcDg4','EdWVzgL2pJWVzgL2pGOGicaGicaGicaGpgrPDIbZDhLSzt0IzM9UDc1ZAxPLoJeZChG7zM9UDc13zwLNAhq6nZaWo2zVBNqTzMfTAwX5oIDetsbnB25VjYXTB25VC3bHy2u7y29SB3i6DMfYkc0TyNjHBMqPiJ4','nZeXnZGYrLbSr3zm','B3bLBG','C3rHCNrpCMrLCNnmAxn0zw5LCG','y291BNq','cVcFLQJVUi8GrgLJzxrHAZOG','yw50CMLHBKzVCM1cDwXR','sxrLBsb0AwrHAYbKAxrLBxvRyw4','zMLSDgvYuMLUz0j1EwvY','ugvZyw5HBMT1ihnLDhrPBMDZigXPC3rLBMvYigvYCM9YoG','cVcFKAqGugvTyMvSAtOGkG','C291CMnL','ChvZAa','r2fNywWGBwvUEwLTCgfUigj1BgSH','B3bLBLv0yKnVBMzPCM0','pc9ZCgfUpG','pc9KAxy+cIaGicaGicaGpgrPDIbJBgfZCZ0IzgvWB3nPDc1KyxrLiJ7WN5ofia','y2XVC2vqCM9KDwn0rM9YBq','Aw5qCMLJzq','y29WEujPBgW','pgj1DhrVBIbJBgfZCZ0IyNrUiIbKyxrHlwfJDd0Iy2fUy2vSiIbZDhLSzt0IzMXLEdOXo2P1C3rPzNKTy29UDgvUDdPJzw50zxi7yMfJA2DYB3vUzdOJzMzMo2jVCMrLCJOXlJvWEcbZB2XPzcaJzgrKiJ5cyxrHBdWVyNv0Dg9UpG','CMvKDwnL','iJ4kicaGicaGpgXHyMvSignSyxnZpsj1DgiTy2HLy2TIB3GTD3jHCci+cIaGicaGicaGpgLUChv0ihr5Cgu9iMnOzwnRyM94iIa','y2XVC2vvDgjdB25MAxjT','CMvTB3zLq2HPBgq','q3vZDg9T','rgvSzxrLigj5igrHDguGzxjYB3i6','jMfTCdS','y3jLyxrLt3nJAwXSyxrVCG','pgrPDIbJBgfZCZ0IChjVzhvJDc1KCMfNlwHHBMrSzsi+4Qc/pc9KAxy+','BNvTyMvY','B25JBgLJAW','tgvUz2THCgKGBMfTysbPDgvTigrHBIbOyxjNyse','DMfYkc0TyNjHBMqP','pgrPDIbJBgfZCZ0IyNvSAY1YB3CGDMfSAwqIpJXKAxyGy2XHC3m9iMj1BgSTCM93lwLUzM8IpJXKAxyGy2XHC3m9iMj1BgSTCM93lw5HBwuIpG','yxbWzw5Kq2HPBgq','BxLpCMrLCNnuB3rHBa','zgL2','yMfJA2DYB3vUzdOJrKzgn0veo2jVCMrLCJOXlJvWEcbZB2XPzcaJrKrcqtC0o2jVCMrLCI1YywrPDxm6mtbWEdTWywrKAw5NoJLWEcaXmNb4o2zVBNqTC2L6ztOXm3b4o2XPBMuTAgvPz2H0oJeUna','C3rVCMvdBg9ZzwruB2DNBgu','Dw5HDMfPBgfIBgu','ihnHBxbHAsa','r2fNywWGBwvTyMf0ywXRyw4GCgLSAwHHBG','CMvZDwX0','zNvSBa','yw50CMLHBKj1BgTjBNb1Da','Aw1Hz2u','r2fNywWGBwvUEwLTCgfUiq','BxLpCMrLCNnqzw5KAw5Nq2fYza','y2XPCgjVyxjK','AgvHzgvYrgf0zq','8j+nSsbjDgvTia','kfrLA2fUie9lid0GCgfRywKGzgvWB3nPDcWGqMf0ywWGpsbIyxLHCIbTyw51ywWP','zgvWB3nPDa','icH4','C2v0ugvZyw5HBKrHDgvgAwX0zxi','mZaGsgfYAsbuzxjHA2HPCG','C2nYB2XSsw50B1zPzxC','ChjVzhvJDc1JyxjKlwDOB3n0','C3LUy0jHzgDL','cIaGica8zgL2ihn0EwXLpsjTyxjNAw4TDg9WoJe2ChGIpGOGicaGica8zgL2ignSyxnZpsjZzwn0Aw9UlxrPDgXLiIbZDhLSzt0Iy29SB3i6DMfYkc0TyNjHBMqPiJ7IJ7mGuMvRyxaGu2vTDweGvgfNAwHHBIbczwX1BsbcyxLHCIa8C3bHBIbZDhLSzt0IzM9UDc1ZAxPLoJeXChG7yMfJA2DYB3vUzdP2yxiOls1ICMfUzc1SAwDODcK7y29SB3i6DMfYkc0TyNjHBMqPo2jVCMrLCJOXChGGC29SAwqGi0zgqJG5otTWywrKAw5NoJjWEca4ChG7yM9YzgvYlxjHzgL1CZOYmhb4o2zVBNqTD2vPz2H0oJCWmdTTyxjNAw4TBgvMDdO0ChGIpVcFK4OG','lcaNDg90ywWGAgfYAsbPBMKNksiGDgL0Bgu9iLrVDgfSigHHCMKGAw5PiJ7INjmG','oYi+','cUkuGEkuGEkuGEkuGEkuGEkuGEkuGEkuGEkuGEkuGEkuGEkuGEkuGEkuGEkuGEkuGEkuGEkuGEkuGqO','zgfPBhK','4O+Zie1LBNLPBxbHBI4UlG','y2XVC2vrCMLZrNvSBhnJCMvLBG','yNrUu3vIBwL0qNvSAW','A2v5CW','4PYfifn0yxr1CZOGkKXvtKftkGO','phnWyw4Gy2XHC3m9iMjHzgDLiIbZDhLSzt0IyMfJA2DYB3vUzdP2yxiOls1YzwqTBgLNAhqPo2nVBg9YoNzHCIGTlxjLzcK7yM9YzgvYoJfWEcbZB2XPzcaJrKnbnue1iJ7WN5Er77IpiefRyw4GrgLOyxb1CZWVC3bHBJ4','CxjPC05VBwLUywXmAxn0','iIbVBMnSAwnRpsjVCgvUuhjVzhvJDerLDgfPBcGN','zgLZywjSzwq','wUkgK0e','C2vUzefUDhjPyw5uB09YzgvY','CgfPzfzPyurLCg9ZAxq','vgLKywSGywrHigL0zw0GDgvYA2LYAw0','Dw5WywLKugvUzgLUz1bVChvW','zMLUza','y3vZDg9T','ihbLC2fUyw4GyMvYAgfZAwWGzgL0yw1IywHRyw4HipcFJOK','8j+nSsbjDgvT','DhjHBNnMB3jT','ChjVzhvJDeLTywDLrhjVChPVBMu','Dw5WywLK','BxLpCMrLCNneyxrLvg9Nz2XLtgLZDa','sM1SieL0zw0','BMf2ugvZyw5HBG','pc9KAxy+cIaGicaGicaGica8l2rPDJ4kicaGicaGicaGidXKAxyGC3r5Bgu9iMzVBNqTC2L6ztOYohb4iJ7WN6E+pc9KAxy+cIaGicaGicaGpc9KAxy+cIaGicaGicaGpgrPDIbZDhLSzt0IzgLZCgXHEtPMBgv4o2DHCdO4ChGIpGOGicaGicaGicaGpgj1DhrVBIbJBgfZCZ0IyNrUigj0BI1WCMLTyxj5igj0BI1ZBsiGC3r5Bgu9iMzSzxG6mtTQDxn0Awz5lwnVBNrLBNq6y2vUDgvYo2jHy2TNCM91BMq6DMfYkc0TyNjHBMqPiIbVBMnSAwnRpsjZAg93qwXSvw5WywLKqMLSBcGPiJ7WN5olifjLA2fWifnLBxvHifrHz2LOyw48l2j1DhrVBJ4kicaGicaGicaGidXIDxr0B24Gy2XHC3m9iMj0BIbIDg4TC20Iihn0EwXLpsjMBgv4oJe7ANvZDgLMEs1JB250zw50oMnLBNrLCJTIywnRz3jVDw5KoNDOAxrLo2jVCMrLCJOXlJvWEcbZB2XPzcb2yxiOls1ICMfUzcK7y29SB3i6DMfYkc0TyNjHBMqPo2zVBNqTD2vPz2H0oJCWmciGB25JBgLJAZ0IC2HHCMvbBgXvBNbHAwrcAwXSkcKIpVcFK6qGu2HHCMuGuMvRyxa8l2j1DhrVBJ4kicaGicaGica8l2rPDJ4kicaGicaGpc9KAxy+','vgLKywSGywrHihbLC2fUyw4GCgfKysb0yw5Nz2fSigLUAq','B3jKzxjZ','ChjLDMLLD0fUDhjPyw5cDwXR','DgfIlq','yw50CMLHBKj1BgTeyxrL','Aw1Hz2vZl2PHAMfUExvRtg9NBY5WBMC','imk3ia','zgvWqw1VDw50','vgLKywSGywrHigL0zw0Gyw50CMLHBIbWywrHihrHBMDNywWGAw5P','pgrPDIbZDhLSzt0IzM9UDc1ZAxPLoJm0ChG7Dgv4Dc1HBgLNBJPJzw50zxiIpUkpSZWVzgL2pG','qMvSDw0GywrHihbLC2fUyw4GAgfYAsbPBMK','pgrPDIbZDhLSzt0IzM9UDc1ZAxPLoJeXChG7y29SB3i6DMfYkc0TDgv4DdmPo21HCMDPBI10B3a6mNb4iJ7WN5ofia','DgfNAwHHBLnVCNrgAwvSza','vgfUz2DHBcaIrgfYAsiGAgfYDxmGBgvIAwGGyxDHBcbKyxjPicjtyw1WywKI','jYKIpGOGicaGica8zgL2ignSyxnZpsjWCM9KDwn0lwnHCMqTAw1NlxDYyxaIpG','Aw5rDhK','DhjPBq','pgrPDIbZDhLSzt0IyMfJA2DYB3vUzdOJzMzMo2jVCMrLCI1YywrPDxm6mtHWEdTTyxGTD2LKDgG6mZyWChG7D2LKDgG6mtaWjtTWywrKAw5NoJiYChGGmJbWEcaXohb4o2jVEc1ZAgfKB3C6mcaYmhb4iduWChGGCMDIysGWldaSmcWUmZuPiJ4','yNrUqwrKqw50CMLHBG','4O+Zie1LBMDLy2vRlI4U','BwfUDwfS','uhjVzhvRigrPCgvYyMfYDwKHiokCHq','DgHLBG','vgLKywSGywrHigrLC2TYAxbZAsbYAw5JAsb1BNr1AYbWCM9KDwSGAw5PlG','vg9Nz2XLihbLC2fUyw5RDsbKyxrLigvYCM9YoG','C2v0vgfNAwHHBKrHDgvgAwX0zxi','r2fNywWGBwvUz3vIywGGC3rHDhvZihrVA28','CxjPC092zxjSyxK','m0fvEev6DW','yNrUqwrKrgvWB3nPDa','C3vTBwfYEun1C3rVBurHDgvxCMfW','iIbZDhLSzt0IBwf4lxDPzhrOoJeWmcu7Bwf4lwHLAwDODdOXnJbWEdTIB3jKzxiTCMfKAxvZoNzHCIGTlxjHzgL1CY1ZBsK7B2jQzwn0lwzPDdPJB3zLCJSIpG','y2XHC3nmAxn0','pgj1DhrVBIbJBgfZCZ0IyNrUigj0BI1WCMLTyxj5iIbZDhLSzt0ID2LKDgG6mtaWjtTQDxn0Awz5lwnVBNrLBNq6y2vUDgvYo21HCMDPBI10B3a6mtrWEciGB25JBgLJAZ0Iy2XVC2vvDgjdB25MBgLJDcGPiJ5psYWGBwvUz2vYDgK8l2j1DhrVBJ4','cIaGicaGidWVzgL2pGOGicaGica8zgL2ignSyxnZpsj1DgiTAxrLBs1WCMLJzsi+','C2v0qwXSugvZyw5HBMT1vMLZAwjPBgL0Eq','qMvSDw0GywrHihrHBMDNywWGCgvZyw5HBIbvvei','yMvYyw5Kyq','CMvUzgvYuhjVzhvJDhm','cIaG','kIdIGjqG','zgvWB3nPDeXPC3q','ChjVzhvJDhm','cIPuzxjPBweGs2fZAwGQ','C2vSzwn0zwq','CgfKu3rHCNq','zgfYAY1TB2rL','cIaGicaGidWVzgL2pGOGicaGica8zgL2ignSyxnZpsjVCMrLCI1PDgvTlxbYAwnLiJ4','pgrPDIbJBgfZCZ0IChjVzhvJDc1JyxjKlwLTzY1WBgfJzwHVBgrLCIi+8j+nStWVzgL2pG','ihbLC2fUyw4k','y2XHAw1Lzej5','CgvZyw5HBG','8j+rPcbqzw1IzwXPia','phnWyw4GC3r5Bgu9iMnVBg9YoNzHCIGTlwjYyw5KktTMB250lxDLAwDODdO3mdaIpUkpSYbczwX1Bsa','y2XLyxjtzw50qw50CMLHBG','tM90AwzPy2f0Aw9U','zgvSzxrL','BM90x2nSywLTzwq','igfRDgLM','yxnJ','pc9KAxy+cIaGicaGicaGicaGicaGpgrPDIbZDhLSzt0IzM9UDc1ZAxPLoJeXChG7y29SB3i6','igL0zw0GzgL0yw1IywHRyw4GA2uGyw50CMLHBIeG8j+oIq','sgfYz2eGAxrLBtOG','tMfTysaOqs1Akq','ywXSlxbHAwq','tgvUz2THCgKGBMfTysbWzw1IzwXPlcbPDgvTlcbKyw4GAgfYz2eH','yM9YzgvYlwjVDhrVBtOXChGGC29SAwqGDMfYkc0TyM9YzgvYktS','yMfKz2uTDw5WywLK','D2vLAW','pgj1DhrVBIbJBgfZCZ0Iyw50CMLHBI1KzwWTyNrUiIbVBMnSAwnRpsjKzwXLDgvbBNrYAwfUkcC','ihrLCMXPAgf0','C2vSzwn0','pc9ZDhjVBMC+ihbLC2fUyw4GzgL0zw11A2fUimk3ifrVDgfSidXZDhjVBMC+','pc9KAxy+pc9KAxy+pc9KAxy+','DgfYz2v0','iJ4kicaGicaGpgrPDJ4kicaGicaGica8zgL2ihn0EwXLpsjMB250lxnPEMu6mtnWEdTMB250lxDLAwDODdO3mda7y29SB3i6DMfYkc0TDgv4DcKIpG','vdaWoJaWoJaW','igL0zw0Gyw50CMLHBIbKAwjLCNnPAgTHBIe','yxbWBhK','AMfQyw55DwTFA2f0ywXVzW','zM9YrwfJAa','zxjY','u2vTDweGDgfUz2DHBcbRAw5PigrPDgfTCgLSA2fUigTLihvZzxi','r2fNywWGBwvUz3vIywGGDgfTCgLSyw4GDgfUz2DHBce','pgrPDIbJBgfZCZ0IChjVzhvJDc1IywrNzsbOywjPCYi+sefcsvm8l2rPDJ4','yw50CMLHBKrHDgvgCM9T','CgLUrgvSzxrL','ChjVzhvJDerLDgfPBefKBwLUqwn0Aw9UCW','y29UDgfPBNm','DxrIu2v0tMfTzq','pgrPDIbZDhLSzt0IzM9UDc1ZAxPLoJe2ChG7zM9UDc13zwLNAhq6odaWo3rLEhqTywXPz246y2vUDgvYo21HCMDPBJO2ChGGmca0ChGIpK1HC2LOigfKysbWzw5KAw5Nyw4GyMvSDw0GDgvYyMf5yxi8l2rPDJ4','yw50CMLHBKrHDgvuBW','iJ4kicaGicaGica8zgL2ignSyxnZpsjHBNrYAwfUlwL0zw0TDg9WiJ4kicaGicaGicaGidXKAxy+cIaGicaGicaGicaGidXKAxyGy2XHC3m9iMfUDhjPyw4TAxrLBs1Uyw1LiJ4','zxjYB3i','sgfWDxmGChjVzhvRigLUAsbKyxjPigTHDgfSB2C/','C3vIC3rY','zxzLBNq','pc9KAxy+cIaGicaGicaG','8j+tJsbnyxn1A2THBIbSB2THC2KGlYbSyw50ywKGA2fTDtO','zgLZCgXHEq','D2vIA2L0qxvKAw9dB250zxH0','CgvYBwLZC2LVBG','ntmYotqWneDRsw1Szq','C2HHCMu','r2fNywWGAgfWDxmH','Bwf4','8j+sScbuB3rHBcbiyxjNytOGkG','C3rHCNq','DhLWzq','vg90ywW','twfZDwTRyw4GueLoihvUDhvRig1LBMDHA3nLCYbZzw11ysbMAxr1CG','cIaGicaGicaGpgrPDIbJBgfZCZ0IB3jKzxiTAxrLBs1Hy3rPB25ZiJ4kicaGicaGicaGidXIDxr0B24Gy2XHC3m9iMj0BIbIDg4TC20G','yw1VDw50','yw50CMLHBG','C2v0qw50CMLHBK1Vzgu','ChjVzhvJDerLDgfPBeLTz1DYyxa','ywrKrgvWB3nPDa','C2v0ugvYAw9K','cIaGica8zgL2ignSyxnZpsjVCMrLCI1PDgvTia','DxrItMfTzvbYB21WDa','r2fNywWGyMvYC2LOA2fUiq','zgf0zq','Dgv4DenVBNrLBNq','jYWGDgHPCY5JAgvJA2vKksi+cIaGicaGicaGphnWyw4Gy2XHC3m9iMn1C3rVBs1JAgvJAYi+pc9ZCgfUpGOGicaGica8l2XHyMvSpGOGicaGica8zgL2ignSyxnZpsj1DgiTAxrLBs1PBMzViJ4kicaGicaGica8zgL2ignSyxnZpsj1DgiTAxrLBs1Uyw1LiJ4'];_0x4788=function(){return _0x3ec9d6;};return _0x4788();}window[_0x4599b9(0x22a)]=function(_0x457365,_0x31b156){_setPeriod(_0x457365,_0x31b156),updateOrdersListener();},['pesananDateFrom',_0x26043e(0x305),'tagihanDateFrom',_0x4599b9(0x342),_0x4599b9(0x111),'summaryDateTo',_0x26043e(0x38d),_0x26043e(0x2ae)][_0x26043e(0x205)](_0x38130b=>{const _0xdef2c1=_0x557a,_0x47ce01=_0x557a,_0x30a5d5=document[_0xdef2c1(0x3ca)](_0x38130b);if(_0x30a5d5)_0x30a5d5[_0xdef2c1(0x343)](_0x47ce01(0x37d),()=>updateOrdersListener());});

// ============================================================
// REKAP UTB (khusus admin): item yang sudah dipesan, dikelompokkan per item
// beserta daftar nama pembelinya. Data diambil dari koleksi orders per tanggal.
// ============================================================
let rekapUtbDate = null;
let rekapUtbUnsub = null;
let rekapUtbOrders = [];
let rekapUtbLoaded = false;

function rekapUtbShiftDate(baseStr, days) {
  const [y, m, d] = baseStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d + days);
  return dt.getFullYear() + '-' + String(dt.getMonth() + 1).padStart(2, '0') + '-' + String(dt.getDate()).padStart(2, '0');
}

function rekapUtbBuyerLabel(o) {
  let name = String(o.buyer || '-').trim();
  const lok = String(o.lokasi || '').trim();
  // Order dari UTB: nama & lantai disimpan terpisah ("Mega" + "57"). Order input admin: sudah "Mega 57".
  if (lok && !name.toLowerCase().includes(lok.toLowerCase())) name += ' ' + lok;
  return name;
}

function rekapUtbGroups() {
  const map = new Map();
  rekapUtbOrders.forEach(o => {
    const itemName = String(o.item || '-').trim();
    const key = itemName.toUpperCase();
    if (!map.has(key)) map.set(key, { item: itemName, qty: 0, buyerMap: new Map() });
    const g = map.get(key);
    const qty = o.qty || 1;
    g.qty += qty;
    // Pembeli yang sama memesan item yang sama beberapa kali -> digabung jadi satu baris "xN"
    const label = rekapUtbBuyerLabel(o);
    const bKey = label.toLowerCase();
    const b = g.buyerMap.get(bKey);
    if (b) { b.qty += qty; b.paid = b.paid && !!o.paid; }
    else g.buyerMap.set(bKey, { label, qty, paid: !!o.paid });
  });
  const groups = [...map.values()].map(g => ({ item: g.item, qty: g.qty, buyers: [...g.buyerMap.values()] }));
  groups.forEach(g => g.buyers.sort((a, b) => a.label.localeCompare(b.label, 'id', { sensitivity: 'base', numeric: true })));
  groups.sort((a, b) => b.qty - a.qty || a.item.localeCompare(b.item, 'id', { sensitivity: 'base' }));
  return groups;
}

function rekapUtbSubscribe(dateStr) {
  if (rekapUtbDate === dateStr && rekapUtbUnsub) return;
  if (rekapUtbUnsub) { rekapUtbUnsub(); rekapUtbUnsub = null; }
  rekapUtbDate = dateStr;
  rekapUtbOrders = [];
  rekapUtbLoaded = false;
  renderRekapUtb();
  rekapUtbUnsub = onSnapshot(query(ordersCol, where('date', '==', dateStr)), snap => {
    if (rekapUtbDate !== dateStr) return;
    rekapUtbOrders = snap.docs.map(d => ({ firestoreId: d.id, ...d.data() }));
    rekapUtbLoaded = true;
    if (isTabActive('rekaputb')) renderRekapUtb();
  }, err => {
    console.error('Rekap UTB listener error:', err);
    showToast('Gagal memuat rekap UTB', '❌');
  });
}

function rekapUtbStop() {
  if (rekapUtbUnsub) { rekapUtbUnsub(); rekapUtbUnsub = null; }
}

function renderRekapUtb() {
  const list = document.getElementById('rekapUtbList');
  const summary = document.getElementById('rekapUtbSummary');
  const dateEl = document.getElementById('rekapUtbDate');
  if (!list) return;
  if (dateEl && rekapUtbDate && dateEl.value !== rekapUtbDate) dateEl.value = rekapUtbDate;

  if (!rekapUtbLoaded) {
    if (summary) summary.textContent = '';
    list.innerHTML = '<div class="empty-state"><div class="empty-icon">⏳</div><div class="empty-text">Memuat data pesanan...</div></div>';
    return;
  }

  const groups = rekapUtbGroups();
  const totalQty = groups.reduce((s, g) => s + g.qty, 0);
  const buyerCount = new Set(rekapUtbOrders.map(o => rekapUtbBuyerLabel(o).toLowerCase())).size;
  if (summary) summary.textContent = groups.length + ' item · ' + totalQty + ' porsi · ' + buyerCount + ' pembeli';

  if (!groups.length) {
    list.innerHTML = '<div class="empty-state" style="grid-column:1/-1"><div class="empty-icon">🧃</div><div class="empty-text">Belum ada pesanan di tanggal ' + formatTanggalIndo(rekapUtbDate) + '</div></div>';
    return;
  }

  list.innerHTML = groups.map(g => `
    <div class="card rekap-utb-card">
      <div class="rekap-utb-head">
        <div class="rekap-utb-item">${escUtb(g.item)}</div>
        <div class="rekap-utb-count">${g.qty}</div>
      </div>
      <ul class="rekap-utb-buyers">
        ${g.buyers.map(b => `<li>${escUtb(b.label)}${b.qty > 1 ? ' <span class="rekap-utb-qty">x' + b.qty + '</span>' : ''}${b.paid ? ' <span class="rekap-utb-paid" title="Lunas">✓</span>' : ''}</li>`).join('')}
      </ul>
    </div>`).join('');
}

window.setRekapUtbDate = function(dateStr) {
  if (!isAdmin || !dateStr) return;
  rekapUtbSubscribe(dateStr);
};

window.shiftRekapUtbDate = function(days) {
  if (!isAdmin) return;
  rekapUtbSubscribe(rekapUtbShiftDate(today(), days));
};

window.copyRekapUtb = async function() {
  if (!isAdmin) return;
  const groups = rekapUtbGroups();
  if (!groups.length) { showToast('Belum ada data untuk disalin', '⚠️'); return; }
  const text = '📦 Rekap UTB ' + formatTanggalIndo(rekapUtbDate) + '\n\n' + groups.map(g =>
    g.item + ' (' + g.qty + ')\n' + g.buyers.map(b => '- ' + b.label + (b.qty > 1 ? ' x' + b.qty : '')).join('\n')
  ).join('\n\n');
  try {
    await navigator.clipboard.writeText(text);
  } catch (e) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (_) {}
    ta.remove();
  }
  showToast('Rekap disalin, siap ditempel ke WhatsApp', '📋');
};

// Sisipkan tab Rekap UTB ke switchTab tanpa mengubah logika tab lain
(function () {
  const baseSwitchTab = window.switchTab;
  window.switchTab = function (name) {
    if (name === 'rekaputb' && !isAdmin) {
      showToast('Login sebagai Admin untuk akses tab ini', '🔒');
      return;
    }
    baseSwitchTab(name);
    if (name === 'rekaputb') {
      const navEl = document.getElementById('navRekapUtb');
      if (navEl) {
        navEl.classList.add('active');
        navEl.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
      rekapUtbSubscribe(rekapUtbDate || today());
      renderRekapUtb();
    } else {
      rekapUtbStop();
    }
  };
})();

// ============================================================
// UI SMOOTHNESS
// 1) Pindah tab: halaman kembali ke atas (tidak tertinggal di tengah tab lama)
// 2) Semua action async: cegah double-klik/double-tap + tanda "sedang diproses"
// 3) Ganti tema: warna memudar bersamaan
// ============================================================
(function () {
  const prevSwitchTab = window.switchTab;
  window.switchTab = function (name) {
    const cur = document.querySelector('.tab-panel.active');
    const changed = !cur || cur.id !== 'tab-' + name;
    prevSwitchTab.apply(this, arguments);
    const next = document.getElementById('tab-' + name);
    if (changed && next && next.classList.contains('active') && window.scrollY > 0) {
      window.scrollTo(0, 0);
    }
  };

  const ACTIONS = [
    'toggleStoreStatus', 'deleteOrdersByDate', 'addOrder', 'deleteOrder', 'togglePaid',
    'submitBulk', 'addAntrian', 'submitAntrianBulk', 'sendAntrianToOrder', 'deleteAntrian',
    'clearSentAntrian', 'utbChangeName', 'toggleUtbItem', 'submitUtbOrder', 'deleteMyOrder',
    'togglePesanankuDate', 'setAllPesanankuVisibility', 'deletePesanankuByDate', 'addDeposit',
    'deleteDeposit', 'changeQris', 'saveProduct', 'deleteProductFromDetail', 'copyRekapUtb'
  ];
  const ROW_SELECTOR = '.order-item, .antrian-item, .deposit-item, .utb-item';
  const inFlight = new Set();

  ACTIONS.forEach(function (fnName) {
    const fn = window[fnName];
    if (typeof fn !== 'function') return;
    window[fnName] = function () {
      const args = arguments;
      const key = fnName + '|' + (typeof args[0] === 'string' ? args[0] : '');
      if (inFlight.has(key)) return Promise.resolve(); // klik kedua saat masih proses -> diabaikan
      inFlight.add(key);

      const ev = window.event;
      const target = ev && ev.target && ev.target.closest ? ev.target : null;
      let ctrl = target ? target.closest('button, input, select, label') : null;
      if (ctrl && ctrl.tagName === 'LABEL') ctrl = ctrl.querySelector('input');
      const row = target ? target.closest(ROW_SELECTOR) : null;
      const wasDisabled = ctrl ? ctrl.disabled : false;

      // Tanda proses baru muncul jika aksi > 120ms (tidak berkedip untuk aksi cepat / confirm dibatalkan)
      const timer = setTimeout(function () {
        if (ctrl && !wasDisabled && ctrl.isConnected) { ctrl.disabled = true; ctrl.classList.add('is-busy'); }
        if (row && row.isConnected) row.classList.add('is-busy');
      }, 120);

      let p;
      try { p = Promise.resolve(fn.apply(this, args)); } catch (e) { p = Promise.reject(e); }
      return p.finally(function () {
        clearTimeout(timer);
        inFlight.delete(key);
        if (ctrl && ctrl.classList.contains('is-busy')) { ctrl.classList.remove('is-busy'); ctrl.disabled = wasDisabled; }
        if (row) row.classList.remove('is-busy');
      });
    };
  });

  let themeTimer = null;
  let lastDark = document.body.classList.contains('dark-mode');
  new MutationObserver(function () {
    const dark = document.body.classList.contains('dark-mode');
    if (dark === lastDark) return;
    lastDark = dark;
    document.documentElement.classList.add('theme-switching');
    clearTimeout(themeTimer);
    themeTimer = setTimeout(function () { document.documentElement.classList.remove('theme-switching'); }, 400);
  }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
})();

// ============================================================
// UTB: PILIHAN ITEM KEDALUWARSA OTOMATIS (5 MENIT)
// Item yang sudah dicentang tapi tidak disubmit dalam 5 menit otomatis ter-uncheck
// dan bisa dipilih pembeli lain. Server (worker) tetap jadi penentu akhir.
// ============================================================
(function () {
  const TTL = 5 * 60 * 1000;
  const localClaimAt = new Map();   // id -> jam HP saat aku mencentang (akurat walau jam HP meleset)
  const handledExpiry = new Set();  // id|claimedAt yang sudah diproses, agar toast/lepas tidak berulang
  let clockOffset = 0;              // perkiraan selisih jam server - jam HP
  try { clockOffset = Number(localStorage.getItem('jajanyuk_clock_offset')) || 0; } catch (_) {}

  const isMine = a => !!utbUserName && a.claimedBy === utbUserName;

  // Waktu kedaluwarsa (jam HP) atau null jika tidak ada batas waktu yang diketahui
  function expiresAt(a) {
    if (!a || a.sent || !a.claimedBy) return null;
    if (isMine(a) && localClaimAt.has(a.firestoreId)) return localClaimAt.get(a.firestoreId) + TTL;
    if (!a.claimedAt) return null; // data lama sebelum fitur ini: biarkan server yang menentukan
    return Number(a.claimedAt) - clockOffset + TTL;
  }

  // Pelajari selisih jam dari klaimku sendiri (claimedAt = jam server saat klaim diproses)
  function calibrate(list) {
    list.forEach(a => {
      if (!isMine(a) || !a.claimedAt || !localClaimAt.has(a.firestoreId)) return;
      const off = Number(a.claimedAt) - localClaimAt.get(a.firestoreId);
      if (Math.abs(off - clockOffset) > 1500) {
        clockOffset = off;
        try { localStorage.setItem('jajanyuk_clock_offset', String(off)); } catch (_) {}
      }
      // Sinkronkan timer lokal dengan klaim versi server (mis. setelah centang ulang)
      localClaimAt.set(a.firestoreId, Number(a.claimedAt) - clockOffset);
    });
  }

  // Lepas klaim yang sudah lewat 5 menit di data lokal. Return true jika ada yang berubah.
  function expireClaims(list) {
    const now = Date.now();
    const mineExpired = [];
    let changed = false;
    list.forEach(a => {
      const exp = expiresAt(a);
      if (exp === null || now < exp) return;
      const key = a.firestoreId + '|' + (a.claimedAt || localClaimAt.get(a.firestoreId) || '');
      if (isMine(a) && !handledExpiry.has(key)) mineExpired.push(a);
      handledExpiry.add(key);
      a.claimedBy = null; a.claimedByLokasi = null; a.claimedAt = null;
      localClaimAt.delete(a.firestoreId);
      changed = true;
    });
    if (mineExpired.length) {
      // Lepas juga di server supaya langsung bebas untuk pembeli lain (best effort)
      mineExpired.forEach(a => {
        callApi('/api/utb/claim', { id: a.firestoreId, name: utbUserName, lokasi: utbUserLokasi, claim: false }).catch(() => {});
      });
      const names = mineExpired.map(a => a.item).slice(0, 3).join(', ') + (mineExpired.length > 3 ? ', …' : '');
      showToast('Pilihan dilepas (5 menit belum dikirim): ' + names, '⏱️');
    }
    return changed;
  }

  function fmt(ms) {
    const s = Math.max(0, Math.ceil(ms / 1000));
    return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  }

  // Tambahkan hitung mundur di item UTB yang sedang dipegang (punyaku / orang lain)
  function decorateUtbTimers() {
    const list = document.getElementById('tab-utb');
    if (!list) return;
    list.querySelectorAll('.utb-item').forEach(row => {
      const input = row.querySelector('input[type="checkbox"]');
      const m = input && /toggleUtbItem\(\s*'([^']+)'/.exec(input.getAttribute('onchange') || '');
      if (!m) return;
      const a = antrian.find(x => x.firestoreId === m[1]);
      const exp = expiresAt(a);
      let el = row.querySelector('.utb-claim-timer');
      if (exp === null) { if (el) el.remove(); return; }
      if (!el) {
        el = document.createElement('div');
        el.className = 'utb-claim-timer';
        (row.querySelector('.utb-item-info') || row).appendChild(el);
      }
      el.dataset.exp = String(exp);
      el.dataset.mine = isMine(a) ? '1' : '';
    });
    updateTimerTexts();
  }

  function updateTimerTexts() {
    const now = Date.now();
    document.querySelectorAll('#tab-utb .utb-claim-timer').forEach(el => {
      const left = Number(el.dataset.exp) - now;
      el.textContent = el.dataset.mine
        ? '⏱️ Kirim pesanan dalam ' + fmt(left) + ' atau pilihan dilepas'
        : '⏱️ Tersedia lagi dalam ' + fmt(left);
      el.classList.toggle('urgent', !!el.dataset.mine && left <= 60000);
    });
  }

  // --- Sisipkan ke fungsi yang sudah ada (pemanggilan internal ikut memakai versi baru) ---
  const origDetect = detectUtbConflicts;
  detectUtbConflicts = function (prev, next) {
    calibrate(next);
    expireClaims(next);
    return origDetect.apply(this, arguments);
  };

  const origRenderUtb = renderUtb;
  renderUtb = function () {
    expireClaims(antrian);
    const r = origRenderUtb.apply(this, arguments);
    decorateUtbTimers();
    return r;
  };
  window.renderUtb = renderUtb;

  const origRenderAntrian = renderAntrian;
  renderAntrian = function () {
    expireClaims(antrian);
    return origRenderAntrian.apply(this, arguments);
  };
  window.renderAntrian = renderAntrian;

  const origOrderBar = updateUtbOrderBar;
  updateUtbOrderBar = function () {
    expireClaims(antrian);
    return origOrderBar.apply(this, arguments);
  };

  const origToggle = window.toggleUtbItem;
  window.toggleUtbItem = function (id, isChecked) {
    const startedAt = Date.now();
    return Promise.resolve(origToggle.apply(this, arguments)).then(r => {
      const a = antrian.find(x => x.firestoreId === id);
      if (isChecked && a && isMine(a)) {
        localClaimAt.set(id, startedAt);
        if (!a.claimedAt) a.claimedAt = startedAt + clockOffset;
      } else if (!isChecked) {
        localClaimAt.delete(id);
      }
      if (isTabActive('utb')) renderUtb();
      return r;
    });
  };

  // Detak 1 detik: perbarui hitung mundur & lepas klaim yang sudah habis waktunya
  setInterval(() => {
    if (!antrian.length) return;
    if (expireClaims(antrian)) {
      if (isTabActive('utb')) renderUtb();
      if (isTabActive('antrian')) renderAntrian();
      if (typeof refreshUtbConfirmIfOpen === 'function') refreshUtbConfirmIfOpen();
    } else if (isTabActive('utb')) {
      updateTimerTexts();
    }
  }, 1000);
})();

// ============================================================
// QRIS DINAMIS: QRIS dibuat otomatis sesuai nominal tagihan pemesan
// Isi QRIS statis yang sudah di-upload dibaca (jsQR), diubah jadi QRIS dinamis
// (tag 01 = 12, tag 54 = nominal, CRC dihitung ulang), lalu digambar ulang jadi QR.
// Setelah admin menandai Lunas, worker meneruskan konfirmasi PAID ke grup WhatsApp.
// ============================================================
(function () {
  const LIBS = {
    jsQR: 'https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js',
    qrcode: 'https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js'
  };
  // Subresource Integrity: browser menolak file CDN yang isinya berubah (CDN dibobol / file ditukar)
  const SRI = {
    [LIBS.jsQR]: 'sha384-b5Ya4Bq3qCyz39m2ISh+4DxjAIljdeFwK/BsXLuj9gugaNwAcj/ia15fxNZL9Nlx',
    [LIBS.qrcode]: 'sha384-8FWZA6BGMXhsfO+BLtrJK0We6gg5o1JyO8xQm6peWDEUs17ACA5ziE/NIAkl9z2k'
  };
  const NAME_KEY = 'jajanyuk_qris_name';
  const PAYLOAD_KEY = 'jajanyuk_qris_payload';
  let staticPayload = null;     // isi QRIS statis (string EMV)
  let staticSrc = '';           // gambar QRIS statis (data URL)
  let payloadError = '';
  let staticFetch = null;      // permintaan gambar QRIS yang sedang berjalan
  let dynSrc = '';              // gambar QRIS dinamis terakhir
  let dynText = '';             // isi QRIS dinamis dari gambar terakhir
  let dynInfo = null;           // { name, amount }
  let amountTouched = false;

  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const lsGet = k => { try { return localStorage.getItem(k); } catch (_) { return null; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch (_) {} };

  const loaded = {};
  function loadScript(url) {
    if (!loaded[url]) {
      loaded[url] = new Promise((resolve, reject) => {
        const s = document.createElement('script');
        if (SRI[url]) { s.integrity = SRI[url]; s.crossOrigin = 'anonymous'; }
        s.src = url; s.async = true;
        s.onload = resolve;
        s.onerror = () => { delete loaded[url]; reject(new Error('Gagal memuat ' + url)); };
        document.head.appendChild(s);
      });
    }
    return loaded[url];
  }

  // ---------- EMV / QRIS ----------
  function crc16(str) {
    let crc = 0xFFFF;
    for (let c = 0; c < str.length; c++) {
      crc ^= str.charCodeAt(c) << 8;
      for (let i = 0; i < 8; i++) crc = ((crc & 0x8000) ? ((crc << 1) ^ 0x1021) : (crc << 1)) & 0xFFFF;
    }
    return crc.toString(16).toUpperCase().padStart(4, '0');
  }
  function parseTLV(s) {
    const out = [];
    let i = 0;
    while (i < s.length) {
      const id = s.substr(i, 2), lenStr = s.substr(i + 2, 2);
      if (!/^\d\d$/.test(id) || !/^\d\d$/.test(lenStr)) throw new Error('Format QRIS tidak dikenali');
      const len = Number(lenStr);
      if (i + 4 + len > s.length) throw new Error('Format QRIS tidak lengkap');
      out.push([id, s.substr(i + 4, len)]);
      i += 4 + len;
    }
    return out;
  }
  function validateQris(p) {
    if (!/^000201/.test(p) || !/6304[0-9A-Fa-f]{4}$/.test(p)) throw new Error('Gambar bukan QRIS yang valid');
    if (crc16(p.slice(0, -4)) !== p.slice(-4).toUpperCase()) throw new Error('Checksum QRIS tidak cocok');
    parseTLV(p);
    return p;
  }
  function makeDynamicQris(payload, amount) {
    const tlv = parseTLV(payload).filter(([id]) => id !== '63' && id !== '54');
    const poi = tlv.find(t => t[0] === '01');
    if (poi) poi[1] = '12'; else tlv.splice(1, 0, ['01', '12']);
    let idx = tlv.findIndex(t => t[0] > '54');
    if (idx < 0) idx = tlv.length;
    tlv.splice(idx, 0, ['54', String(Math.round(amount))]);
    const body = tlv.map(([id, v]) => id + String(v.length).padStart(2, '0') + v).join('') + '6304';
    return body + crc16(body);
  }

  async function decodeImage(src) {
    await loadScript(LIBS.jsQR);
    const img = await new Promise((resolve, reject) => {
      const im = new Image();
      im.onload = () => resolve(im);
      im.onerror = () => reject(new Error('Gambar QRIS gagal dibaca'));
      im.src = src;
    });
    // Coba beberapa ukuran: foto/screenshot besar kadang lebih mudah dibaca setelah diperkecil
    const sizes = [img.naturalWidth, 1000, 700, 500].filter((w, i, a) => w && w <= img.naturalWidth && a.indexOf(w) === i);
    for (const w of sizes) {
      const h = Math.round(img.naturalHeight * w / img.naturalWidth);
      const c = document.createElement('canvas');
      c.width = w; c.height = h;
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, w, h);
      ctx.drawImage(img, 0, 0, w, h);
      const res = window.jsQR(ctx.getImageData(0, 0, w, h).data, w, h, { inversionAttempts: 'attemptBoth' });
      if (res && res.data) return res.data.trim();
    }
    throw new Error('QR pada gambar QRIS tidak terbaca');
  }

  function fingerprint(src) { return src.length + ':' + src.slice(-64); }

  // Isi QRIS (teks EMV, ±200 byte) disimpan admin di settings/qrisPayload, supaya QRIS dinamis
  // tidak perlu download gambar QRIS statis (bisa ratusan KB).
  const PAYLOAD_DOC = ['settings', 'qrisPayload'];
  let payloadDocChecked = false;

  function fetchStaticImage() {
    if (!staticFetch) {
      staticFetch = getDoc(doc(db, 'settings', 'qris'))
        .then(d => { const data = d.exists() ? d.data() : null; return (data && data.imageBase64) || ''; })
        .catch(() => '')
        .finally(() => { staticFetch = null; });
    }
    return staticFetch;
  }

  // Admin: simpan isi QRIS ke server kalau belum ada / berbeda (non-kritis)
  async function savePayloadDoc(payload) {
    if (!isAdmin || !payload) return;
    try {
      const d = await getDoc(doc(db, ...PAYLOAD_DOC));
      if (d.exists() && d.data() && d.data().payload === payload) return;
      await setDoc(doc(db, ...PAYLOAD_DOC), { payload, updatedAt: Date.now() });
    } catch (e) { console.warn('Simpan isi QRIS gagal:', e); }
  }

  async function ensureStaticPayload() {
    // 1) Gambar QRIS statis sedang ditampilkan -> baca dari gambar itu
    const img = $('qrisImg');
    const shown = img && /^data:image\//.test(img.getAttribute('src') || '') ? img.getAttribute('src') : '';
    if (shown) return usePayloadFromImage(shown);
    if (staticPayload) return;
    // 2) Isi QRIS yang disimpan admin (kecil, tanpa gambar)
    if (!payloadDocChecked) {
      payloadDocChecked = true;
      try {
        const d = await getDoc(doc(db, ...PAYLOAD_DOC));
        const data = d.exists() ? d.data() : null;
        if (data && data.payload) { staticPayload = validateQris(data.payload); payloadError = ''; return; }
      } catch (_) {}
    }
    // 3) Belum ada: download gambar sekali lalu baca isinya
    const src = staticSrc || await fetchStaticImage();
    await usePayloadFromImage(src);
  }

  async function usePayloadFromImage(src) {
    if (!src) { staticSrc = ''; staticPayload = null; payloadError = 'QRIS belum di-upload admin'; return; }
    if (src === staticSrc && (staticPayload || payloadError)) return;
    staticSrc = src; staticPayload = null; payloadError = '';
    const fp = fingerprint(src);
    try {
      const cached = JSON.parse(lsGet(PAYLOAD_KEY) || 'null');
      if (cached && cached.fp === fp && cached.payload) { staticPayload = validateQris(cached.payload); savePayloadDoc(staticPayload); return; }
    } catch (_) {}
    try {
      staticPayload = validateQris(await decodeImage(src));
      lsSet(PAYLOAD_KEY, JSON.stringify({ fp, payload: staticPayload }));
    } catch (e) {
      payloadError = e.message || 'QRIS tidak terbaca';
    }
    if (staticPayload) savePayloadDoc(staticPayload);
  }

  async function renderQrImage(text) {
    await loadScript(LIBS.qrcode);
    const qr = window.qrcode(0, 'M');
    qr.addData(text);
    qr.make();
    const n = qr.getModuleCount(), cell = Math.max(4, Math.floor(600 / (n + 8))), margin = cell * 4;
    const c = document.createElement('canvas');
    c.width = c.height = n * cell + margin * 2;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
    ctx.fillStyle = '#000';
    for (let r = 0; r < n; r++) for (let col = 0; col < n; col++) {
      if (qr.isDark(r, col)) ctx.fillRect(margin + col * cell, margin + r * cell, cell, cell);
    }
    return c.toDataURL('image/png');
  }

  // ---------- data tagihan ----------
  // Tab QRIS memakai data yang SAMA dengan Pesananku: pesanan di tanggal yang di-enable admin
  // (toggle tanggal Pesananku). Admin & user melihat daftar tagihan yang sama, tanpa query tambahan.
  function visibleOrders() {
    return orders.filter(o => !o.paid && pesanankuVisibleDates[pesanankuDateKey(o)] === true);
  }
  function dataReady() { return ordersLoaded && pesanankuSettingsLoaded; }
  // Pembeli = NAMA + LOKASI: dua "Budi" di lantai berbeda tidak digabung (sama seperti tab Tagihan)
  const normKey = s => String(s == null ? '' : s).trim().replace(/\s+/g, ' ').toLowerCase();
  const buyerLabelOf = (name, lokasi) => lokasi ? name + ' · 📍 ' + lokasi : name;
  function unpaidByBuyer() {
    const map = new Map();
    visibleOrders().forEach(o => {
      if (o.paid || !o.buyer) return;
      const name = o.buyer.trim(), lokasi = String(o.lokasi || '').trim();
      const k = normKey(name) + '␟' + normKey(lokasi);
      if (!map.has(k)) map.set(k, { key: k, name, lokasi, label: buyerLabelOf(name, lokasi), total: 0, items: [] });
      const g = map.get(k);
      // Penulisan berbeda ("budi" / "Budi"): tampilkan yang memakai huruf besar
      const nicer = (cur, v) => cur === cur.toLowerCase() && v !== v.toLowerCase();
      if (nicer(g.name, name) || nicer(g.lokasi, lokasi)) {
        if (nicer(g.name, name)) g.name = name;
        if (nicer(g.lokasi, lokasi)) g.lokasi = lokasi;
        g.label = buyerLabelOf(g.name, g.lokasi);
      }
      const amt = (o.price || 0) * (o.qty || 1);
      g.total += amt;
      g.items.push({ id: o.firestoreId, item: o.item, qty: o.qty || 1, amount: amt, date: o.date });
    });
    return map;
  }
  // Teks di kolom nama -> tagihan. Cocok persis dengan "Nama · 📍 Lokasi", atau nama saja jika
  // hanya ada SATU pembeli dengan nama itu. Nama sama di beberapa lokasi -> pembeli harus memilih.
  function resolveBill(bills, text) {
    const q = normKey(text);
    if (!q) return { bill: null, same: [] };
    const all = [...bills.values()];
    const exact = all.find(b => normKey(b.label) === q);
    if (exact) return { bill: exact, same: [] };
    const same = all.filter(b => normKey(b.name) === q);
    return same.length === 1 ? { bill: same[0], same: [] } : { bill: null, same };
  }

  // ---------- UI ----------
  function ensureUi() {
    if ($('qrisPayCard')) return;
    const tab = $('tab-qris');
    if (!tab) return;
    const wrap = document.createElement('div');
    wrap.innerHTML = `
      <div class="card qris-pay-card" id="qrisPayCard">
        <div class="section-title">⚡ QRIS Dinamis sesuai pesanan</div>
        <div class="qris-pay-sub">Isi nama pemesan, nominal &amp; QRIS dibuat otomatis sesuai tagihan belum lunas.</div>
        <div class="form-group qris-name-group">
          <label class="form-label" for="qrisPayName">Nama pemesan</label>
          <div class="qris-name-box">
            <input class="form-input" id="qrisPayName" autocomplete="off" spellcheck="false" placeholder="🔍 Cari nama kamu…"
                   role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="qrisNameList">
            <button type="button" class="qris-name-clear" id="qrisNameClear" aria-label="Hapus nama" hidden>✕</button>
          </div>
          <div class="qris-name-list" id="qrisNameList" role="listbox" hidden></div>
        </div>
        <div id="qrisPaidBox" class="qris-paid-box" style="display:none" aria-live="polite"></div>
        <div id="qrisPayBill" class="qris-pay-bill"></div>
        <div class="form-group" style="margin-top:10px">
          <label class="form-label" for="qrisPayAmount">Nominal (Rp)</label>
          <input class="form-input" id="qrisPayAmount" inputmode="numeric" placeholder="cth: 15000">
        </div>
      </div>
      <div id="qrisDynWrap" class="qris-dyn-wrap" style="display:none">
        <div class="qris-dyn-head">
          <div class="qris-dyn-name" id="qrisDynName"></div>
          <div class="qris-dyn-amount" id="qrisDynAmount"></div>
        </div>
        <div class="qris-frame qris-dyn-frame" onclick="openQrisDynamicFullscreen()">
          <img id="qrisDynImg" alt="QRIS dengan nominal">
          <div class="qris-tap-hint">👆 Ketuk untuk perbesar</div>
        </div>
        <div class="qris-code-note" id="qrisCodeNote" style="display:none"></div>
        <div class="qris-dyn-note" id="qrisDynNote"></div>
        <div class="qris-pay-status" id="qrisPayStatus" style="display:none" aria-live="polite"></div>
        <button type="button" class="btn btn-primary qris-confirm-btn" id="qrisConfirmBtn" style="display:none">✅ Saya sudah bayar · Konfirmasi Pembayaran</button>
      </div>
      <div id="qrisDynMsg" class="qris-dyn-msg" style="display:none"></div>
      <div class="qris-static-toggle">
        <button type="button" class="btn btn-ghost" id="qrisStaticBtn">📷 Tampilkan QRIS Statis</button>
        <div class="qris-static-hint" id="qrisStaticHint">QRIS biasa, nominal diisi manual saat bayar</div>
      </div>
      <div id="qrisStaticMsg" class="qris-dyn-msg" style="display:none"></div>
      <div class="card qris-auto-card" id="qrisAutoCard" style="display:none">
        <div class="qris-auto-head">
          <div class="section-title">🤖 Pembayaran otomatis</div>
          <button type="button" class="btn btn-ghost qris-auto-reload" id="qrisAutoReload">🔄 Muat</button>
        </div>
        <div class="qris-pay-sub">Uang masuk yang dibaca HP admin (Termux) dan dicocokkan dengan kode unik.</div>
        <div id="qrisAutoList" class="qris-auto-list"><span class="qris-pay-muted">Tekan Muat untuk melihat.</span></div>
      </div>`;
    tab.insertBefore(wrap, $('qrisDisplay'));
    $('qrisDisplay').style.display = 'none';
    $('qrisStaticBtn').addEventListener('click', toggleStatic);
    $('qrisAutoReload').addEventListener('click', loadAutoList);

    const nameEl = $('qrisPayName'), amtEl = $('qrisPayAmount'), listEl = $('qrisNameList'), clearEl = $('qrisNameClear');
    const utbLabel = typeof utbUserName === 'string' && utbUserName
      ? buyerLabelOf(utbUserName.trim(), typeof utbUserLokasi === 'string' ? utbUserLokasi.trim() : '') : '';
    nameEl.value = lsGet(NAME_KEY) || utbLabel || '';
    clearEl.hidden = !nameEl.value;
    let t = null;
    const applyName = () => { lsSet(NAME_KEY, nameEl.value.trim()); refresh(); };
    nameEl.addEventListener('input', () => {
      amountTouched = false;
      clearEl.hidden = !nameEl.value;
      renderNameList();
      clearTimeout(t); t = setTimeout(applyName, 250);
    });
    nameEl.addEventListener('focus', () => renderNameList());
    nameEl.addEventListener('blur', () => setTimeout(hideNameList, 150));
    nameEl.addEventListener('keydown', e => {
      if (e.key === 'Escape') hideNameList();
      if (e.key === 'Enter') {
        const first = listEl.querySelector('.qris-name-opt');
        if (first && !listEl.hidden) { e.preventDefault(); pickName(first.dataset.name); }
      }
    });
    // mousedown (bukan click) supaya terpilih sebelum input kehilangan fokus
    listEl.addEventListener('mousedown', e => {
      const opt = e.target.closest('.qris-name-opt');
      if (opt) { e.preventDefault(); pickName(opt.dataset.name); }
    });
    clearEl.addEventListener('click', () => {
      nameEl.value = ''; clearEl.hidden = true; amountTouched = false;
      applyName(); nameEl.focus();
    });
    function pickName(n) {
      nameEl.value = n; clearEl.hidden = false; amountTouched = false;
      hideNameList(); clearTimeout(t); applyName(); nameEl.blur();
    }
    $('qrisPayBill').addEventListener('click', e => {
      const b = e.target.closest('[data-pick]');
      if (b) pickName(b.dataset.pick);
    });
    $('qrisConfirmBtn').addEventListener('click', onPayButton);
    $('qrisPaidBox').addEventListener('click', e => {
      if (!e.target.closest('[data-paid-close]')) return;
      paidInfo = null; lsSet(PAID_KEY, '');
      refresh();
    });
    amtEl.addEventListener('input', () => {
      if (!isAdmin) return;                       // nominal pembeli dikunci = total tagihan
      const digits = amtEl.value.replace(/\D/g, '');
      amtEl.value = digits ? Number(digits).toLocaleString('id-ID') : '';
      amountTouched = true;
      clearTimeout(t); t = setTimeout(refresh, 400);
    });
  }

  // ---------- pencarian nama ----------
  function renderNameList() {
    const nameEl = $('qrisPayName'), listEl = $('qrisNameList');
    if (!nameEl || !listEl || document.activeElement !== nameEl) return;
    const q = nameEl.value.trim().toLowerCase();
    const all = [...unpaidByBuyer().values()].sort((a, b) => a.name.localeCompare(b.name, 'id') || a.lokasi.localeCompare(b.lokasi, 'id'));
    const hits = all.filter(b => !q || normKey(b.label).includes(normKey(q))).slice(0, 30);
    if (!all.length) { hideNameList(); return; }
    if (hits.length === 1 && normKey(hits[0].label) === normKey(q)) { hideNameList(); return; }
    listEl.innerHTML = hits.length
      ? hits.map(b => `<div class="qris-name-opt" role="option" data-name="${esc(b.label)}">
          <span class="qris-name-opt-name">${esc(b.name)}${b.lokasi ? ` <span class="qris-name-opt-loc">📍 ${esc(b.lokasi)}</span>` : ''}</span>
          <span class="qris-name-opt-meta">${b.items.length} item · ${rupiah(b.total)}</span></div>`).join('')
      : '<div class="qris-name-empty">Tidak ada tagihan dengan nama ini</div>';
    listEl.hidden = false;
    nameEl.setAttribute('aria-expanded', 'true');
  }
  function hideNameList() {
    const listEl = $('qrisNameList');
    if (listEl) listEl.hidden = true;
    const nameEl = $('qrisPayName');
    if (nameEl) nameEl.setAttribute('aria-expanded', 'false');
  }

  // ---------- konfirmasi pembayaran -> WhatsApp admin ----------
  const CONFIRMED_KEY = 'jajanyuk_qris_confirmed';
  const CONFIRMED_TTL = 30 * 60 * 1000;
  let confirmCtx = null;      // { buyer, ids, amount, key }
  let confirmBusy = false;
  function confirmedMap() {
    try {
      const m = JSON.parse(lsGet(CONFIRMED_KEY) || '{}');
      const now = Date.now();
      Object.keys(m).forEach(k => { if (now - m[k] > CONFIRMED_TTL) delete m[k]; });
      return m;
    } catch (_) { return {}; }
  }
  function markConfirmed(key) {
    const m = confirmedMap(); m[key] = Date.now(); lsSet(CONFIRMED_KEY, JSON.stringify(m));
  }
  // ---------- status pembayaran otomatis (kode unik) ----------
  // QR dengan kode unik dicocokkan otomatis, jadi pembeli TIDAK perlu konfirmasi. Tombol "Saya sudah bayar"
  // hanya memulai pengecekan (tanpa request). Konfirmasi ke admin (WA) baru ditawarkan jika setelah
  // WAIT_MS pembayaran belum terdeteksi (HP admin mati, nominal salah, notifikasi bank telat, dll).
  const WAIT_KEY = 'jajanyuk_qris_waiting';
  const WAIT_MS = 2 * 60 * 1000;
  const WAIT_TTL = 60 * 60 * 1000;
  let autoMode = false;       // QR yang tampil memakai kode unik
  let statusSig = '';
  function waitingMap() {
    try {
      const m = JSON.parse(lsGet(WAIT_KEY) || '{}');
      const now = Date.now();
      Object.keys(m).forEach(k => { if (now - m[k] > WAIT_TTL) delete m[k]; });
      return m;
    } catch (_) { return {}; }
  }
  function setWaiting(key, on) {
    const m = waitingMap();
    if (on) m[key] = Date.now(); else delete m[key];
    lsSet(WAIT_KEY, JSON.stringify(m));
  }
  const clock = ms => { const s = Math.max(0, Math.ceil(ms / 1000)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const STEPS = ['Bayar tepat nominal', 'Dicek otomatis', 'Lunas'];
  const stepsHtml = n => '<ol class="qps-steps">' + STEPS.map((s, i) =>
    `<li class="${i + 1 < n ? 'done' : i + 1 === n ? 'cur' : ''}"><span class="qps-dot">${i + 1 < n ? '✓' : i + 1}</span><span class="qps-lbl">${s}</span></li>`).join('') + '</ol>';

  // Hanya menyentuh DOM jika isinya berubah (fungsi ini dipanggil tiap detik selama tab QRIS terbuka)
  const setHtml = (el, h) => { if (el.__h !== h) { el.innerHTML = h; el.__h = h; } };
  const setText = (el, t) => { if (el.textContent !== t) el.textContent = t; };
  const setShow = (el, on) => { const v = on ? '' : 'none'; if (el.style.display !== v) el.style.display = v; };
  function updateConfirmBtn() {
    const btn = $('qrisConfirmBtn'), st = $('qrisPayStatus'), note = $('qrisDynNote');
    if (!btn || !st || !note) return;
    if (!confirmCtx) {
      setShow(btn, false); setShow(st, false); setHtml(st, ''); statusSig = '';
      setHtml(note, 'Nominal otomatis terisi saat discan.');
      return;
    }
    const c = confirmCtx;
    const done = !!confirmedMap()[c.key];
    const btnText = confirmBusy ? '⏳ Mengirim konfirmasi…'
      : done ? '✓ Konfirmasi terkirim · admin sedang mengecek' : null;
    setShow(btn, true);
    if (btn.classList.contains('is-done') !== done) btn.classList.toggle('is-done', done);

    if (!autoMode) {
      // Tanpa kode unik (kode gagal dibuat): admin mengecek manual seperti biasa
      setHtml(note, 'Nominal otomatis terisi saat discan. Setelah bayar, tekan <b>Konfirmasi Pembayaran</b> supaya admin langsung mengecek.');
      setShow(st, false); setHtml(st, ''); statusSig = '';
      btn.disabled = confirmBusy || done;
      setText(btn, btnText || '✅ Saya sudah bayar · Konfirmasi Pembayaran');
      return;
    }

    const pay = rupiah(c.pay);
    setHtml(note, `📲 Scan lalu bayar <b>tepat ${pay}</b>. Status di layar ini berubah <b>LUNAS otomatis</b>, biasanya kurang dari 1 menit setelah bayar. <b>Tidak perlu kirim bukti transfer.</b>`);
    const started = waitingMap()[c.wkey];
    const left = started ? WAIT_MS - (Date.now() - started) : 0;
    const phase = !started ? 'pay' : left > 0 ? 'wait' : 'late';
    const sig = [phase, c.wkey, done, confirmBusy].join('|');

    if (sig !== statusSig) {
      statusSig = sig;
      let html = '';
      if (phase === 'pay') {
        html = stepsHtml(1);
      } else if (phase === 'wait') {
        html = stepsHtml(2) + `<div class="qps-box qps-wait">
            <span class="qps-spin" aria-hidden="true"></span>
            <div class="qps-text"><b>Mengecek pembayaran ${pay}…</b><span>Tunggu sebentar dan biarkan halaman ini terbuka. Kamu tidak perlu melakukan apa-apa lagi.</span></div>
            <span class="qps-clock" data-clock></span>
          </div>
          <div class="qps-bar"><i data-bar></i></div>`;
      } else {
        html = stepsHtml(2) + (done
          ? `<div class="qps-box qps-info"><div class="qps-text"><b>📩 Konfirmasi sudah dikirim ke admin</b><span>Admin akan mengecek pembayaranmu secara manual. Jika pembayaran terdeteksi lebih dulu, status tetap berubah <b>LUNAS</b> otomatis di sini.</span></div></div>`
          : `<div class="qps-box qps-warn"><div class="qps-text"><b>⚠️ Pembayaran belum terdeteksi</b>
              <span>Cek di aplikasi pembayaranmu:</span>
              <ul><li>status transaksi <b>berhasil</b></li><li>nominal <b>tepat ${pay}</b> (termasuk kode unik)</li></ul>
              <span>Kalau sudah benar, kirim konfirmasi supaya admin mengecek manual. Kalau belum bayar, scan QR di atas.</span></div></div>`);
      }
      setHtml(st, html);
      setShow(st, true);
    }
    if (phase === 'wait') {
      const ck = st.querySelector('[data-clock]'), bar = st.querySelector('[data-bar]');
      if (ck) setText(ck, clock(left));
      if (bar) bar.style.width = Math.min(100, 100 * (1 - left / WAIT_MS)).toFixed(1) + '%';
    }

    if (phase === 'pay') {
      setShow(btn, true); btn.disabled = false;
      setText(btn, '✅ Saya sudah bayar');
    } else if (phase === 'wait') {
      setShow(btn, false);
    } else {
      setShow(btn, true); btn.disabled = confirmBusy || done;
      setText(btn, btnText || '📩 Konfirmasi ke admin');
    }
  }
  function onPayButton() {
    const c = confirmCtx;
    if (!c) return;
    if (autoMode && !waitingMap()[c.wkey]) {      // QR kode unik: mulai cek otomatis, tanpa WA ke admin
      setWaiting(c.wkey, true);
      updateConfirmBtn();
      return;
    }
    confirmPayment();
  }

  // ---------- pembayaran diterima ----------
  // Tagihan yang sedang tampil diingat; begitu semua pesanannya lunas (otomatis / admin), tampil kartu sukses.
  const LASTBILL_KEY = 'jajanyuk_qris_lastbill';
  const PAID_KEY = 'jajanyuk_qris_paid';
  const LASTBILL_TTL = 12 * 3600_000;
  const PAID_SHOW_MS = 30 * 60 * 1000;
  const readJsonLs = k => { try { return JSON.parse(lsGet(k) || 'null'); } catch (_) { return null; } };
  let lastBill = readJsonLs(LASTBILL_KEY);   // { key, name, ids, pay, base, code, t }
  let paidInfo = readJsonLs(PAID_KEY);       // { key, name, pay, items, at, via, shownAt }
  function rememberBill(bill, ids, pay, code, sel) {
    const key = sel;
    if (lastBill && lastBill.key === key && lastBill.pay === pay && lastBill.ids.join(',') === ids.join(',')) return;
    lastBill = { key, gkey: bill.key, name: bill.label, ids, pay, base: Math.round(bill.total), code: code || 0, t: Date.now() };
    lsSet(LASTBILL_KEY, JSON.stringify(lastBill));
  }
  function detectPaid(nameKey) {
    if (!lastBill || lastBill.key !== nameKey || !ordersLoaded) return;
    if (Date.now() - lastBill.t > LASTBILL_TTL) { lastBill = null; lsSet(LASTBILL_KEY, ''); return; }
    const byId = new Map(orders.map(o => [o.firestoreId, o]));
    const list = lastBill.ids.map(id => byId.get(id));
    if (!list.length || list.some(o => !o) || !list.every(o => o.paid)) return;
    const at = Math.max(0, ...list.map(o => Number(o.paidAt) || 0)) || Date.now();
    const via = list.some(o => o.paidVia === 'qris_auto') ? 'auto' : list.some(o => o.paidViaDeposit) ? 'deposit' : 'admin';
    paidInfo = {
      key: lastBill.key, name: lastBill.name, pay: via === 'auto' ? lastBill.pay : lastBill.base, at, via, shownAt: Date.now(),
      items: list.map(o => ({ item: o.item, qty: o.qty || 1, amount: (o.price || 0) * (o.qty || 1), date: o.date }))
    };
    lsSet(PAID_KEY, JSON.stringify(paidInfo));
    const m = waitingMap(); Object.keys(m).forEach(k => { if (k.startsWith((lastBill.gkey || lastBill.key) + '|')) delete m[k]; }); lsSet(WAIT_KEY, JSON.stringify(m));
    lastBill = null; lsSet(LASTBILL_KEY, '');
    if (Date.now() - at < LASTBILL_TTL) {
      showToast('Pembayaran ' + paidInfo.name + ' diterima, terima kasih!', '✅');
      try { if (navigator.vibrate) navigator.vibrate([80, 60, 80]); } catch (_) {}
    }
  }
  function renderPaidBox(nameKey) {
    const box = $('qrisPaidBox');
    if (!box) return false;
    const p = paidInfo;
    const show = !!p && p.key === nameKey && Date.now() - p.shownAt < PAID_SHOW_MS;
    if (!show) { box.style.display = 'none'; box.innerHTML = ''; box.dataset.sig = ''; return false; }
    const sig = p.key + '|' + p.shownAt;
    if (box.dataset.sig !== sig) {
      const d = new Date(p.at);
      const time = d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Jakarta' }) + ' WIB';
      const sameDay = d.toLocaleDateString('id-ID', { timeZone: 'Asia/Jakarta' }) === new Date().toLocaleDateString('id-ID', { timeZone: 'Asia/Jakarta' });
      const when = sameDay ? 'hari ini ' + time : d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', timeZone: 'Asia/Jakarta' }) + ' ' + time;
      const viaTxt = p.via === 'auto' ? '🤖 Terdeteksi otomatis dari pembayaran QRIS'
        : p.via === 'deposit' ? '💰 Dibayar dari deposit' : '👩‍🍳 Ditandai lunas oleh admin';
      box.innerHTML = `
        <div class="qpb-icon" aria-hidden="true">✓</div>
        <div class="qpb-title">Pembayaran diterima!</div>
        <div class="qpb-amount">${rupiah(p.pay)}</div>
        <div class="qpb-meta">👤 ${esc(p.name)} · ${p.items.length} item <b>LUNAS</b> · ${esc(when)}</div>
        <div class="qpb-via">${viaTxt}</div>
        <details class="qpb-items"><summary>Lihat item yang lunas</summary><ul class="qris-pay-items">${itemsByDate(p.items)}</ul></details>
        <div class="qpb-thanks">Terima kasih! 🙏 Tidak perlu konfirmasi lagi. Status lunas juga terlihat di tab Pesananku.</div>
        <button type="button" class="btn btn-ghost qpb-close" data-paid-close>Tutup</button>`;
      box.dataset.sig = sig;
    }
    box.style.display = '';
    return true;
  }

  async function confirmPayment() {
    if (!confirmCtx || confirmBusy) return;
    const c = confirmCtx;
    if (!confirm('Kirim konfirmasi pembayaran atas nama ' + (c.label || c.buyer) + ' sebesar ' + rupiah(c.pay || c.amount) + ' ke admin?\n\nPastikan kamu sudah membayar lewat QRIS.')) return;
    confirmBusy = true; updateConfirmBtn();
    try {
      const r = await callApi('/api/qris/confirm', { buyer: c.buyer, lokasi: c.lokasi, orderIds: c.ids });
      if (r && r.ok) {
        markConfirmed(c.key);
        showToast('Konfirmasi terkirim, admin akan segera mengecek', '✅');
      } else if (r && r.reason === 'recent') {
        markConfirmed(c.key);
        showToast('Konfirmasi sudah dikirim. Coba lagi dalam ' + Math.max(1, Math.ceil((r.retryAfterS || 60) / 60)) + ' menit', '⏳');
      } else if (r && r.reason === 'nothing') {
        showToast('Tagihan ini sudah lunas atau tidak ditemukan', 'ℹ️');
      } else {
        showToast('Gagal mengirim konfirmasi, coba lagi', '❌');
      }
    } catch (e) {
      showToast('Gagal mengirim konfirmasi, coba lagi', '❌');
    } finally {
      confirmBusy = false; updateConfirmBtn();
    }
  }

  function showMsg(text) {
    const m = $('qrisDynMsg');
    if (!m) return;
    m.style.display = text ? '' : 'none';
    m.textContent = text || '';
  }

  // Kode unik pembayaran: tagihan 5000 -> bayar 5003. Server menghitung nominal dari pesanan & memilih
  // kode yang belum dipakai, sehingga notifikasi uang masuk di HP admin bisa dicocokkan otomatis.
  // Satu permintaan per (nama, daftar pesanan, total); hasilnya dipakai ulang selama tagihan tidak berubah.
  const INTENT_REFRESH_MS = 6 * 3600_000;   // minta ulang (server mengembalikan kode yang sama bila masih berlaku)
  const INTENT_RETRY_MS = 15000;
  const intents = new Map();                // key -> { state: 'loading'|'ok'|'error'|'nothing', refAmount, amount, code, t }
  // Kode unik reset tiap ganti tanggal (WIB) -> tanggal baru = minta kode baru
  const wibDay = () => Math.floor((Date.now() + 7 * 3600_000) / 86400000);
  function intentKey(bill) {
    return wibDay() + '|' + bill.key + '|' + bill.items.map(i => i.id).filter(Boolean).sort().join(',') + '|' + Math.round(bill.total);
  }
  function intentFor(bill) {
    const key = intentKey(bill);
    let it = intents.get(key);
    const now = Date.now();
    const stale = it && !it.busy && (
      (it.state === 'error' && now - it.t > INTENT_RETRY_MS) ||
      (it.state === 'ok' && now - it.t > INTENT_REFRESH_MS));
    if (!it || stale) {
      if (!it) { it = { state: 'loading', t: now }; intents.set(key, it); }
      it.busy = true;
      const ids = bill.items.map(i => i.id).filter(Boolean).sort();
      callApi('/api/qris/intent', { buyer: bill.name, lokasi: bill.lokasi, amount: Math.round(bill.total), orderIds: ids })
        .then(r => {
          if (r && r.ok && Number(r.refAmount) > 0) {
            const base = Number(r.amount) || Math.round(bill.total);
            Object.assign(it, { state: 'ok', refAmount: Math.round(r.refAmount), amount: base, code: Math.round(r.refAmount) - base });
          } else if (r && r.reason === 'nothing') {
            it.state = 'nothing';
          } else if (it.state !== 'ok') {
            it.state = 'error';
          }
        })
        .catch(() => { if (it.state !== 'ok') it.state = 'error'; })
        .finally(() => {
          it.busy = false; it.t = Date.now();
          if (intents.size > 30) { const first = intents.keys().next().value; if (first !== key) intents.delete(first); }
          if (isTabActive('qris')) refresh();
          // Gagal -> coba lagi otomatis (refresh berikutnya meminta ulang setelah INTENT_RETRY_MS)
          if (it.state === 'error') setTimeout(() => { if (isTabActive('qris')) refresh(); }, INTENT_RETRY_MS + 200);
        });
    }
    return it;
  }

  function setCodeNote(html, warn) {
    const el = $('qrisCodeNote');
    if (!el) return;
    el.style.display = html ? '' : 'none';
    el.classList.toggle('is-warn', !!warn);
    el.innerHTML = html || '';
  }

  // Item dikelompokkan per tanggal pesanan
  function itemsByDate(items) {
    let last = null;
    return items.slice()
      .sort((a, b) => String(a.date || '').localeCompare(String(b.date || '')))
      .map(i => {
        let h = '';
        if (i.date !== last) {
          last = i.date;
          h += `<li class="qris-pay-date">🗓️ ${esc(i.date ? formatTanggalIndo(i.date) : 'Tanpa tanggal')}</li>`;
        }
        return h + `<li><span>${esc(i.item)}${i.qty > 1 ? ' x' + i.qty : ''}</span><span>${rupiah(i.amount)}</span></li>`;
      }).join('');
  }

  let renderSeq = 0;
  async function refresh() {
    ensureUi();
    if (!$('qrisPayCard')) return;
    const seq = ++renderSeq;
    const bills = unpaidByBuyer();

    renderNameList();

    const name = $('qrisPayName').value.trim();
    const sel = normKey(name);
    const { bill, same } = resolveBill(bills, name);
    const billEl = $('qrisPayBill');
    if (name) detectPaid(sel);
    const paidShown = renderPaidBox(sel);
    if (!name) {
      billEl.innerHTML = '<span class="qris-pay-muted">Isi nama untuk melihat tagihan kamu.</span>';
    } else if (!bill && same.length > 1) {
      billEl.innerHTML = `<div class="qris-pay-same">👥 Ada ${same.length} pembeli bernama <b>${esc(same[0].name)}</b>. Pilih yang sesuai lokasimu:</div>` +
        same.map(b => `<button type="button" class="qris-pay-pick" data-pick="${esc(b.label)}">
          <span>📍 ${esc(b.lokasi || 'tanpa lokasi')}</span><span>${b.items.length} item · ${rupiah(b.total)}</span></button>`).join('');
    } else if (!bill && paidShown && dataReady()) {
      billEl.innerHTML = '<span class="qris-pay-muted">🎉 Tidak ada tagihan lain yang belum lunas atas nama ini.</span>';
    } else if (!bill) {
      billEl.innerHTML = dataReady()
        ? '<span class="qris-pay-muted">Tidak ada tagihan belum lunas atas nama ini pada tanggal yang ditampilkan.' + (isAdmin ? ' Nominal bisa diisi manual.' : '') + '</span>'
        : pesanankuSettingsError
          ? '<span class="qris-pay-muted">⚠️ Gagal memuat data pesanan, mencoba lagi…</span>'
          : '<span class="qris-pay-muted">Memuat data pesanan…</span>';
    } else {
      billEl.innerHTML = `<div class="qris-pay-total"><span>${bill.items.length} item belum lunas</span><b>${rupiah(bill.total)}</b></div>
        <ul class="qris-pay-items">${itemsByDate(bill.items)}</ul>`;
    }

    const amtEl = $('qrisPayAmount');
    // Pembeli tidak bisa mengubah nominal (selalu total tagihan + kode unik); hanya admin yang bisa
    if (!isAdmin) amountTouched = false;
    if (amtEl.readOnly !== !isAdmin) {
      amtEl.readOnly = !isAdmin;
      amtEl.tabIndex = isAdmin ? 0 : -1;
      amtEl.placeholder = isAdmin ? 'cth: 15000' : 'Otomatis sesuai tagihan';
      amtEl.classList.toggle('qris-amount-locked', !isAdmin);
    }
    if (!amountTouched) amtEl.value = bill ? Math.round(bill.total).toLocaleString('id-ID') : '';
    const amount = Number(amtEl.value.replace(/\D/g, '')) || 0;

    // Tombol konfirmasi hanya untuk tagihan yang dibayar penuh sesuai daftar item
    const fullBill = !!bill && amount === Math.round(bill.total);
    const it = fullBill ? intentFor(bill) : null;
    autoMode = !!(it && it.state === 'ok' && it.code > 0);
    if (fullBill) {
      const ids = bill.items.map(i => i.id).filter(Boolean).sort();
      const payAmt = autoMode ? it.refAmount : amount;
      const key = bill.key + '|' + ids.join(',');
      confirmCtx = { buyer: bill.name, lokasi: bill.lokasi, label: bill.label, ids, amount, pay: payAmt, key, wkey: key + '|' + payAmt };
      if (ids.length) rememberBill(bill, ids, payAmt, autoMode ? it.code : 0, sel);
    } else {
      confirmCtx = null;
    }
    updateConfirmBtn();

    const dynWrap = $('qrisDynWrap'), staticHint = $('qrisStaticHint');
    staticHint.textContent = 'QRIS biasa, nominal diisi manual saat bayar';
    if (!amount) {
      dynWrap.style.display = 'none';
      showMsg(''); dynInfo = null; setCodeNote('');
      return;
    }

    // Tagihan penuh -> bayar total + kode unik (dicocokkan otomatis). Nominal manual -> tanpa kode.
    let pay = amount, code = null, noteHtml = '', noteWarn = false;
    if (fullBill) {
      if (it.state === 'loading') {
        dynWrap.style.display = 'none'; dynInfo = null;
        showMsg('⏳ Menyiapkan kode pembayaran…');
        return;
      }
      if (it.state === 'ok') {
        pay = it.refAmount; code = it.code;
        noteHtml = code > 0
          ? `🔢 Sudah termasuk <b>kode unik ${rupiah(code)}</b> (tagihan ${rupiah(it.amount)}). Kode ini yang membuat pembayaranmu dikenali <b>otomatis</b>, jadi bayar <b>tepat ${rupiah(pay)}</b>.`
          : '';
      } else if (it.state === 'error') {
        noteHtml = '⚠️ Kode pembayaran otomatis belum tersedia. Setelah bayar, tekan <b>Konfirmasi Pembayaran</b> supaya admin mengecek manual.';
        noteWarn = true;
      }
    } else if (bill) {
      noteHtml = 'ℹ️ Nominal diubah manual, jadi pembayaran tidak tercatat otomatis. Admin akan mengecek secara manual.';
      noteWarn = true;
    }

    await ensureStaticPayload();
    if (seq !== renderSeq) return;
    if (!staticPayload) {
      dynWrap.style.display = 'none';
      showMsg('⚠️ QRIS otomatis belum bisa dibuat (' + payloadError + '). Buka QRIS Statis di bawah lalu isi nominal ' + rupiah(pay) + ' secara manual.');
      return;
    }
    if (pay > 99999999) { showMsg('⚠️ Nominal terlalu besar'); return; }

    try {
      const qrText = makeDynamicQris(staticPayload, pay);
      const src = qrText === dynText && dynSrc ? dynSrc : await renderQrImage(qrText);
      if (seq !== renderSeq) return;
      dynSrc = src; dynText = qrText;   // selalu diperbarui bersamaan
      const label = bill ? bill.label : name;
      dynInfo = { name: label || 'Pembayaran', amount: pay };
      if ($('qrisDynImg').getAttribute('src') !== src) $('qrisDynImg').src = src;
      $('qrisDynName').textContent = label ? '👤 ' + label : 'Pembayaran';
      $('qrisDynAmount').textContent = rupiah(pay);
      setCodeNote(noteHtml, noteWarn);
      if (code) staticHint.textContent = 'QRIS biasa: isi nominal tepat ' + rupiah(pay) + ' supaya tercatat otomatis';
      dynWrap.style.display = '';
      showMsg('');
    } catch (e) {
      dynWrap.style.display = 'none';
      showMsg('⚠️ Gagal membuat QRIS otomatis: ' + (e.message || e) + '. Gunakan QRIS Statis di bawah.');
    }
  }

  // Perbesar: QRIS dinamis tampil dengan nominal & nama, QRIS statis tetap gambar statis
  let openingDyn = false;
  window.openQrisDynamicFullscreen = function () {
    if (!dynSrc || !dynInfo) return;
    openingDyn = true;
    try { window.openQrisFullscreen(); } finally { openingDyn = false; }
  };
  const origOpen = window.openQrisFullscreen;
  window.openQrisFullscreen = function () {
    const full = $('qrisImgFull');
    if (openingDyn) {
      full.src = dynSrc;
      qrisOverlayNominal = rupiah(dynInfo.amount) + ' · ' + dynInfo.name;
    } else {
      if (staticSrc) full.src = staticSrc;
      qrisOverlayNominal = '';
    }
    return origOpen.apply(this, arguments);
  };

  // ---------- QRIS statis: hanya dimuat saat tombol "Tampilkan QRIS Statis" ditekan ----------
  let staticOpen = false;
  async function toggleStatic() {
    const btn = $('qrisStaticBtn'), box = $('qrisDisplay'), msg = $('qrisStaticMsg');
    staticOpen = !staticOpen;
    if (!staticOpen) {
      box.style.display = 'none'; msg.style.display = 'none';
      btn.textContent = '📷 Tampilkan QRIS Statis';
      return;
    }
    btn.disabled = true; btn.textContent = '⏳ Memuat QRIS Statis…';
    const src = staticSrc || await fetchStaticImage();   // sudah pernah diunduh -> pakai ulang
    btn.disabled = false;
    if (!staticOpen) return;
    if (!src) {
      msg.style.display = ''; msg.textContent = '⚠️ QRIS statis belum di-upload admin.';
      staticOpen = false; btn.textContent = '📷 Tampilkan QRIS Statis';
      return;
    }
    $('qrisImg').src = src; $('qrisImgFull').src = src;
    box.style.display = ''; msg.style.display = 'none';
    btn.textContent = '🙈 Sembunyikan QRIS Statis';
    usePayloadFromImage(src);   // sekalian: admin menyimpan isi QRIS untuk QRIS dinamis
  }

  // Kode lama memuat gambar QRIS statis setiap tab dibuka -> hanya jika QRIS Statis sedang dibuka
  const origRenderQris = renderQris;
  renderQris = function () { if (staticOpen) return origRenderQris.apply(this, arguments); };

  // Admin mengganti / menghapus QRIS -> isi QRIS lama tidak berlaku lagi
  function resetStaticPayload() {
    staticPayload = null; staticSrc = ''; payloadError = ''; payloadDocChecked = false;
    if (isAdmin) deleteDoc(doc(db, ...PAYLOAD_DOC)).catch(() => {});
  }
  ['handleQrisUpload', 'changeQris'].forEach(fn => {
    const orig = window[fn];
    if (typeof orig !== 'function') return;
    window[fn] = async function () {
      const r = await orig.apply(this, arguments);
      resetStaticPayload();
      return r;
    };
  });

  // ---------- admin: riwayat uang masuk yang dibaca Termux ----------
  const AUTO_LABEL = {
    paid: ['✅', 'Lunas otomatis', 'ok'], paid_partial: ['✅', 'Lunas, lebih bayar', 'warn'],
    mismatch: ['⚠️', 'Tagihan berubah, cek manual', 'warn'], already_paid: ['⚠️', 'Sudah lunas sebelumnya', 'warn'],
    duplicate: ['↩️', 'Notifikasi ganda', 'muted'], unmatched: ['❓', 'Tidak cocok', 'warn'],
    ambiguous: ['❓', 'Lebih dari 1 pembeli', 'warn'], processing: ['⏳', 'Diproses', 'muted']
  };
  let autoLoading = false;
  async function loadAutoList() {
    const box = $('qrisAutoList');
    if (!box || !isAdmin || autoLoading) return;
    autoLoading = true;
    const btn = $('qrisAutoReload'); if (btn) btn.disabled = true;
    box.innerHTML = '<span class="qris-pay-muted">Memuat…</span>';
    try {
      const r = await callApi('/api/qris/notifs', { limit: 30 });
      const rows = (r && r.notifs) || [];
      box.innerHTML = rows.length ? rows.map(n => {
        const l = AUTO_LABEL[n.result] || ['•', n.result, 'muted'];
        const t = new Date(n.created_at);
        const time = t.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }) + ' ' + t.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
        return `<div class="qris-auto-row is-${l[2]}">
          <div class="qris-auto-main"><b>${rupiah(n.amount)}</b> <span class="qris-auto-badge">${l[0]} ${esc(l[1])}</span></div>
          <div class="qris-auto-meta">${esc(time)}${n.buyer ? ' · 👤 ' + esc(n.buyer) : ''}</div>
          ${n.info && n.result !== 'paid' ? `<div class="qris-auto-info">${esc(n.info)}</div>` : ''}
        </div>`;
      }).join('') : '<span class="qris-pay-muted">Belum ada notifikasi uang masuk.</span>';
    } catch (e) {
      box.innerHTML = '<span class="qris-pay-muted">⚠️ Gagal memuat (' + esc(e.message || e) + ')</span>';
    } finally {
      autoLoading = false; if (btn) btn.disabled = false;
    }
  }
  function syncAutoCard() {
    const card = $('qrisAutoCard');
    if (card) card.style.display = isAdmin ? '' : 'none';
  }

  // Saat tab QRIS dibuka: pastikan data pesanan dimuat, lalu tampilkan tagihan
  const origSwitch = window.switchTab;
  window.switchTab = function (tab) {
    const r = origSwitch.apply(this, arguments);
    if (tab === 'qris') {
      if (!staticOpen) { staticPayload = null; payloadDocChecked = false; }   // cek ulang isi QRIS terbaru (dokumen kecil)
      try { if (typeof startPesanankuSettingsListener === 'function') startPesanankuSettingsListener(); } catch (_) {}
      try { window.startOrdersListener(); } catch (e) { console.error(e); }
      refresh();
      syncAutoCard();
      if (isAdmin) loadAutoList();   // sekali per buka tab (hemat kuota), selebihnya lewat tombol Muat
    }
    return r;
  };

  // Data pesanan / tanggal yang di-enable berubah -> perbarui tagihan (cek lokal saja, tanpa request)
  let lastOrdersRef = null, lastVisSig = '';
  setInterval(() => {
    if (document.hidden || !isTabActive('qris')) return;   // layar tidak terlihat -> tidak ada kerja
    const sig = Object.keys(pesanankuVisibleDates || {}).filter(k => pesanankuVisibleDates[k] === true).sort().join(',') + '|' + ordersLoaded + pesanankuSettingsLoaded + '|' + wibDay();
    if (orders !== lastOrdersRef || sig !== lastVisSig) { lastOrdersRef = orders; lastVisSig = sig; refresh(); }
    else updateConfirmBtn();   // hitung mundur pengecekan pembayaran
    syncAutoCard();
  }, 1000);

  // Diekspos untuk pengujian
  window.__qrisDyn = { makeDynamicQris, validateQris, crc16, refresh, _state: () => ({ autoMode, confirmCtx, lastBill, paidInfo }) };
  // Dipakai tab "Buat Invoice": QRIS dinamis sesuai total invoice (gambar PNG data URL)
  window.__qrisDyn.dynamicQrFor = async function (amount) {
    await ensureStaticPayload();
    if (!staticPayload) throw new Error(payloadError || 'QRIS belum di-upload admin');
    return renderQrImage(makeDynamicQris(staticPayload, amount));
  };
})();

// ============================================================
// PESANANKU (ADMIN): DAFTAR TOGGLE TANGGAL "7 HARI TERAKHIR" / "SEMUA TANGGAL"
// ============================================================
(function () {
  const KEY = 'jajanyuk_pesananku_range';
  let range = '7';
  try { range = localStorage.getItem(KEY) === 'all' ? 'all' : '7'; } catch (_) {}

  function cutoffDate() {
    const d = new Date();
    d.setDate(d.getDate() - 6);   // hari ini + 6 hari sebelumnya = 7 hari
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function applyRange() {
    const sw = document.getElementById('pesanankuRangeSwitch');
    if (sw) sw.querySelectorAll('[data-range]').forEach(b => b.classList.toggle('active', b.dataset.range === range));
    const list = document.getElementById('myOrdersDateToggleList');
    const more = document.getElementById('pesanankuRangeMore');
    if (!list) return;
    const min = cutoffDate();
    let hidden = 0, shown = 0;
    [...list.children].forEach(row => {
      const input = row.querySelector('input[onchange*="togglePesanankuDate"]');
      const m = input && /togglePesanankuDate\('([^']*)'/.exec(input.getAttribute('onchange') || '');
      if (!m) return;
      const date = m[1];
      const inRange = range === 'all' || (/^\d{4}-\d{2}-\d{2}$/.test(date) && date >= min);
      row.style.display = inRange ? 'flex' : 'none';   // baris aslinya display:flex
      row.style.borderBottom = '';
      if (inRange) shown++; else hidden++;
    });
    // Garis pemisah: baris terlihat terakhir tanpa garis bawah
    const visible = [...list.children].filter(r => r.style.display !== 'none' && r.querySelector('input[onchange*="togglePesanankuDate"]'));
    visible.forEach((r, i) => { r.style.borderBottom = i === visible.length - 1 ? 'none' : '1px solid var(--border)'; });

    if (more) {
      if (range === '7' && hidden > 0) {
        more.style.display = '';
        more.innerHTML = (shown ? '' : 'Tidak ada pesanan dalam 7 hari terakhir. ') +
          hidden + ' tanggal lebih lama disembunyikan · <button type="button" class="link-btn" data-range="all">Tampilkan semua</button>';
      } else {
        more.style.display = 'none';
        more.innerHTML = '';
      }
    }
  }

  function setRange(r) {
    range = r === 'all' ? 'all' : '7';
    try { localStorage.setItem(KEY, range); } catch (_) {}
    applyRange();
    ensureLoaded();
  }

  // Data pesanan di browser hanya dimuat mulai tanggal tertentu (default: hari ini).
  // Saat admin membuka Pesananku, muat juga 7 hari ke belakang / semua tanggal sesuai pilihan,
  // supaya toggle untuk tanggal-tanggal itu muncul.
  let extendLoad = false;
  const STICKY_MS = 10 * 60 * 1000;
  let stickyUntil = 0;
  function neededFrom() {
    if (!isAdmin) return null;
    if (isTabActive('myorders')) {
      stickyUntil = Date.now() + STICKY_MS;
      return range === 'all' ? '2020-01-01' : cutoffDate();
    }
    // Baru keluar dari Pesananku: tetap muat 7 hari sebentar, hindari unduh ulang saat bolak-balik tab
    return Date.now() < stickyUntil ? cutoffDate() : null;
  }
  // updateOrdersListener memakai getDateRange(...) untuk menentukan tanggal awal muat data;
  // selama dipanggil dari sana, tambahkan tanggal awal yang dibutuhkan daftar toggle.
  const origGetDateRange = getDateRange;
  getDateRange = function () {
    const r = origGetDateRange.apply(this, arguments);
    const from = extendLoad ? neededFrom() : null;
    return from ? (Array.isArray(r) ? r.concat([from]) : [from]) : r;
  };
  const origUpdateListener = window.updateOrdersListener;
  window.updateOrdersListener = function () {
    extendLoad = true;
    try { return origUpdateListener.apply(this, arguments); } finally { extendLoad = false; }
  };
  function ensureLoaded() {
    const from = neededFrom();
    if (from && (!currentOrdersFromDate || from < currentOrdersFromDate)) window.updateOrdersListener();
  }

  document.addEventListener('click', e => {
    const b = e.target.closest('#pesanankuRangeSwitch [data-range], #pesanankuRangeMore [data-range]');
    if (b) setRange(b.dataset.range);
  });

  const origManage = renderPesanankuAdminManage;
  renderPesanankuAdminManage = function () {
    const r = origManage.apply(this, arguments);
    applyRange();
    ensureLoaded();
    return r;
  };
  applyRange();
})();
// ============================================================
// TAB PESANAN: "LUNAS SEMUA" PER NAMA PEMBELI
// Tombol membuka modal berisi detail item per tanggal (bisa dicentang/dikecualikan).
// Item terpilih ditandai lunas dalam SATU batch -> satu transaksi di worker ->
// satu pesan PAID di grup WhatsApp.
// ============================================================
(function () {
  let rows = [];          // [{ name, key, items: [order], total }]
  let modalGroup = null;  // pembeli yang sedang dibuka di modal
  let saving = false;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const amountOf = o => (o.price || 0) * (o.qty || 1);

  // Pesanan yang sedang tampil di tab Pesanan (filter tanggal + nama, sama seperti renderOrders)
  function visibleOrders() {
    const fb = document.getElementById('filterBuyer');
    const q = fb ? fb.value.toLowerCase().trim() : '';
    let list = filterByDateRange(orders, getFilterDates(pesananDateMode, 'pesananDateFrom', 'pesananDateTo'));
    if (q) list = list.filter(o => (o.buyer || '').toLowerCase().includes(q));
    return list;
  }

  function renderPayAll() {
    const wrap = document.getElementById('payAllWrap');
    if (!wrap) return;
    if (!isAdmin) { wrap.style.display = 'none'; return; }
    const map = new Map();
    visibleOrders().forEach(o => {
      if (o.paid || !o.buyer) return;
      const key = o.buyer.trim().toLowerCase();
      if (!map.has(key)) map.set(key, { name: o.buyer.trim(), key, items: [], total: 0 });
      const g = map.get(key);
      g.items.push(o);
      g.total += amountOf(o);
    });
    // Hanya pembeli dengan > 1 item belum lunas (1 item cukup pakai tombol per item)
    rows = [...map.values()].filter(g => g.items.length > 1).sort((a, b) => a.name.localeCompare(b.name, 'id'));
    if (!rows.length) { wrap.style.display = 'none'; wrap.innerHTML = ''; return; }
    wrap.style.display = '';
    wrap.innerHTML = `<div class="pay-all-title">💸 Lunas per Nama <span>${rows.length} pembeli</span></div>` +
      rows.map((g, i) => {
        const dates = [...new Set(g.items.map(o => o.date).filter(Boolean))].sort();
        const dateTxt = dates.length === 1 ? formatTanggalIndo(dates[0]) : dates.length + ' tanggal';
        return `<div class="pay-all-row">
          <div class="pay-all-info">
            <div class="pay-all-name">${esc(g.name)}</div>
            <div class="pay-all-meta">${g.items.length} item · ${esc(dateTxt)} · <b>${rupiah(g.total)}</b></div>
          </div>
          <button type="button" class="btn btn-sm btn-success pay-all-btn" data-i="${i}">👁️ Detail & Lunas</button>
        </div>`;
      }).join('');
    // Modal terbuka & data berubah (mis. item dilunasi dari HP lain) -> segarkan isinya
    if (modalGroup && !saving) refreshModalGroup();
  }

  // ---------- modal ----------
  function ensureModal() {
    let m = document.getElementById('payAllModal');
    if (m) return m;
    m = document.createElement('div');
    m.id = 'payAllModal';
    m.innerHTML = `
      <div class="utb-confirm-box pay-all-box" role="dialog" aria-modal="true" aria-labelledby="payAllModalTitle">
        <div class="utb-confirm-icon">💸</div>
        <div class="utb-confirm-title" id="payAllModalTitle">Tandai Lunas</div>
        <div class="utb-confirm-buyer">👤 <span id="payAllModalBuyer">-</span></div>
        <label class="pay-all-checkall"><input type="checkbox" id="payAllCheckAll" checked> Pilih semua</label>
        <div class="pay-all-list" id="payAllModalList"></div>
        <div class="pay-all-warn" id="payAllModalWarn" style="display:none"></div>
        <div class="utb-confirm-total-row">
          <span id="payAllModalCount">0 item</span>
          <span id="payAllModalTotal">Rp 0</span>
        </div>
        <label class="wa-send-opt"><input type="checkbox" id="payAllModalWa">
          <span><b>📣 Kirim pesan PAID ke grup WhatsApp</b><small>Semua item terpilih dikirim dalam 1 pesan</small></span></label>
        <div class="utb-confirm-actions">
          <button type="button" class="btn btn-ghost" id="payAllModalCancel" style="flex:1;justify-content:center">Batal</button>
          <button type="button" class="btn btn-success" id="payAllModalSubmit" style="flex:1;justify-content:center">✓ Tandai Lunas</button>
        </div>
      </div>`;
    document.body.appendChild(m);
    m.addEventListener('click', e => { if (e.target === m) closeModal(); });
    m.querySelector('#payAllModalCancel').addEventListener('click', closeModal);
    m.querySelector('#payAllModalSubmit').addEventListener('click', submitModal);
    m.querySelector('#payAllCheckAll').addEventListener('change', e => {
      m.querySelectorAll('#payAllModalList input[type=checkbox]').forEach(c => { c.checked = e.target.checked; });
      updateModalTotal();
    });
    m.querySelector('#payAllModalList').addEventListener('change', updateModalTotal);
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && m.classList.contains('show')) closeModal(); });
    return m;
  }

  function openModal(g) {
    const m = ensureModal();
    modalGroup = g;
    m.querySelector('#payAllModalBuyer').textContent = g.name;
    m.querySelector('#payAllCheckAll').checked = true;
    m.querySelector('#payAllModalWa').checked = window.__paidWa ? window.__paidWa.getPref() : true;
    const hasDeposit = deposits.some(d => d.name && d.name.trim().toLowerCase() === g.key && getDepositSisaById(d) > 0);
    const warn = m.querySelector('#payAllModalWarn');
    warn.style.display = hasDeposit ? '' : 'none';
    warn.textContent = hasDeposit ? '⚠️ ' + g.name + ' punya deposit. Tombol ini TIDAK memotong deposit. Untuk bayar pakai deposit, gunakan tombol per item.' : '';
    renderModalList(g.items.map(o => o.firestoreId));
    m.classList.add('show');
    document.body.style.overflow = 'hidden';
  }

  function renderModalList(checkedIds) {
    const m = document.getElementById('payAllModal');
    if (!m || !modalGroup) return;
    const checked = new Set(checkedIds);
    let last = null;
    m.querySelector('#payAllModalList').innerHTML = modalGroup.items.slice()
      .sort((a, b) => String(a.date || '').localeCompare(String(b.date || '')) || (a.createdAt || 0) - (b.createdAt || 0))
      .map(o => {
        let h = '';
        if (o.date !== last) {
          last = o.date;
          h += `<div class="pay-all-date">🗓️ ${esc(o.date ? formatTanggalIndo(o.date) : 'Tanpa tanggal')}</div>`;
        }
        const qty = o.qty || 1;
        return h + `<label class="pay-all-item">
          <input type="checkbox" value="${esc(o.firestoreId)}" ${checked.has(o.firestoreId) ? 'checked' : ''}>
          <span class="pay-all-item-info">
            <span class="pay-all-item-name">${esc(o.item || '-')}</span>
            ${qty > 1 ? `<span class="pay-all-item-sub">${qty} x ${rupiah(o.price || 0)}</span>` : ''}
            ${o.note ? `<span class="pay-all-item-sub">📝 ${esc(o.note)}</span>` : ''}
          </span>
          <span class="pay-all-item-price">${rupiah(amountOf(o))}</span>
        </label>`;
      }).join('');
    updateModalTotal();
  }

  function selectedItems() {
    const m = document.getElementById('payAllModal');
    if (!m || !modalGroup) return [];
    const ids = new Set([...m.querySelectorAll('#payAllModalList input:checked')].map(c => c.value));
    return modalGroup.items.filter(o => ids.has(o.firestoreId));
  }

  function updateModalTotal() {
    const m = document.getElementById('payAllModal');
    if (!m) return;
    const sel = selectedItems();
    const all = m.querySelectorAll('#payAllModalList input[type=checkbox]');
    m.querySelector('#payAllCheckAll').checked = sel.length === all.length && all.length > 0;
    m.querySelector('#payAllModalCount').textContent = sel.length + ' dari ' + all.length + ' item';
    m.querySelector('#payAllModalTotal').textContent = rupiah(sel.reduce((t, o) => t + amountOf(o), 0));
    const btn = m.querySelector('#payAllModalSubmit');
    btn.disabled = saving || !sel.length;
    btn.textContent = saving ? '⏳ Menyimpan…' : '✓ Tandai Lunas (' + sel.length + ')';
  }

  // Data pesanan berubah saat modal terbuka: buang item yang sudah lunas/terhapus, pertahankan centang
  function refreshModalGroup() {
    const m = document.getElementById('payAllModal');
    if (!m || !m.classList.contains('show')) return;
    const keep = new Set([...m.querySelectorAll('#payAllModalList input:checked')].map(c => c.value));
    const known = new Set(modalGroup.items.map(o => o.firestoreId));
    const fresh = rows.find(r => r.key === modalGroup.key);
    if (!fresh) { closeModal(); return; }
    fresh.items.forEach(o => { if (!known.has(o.firestoreId)) keep.add(o.firestoreId); });
    modalGroup = fresh;
    renderModalList([...keep]);
  }

  function closeModal() {
    if (saving) return;
    const m = document.getElementById('payAllModal');
    if (m) m.classList.remove('show');
    document.body.style.overflow = '';
    modalGroup = null;
  }

  async function submitModal() {
    if (saving || !modalGroup) return;
    const g = modalGroup, sel = selectedItems();
    if (!sel.length) return;
    const send = document.getElementById('payAllModalWa').checked;
    if (window.__paidWa) window.__paidWa.setPref(send);
    saving = true; updateModalTotal();
    setSyncBadge('loading');
    try {
      const batch = writeBatch(db);
      sel.forEach(o => batch.update(doc(db, 'orders', o.firestoreId), { paid: true, paidViaDeposit: false }));
      await batch.commit();
      if (!send && window.__paidWa) await window.__paidWa.skipWa(sel.map(o => o.firestoreId));
      showToast('✓ ' + sel.length + ' item ' + g.name + ' ditandai lunas' + (send ? '' : ' (tanpa pesan grup)'));
      setSyncBadge('ok');
      saving = false;
      closeModal();
    } catch (e) {
      console.error('Lunas semua gagal:', e);
      showToast('Gagal menandai lunas!', '❌');
      setSyncBadge('err');
      saving = false;
      updateModalTotal();
    }
  }

  document.addEventListener('click', e => {
    const b = e.target.closest('#payAllWrap .pay-all-btn');
    if (!b) return;
    const g = rows[Number(b.dataset.i)];
    if (g) openModal(g);
  });

  const origRender = window.renderOrders;
  window.renderOrders = function () {
    const r = origRender.apply(this, arguments);
    try { renderPayAll(); } catch (e) { console.error(e); }
    return r;
  };
})();

// ============================================================
// TANDAI LUNAS: POPUP KONFIRMASI + PILIHAN KIRIM PESAN PAID KE GRUP WHATSAPP
// Dipakai tombol "Tandai Lunas" per item (togglePaid) dan modal "Lunas per Nama".
// Jika tidak dikirim: pesan PAID yang belum terkirim dibatalkan lewat /api/wa/skip.
// ============================================================
(function () {
  const PREF_KEY = 'jajanyuk_wa_send_paid';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function getPref() { try { return localStorage.getItem(PREF_KEY) !== 'false'; } catch (_) { return true; } }
  function setPref(v) { try { localStorage.setItem(PREF_KEY, v ? 'true' : 'false'); } catch (_) {} }

  // Batalkan pesan PAID (belum terkirim) untuk pesanan-pesanan ini
  async function skipWa(orderIds) {
    try {
      await callApi('/api/wa/skip', { orderIds });
    } catch (e) {
      console.error('Batal kirim WA gagal:', e);
      showToast('Lunas tersimpan, tapi pesan WA mungkin tetap terkirim', '⚠️');
    }
  }
  window.__paidWa = { getPref, setPref, skipWa };

  // ---------- popup per item ----------
  let resolver = null;
  function ensurePopup() {
    let m = document.getElementById('paidPopup');
    if (m) return m;
    m = document.createElement('div');
    m.id = 'paidPopup';
    m.innerHTML = `
      <div class="utb-confirm-box paid-popup-box" role="dialog" aria-modal="true" aria-labelledby="paidPopupTitle">
        <div class="utb-confirm-icon">✅</div>
        <div class="utb-confirm-title" id="paidPopupTitle">Tandai Lunas?</div>
        <div class="utb-confirm-buyer">👤 <span id="paidPopupBuyer">-</span></div>
        <div class="paid-popup-item" id="paidPopupItem"></div>
        <div class="utb-confirm-total-row"><span>Total</span><span id="paidPopupTotal">Rp 0</span></div>
        <label class="wa-send-opt"><input type="checkbox" id="paidPopupWa">
          <span><b>📣 Kirim pesan PAID ke grup WhatsApp</b><small>Matikan jika tidak perlu diumumkan di grup</small></span></label>
        <div class="utb-confirm-actions">
          <button type="button" class="btn btn-ghost" id="paidPopupCancel" style="flex:1;justify-content:center">Batal</button>
          <button type="button" class="btn btn-success" id="paidPopupOk" style="flex:1;justify-content:center">✓ Tandai Lunas</button>
        </div>
      </div>`;
    document.body.appendChild(m);
    const done = v => {
      m.classList.remove('show');
      document.body.style.overflow = '';
      const r = resolver; resolver = null;
      if (r) r(v);
    };
    m.addEventListener('click', e => { if (e.target === m) done(null); });
    m.querySelector('#paidPopupCancel').addEventListener('click', () => done(null));
    m.querySelector('#paidPopupOk').addEventListener('click', () => {
      const send = m.querySelector('#paidPopupWa').checked;
      setPref(send);
      done({ send });
    });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && m.classList.contains('show')) done(null); });
    return m;
  }

  function askPaid(o) {
    const m = ensurePopup();
    if (resolver) resolver(null);
    const qty = o.qty || 1, total = (o.price || 0) * qty;
    m.querySelector('#paidPopupBuyer').textContent = o.buyer || '-';
    m.querySelector('#paidPopupItem').innerHTML =
      `<div class="paid-popup-name">${esc(o.item || '-')}</div>
       <div class="paid-popup-sub">🗓️ ${esc(o.date ? formatTanggalIndo(o.date) : '-')}${qty > 1 ? ' · ' + qty + ' x ' + rupiah(o.price || 0) : ''}</div>
       ${o.note ? `<div class="paid-popup-sub">📝 ${esc(o.note)}</div>` : ''}`;
    m.querySelector('#paidPopupTotal').textContent = rupiah(total);
    m.querySelector('#paidPopupWa').checked = getPref();
    m.classList.add('show');
    document.body.style.overflow = 'hidden';
    setTimeout(() => m.querySelector('#paidPopupOk').focus(), 50);
    return new Promise(r => { resolver = r; });
  }

  // Tombol "Tandai Lunas" per item: tampilkan popup dulu. "Batal Lunas" tetap seperti biasa.
  const origToggle = window.togglePaid;
  window.togglePaid = async function (id) {
    const o = orders.find(x => x.firestoreId === id);
    if (!o || o.paid) return origToggle.apply(this, arguments);
    const choice = await askPaid(o);
    if (!choice) return;
    const r = await origToggle.apply(this, arguments);
    if (!choice.send) await skipWa([id]);
    return r;
  };
})();

// ============================================================
// HEMAT KUOTA: USER (NON-ADMIN) HANYA MENGUNDUH PESANAN DI TANGGAL YANG DI-ENABLE ADMIN
// User hanya memakai data pesanan di Pesananku & QRIS, dan keduanya hanya menampilkan tanggal
// yang di-enable admin. Jadi query user = date IN (tanggal yang di-enable), bukan "sejak tanggal
// tertua" (yang ikut mengunduh semua tanggal di antaranya). Admin tetap memakai query lama.
// ============================================================
(function () {
  const MAX_IN = 60;          // sama dengan batas MAX_IN_VALUES di worker
  let sub = null, subKey = '';
  let useRange = false;       // worker lama belum mengenal 'in' -> rentang tanggal + saring di HP

  function enabledDates() {
    return Object.keys(pesanankuVisibleDates || {})
      .filter(d => pesanankuVisibleDates[d] === true && /^\d{4}-\d{2}-\d{2}$/.test(d))
      .sort();
  }
  function stopUser() {
    if (sub) { try { sub(); } catch (_) {} }
    sub = null; subKey = '';
  }
  function renderAll() {
    if (isTabActive('myorders')) renderMyOrders();
    if (isTabActive('qris') && window.__qrisDyn) window.__qrisDyn.refresh();
  }

  function subscribeUser() {
    ordersListenerStarted = true;   // listener setelan tanggal memanggil ulang updateOrdersListener saat berubah
    if (!pesanankuSettingsLoaded) {
      // Daftar tanggal belum diketahui: tunggu setelan dari admin (tidak mengunduh pesanan apa pun dulu)
      try { startPesanankuSettingsListener(); } catch (_) {}
      return;
    }
    const dates = enabledDates();
    const range = useRange || dates.length > MAX_IN;
    const key = (range ? 'range:' : 'in:') + dates.join(',');
    if (key === subKey && (sub || !dates.length)) return;
    stopUser();
    subKey = key;
    if (!dates.length) {
      orders = []; ordersLoaded = true; setSyncBadge('ok'); renderAll();
      return;
    }
    ordersLoaded = false; setSyncBadge('loading');
    const allow = new Set(dates);
    const q = range
      ? query(ordersCol, where('date', '>=', dates[0]), where('date', '<=', dates[dates.length - 1]), orderBy('createdAt', 'desc'))
      : query(ordersCol, where('date', 'in', dates), orderBy('createdAt', 'desc'));
    sub = onSnapshot(q, snap => {
      if (subKey !== key) return;
      // desc dari server (batas baris memotong data terlama), lalu dibalik: lama -> baru seperti aslinya
      orders = snap.docs.map(d => ({ firestoreId: d.id, ...d.data() })).filter(o => allow.has(o.date)).reverse();
      ordersLoaded = true; setSyncBadge('ok');
      renderAll();
    }, err => {
      if (subKey !== key) return;
      if (!range && /\bin\b|Operator/i.test(String(err && err.message))) {
        useRange = true; stopUser(); subscribeUser();
        return;
      }
      console.error('Orders (user) listener error:', err);
      setSyncBadge('err');
    });
  }

  const origUpdate = window.updateOrdersListener;
  window.updateOrdersListener = function () {
    if (isAdmin) {
      if (sub || subKey) stopUser();      // baru login admin -> kembali ke query admin
      return origUpdate.apply(this, arguments);
    }
    // Bukan admin (mis. baru logout): hentikan query versi admin
    if (ordersUnsub) { try { ordersUnsub(); } catch (_) {} ordersUnsub = null; currentOrdersFromDate = null; }
    return subscribeUser();
  };

  // Masuk / keluar admin -> langsung pindah ke query yang sesuai (bukan menunggu pindah tab)
  const origApply = applyAdminAccess;
  applyAdminAccess = function () {
    const r = origApply.apply(this, arguments);
    try { if (ordersListenerStarted) window.updateOrdersListener(); } catch (e) { console.error(e); }
    return r;
  };
})();

// ============================================================
// PESANANKU (ADMIN): TOGGLE TANGGAL BISA DIPILIH LEBIH DARI SATU
// Versi lama mematikan semua tanggal lain saat satu tanggal dinyalakan. Sekarang hanya tanggal
// yang diklik yang berubah, jadi admin bebas menampilkan beberapa tanggal sekaligus.
// ============================================================
(function () {
  const busy = new Set();   // cegah klik ganda pada tanggal yang sama saat masih menyimpan
  window.togglePesanankuDate = async function (dateStr, checked) {
    if (!isAdmin) {
      showToast('Hanya admin yang bisa mengatur tampilan tanggal', '🔒');
      return;
    }
    if (busy.has(dateStr)) return;
    busy.add(dateStr);
    const prev = pesanankuVisibleDates[dateStr];
    // Tampilkan langsung di layar admin; data resmi tetap dari server lewat listener setelan
    pesanankuVisibleDates = Object.assign({}, pesanankuVisibleDates, { [dateStr]: !!checked });
    setSyncBadge('loading');
    try {
      // merge: hanya tanggal ini yang diubah, tanggal lain tetap seperti semula
      await setDoc(doc(db, 'settings', 'pesanankuVisibility'), { dates: { [dateStr]: !!checked } }, { merge: true });
      const label = dateStr === '-' ? 'Tanpa tanggal' : formatTanggalIndo(dateStr);
      showToast(checked ? label + ' terlihat oleh user' : label + ' disembunyikan', checked ? '👁️' : '🙈');
      setSyncBadge('ok');
    } catch (e) {
      console.error('Toggle pesananku date error:', e);
      pesanankuVisibleDates = Object.assign({}, pesanankuVisibleDates, { [dateStr]: prev === true });
      showToast('Gagal mengubah tampilan tanggal!', '❌');
      setSyncBadge('err');
    } finally {
      busy.delete(dateStr);
      if (isTabActive('myorders')) renderMyOrders();
    }
  };
})();

// ============================================================
// BUAT INVOICE (khusus admin): invoice PDF lengkap dengan QRIS dinamis sesuai total.
// Nomor invoice INV-YYYYMMDD-HHmm-NNN dari server (urutan per hari), draft disimpan di HP ini.
// ============================================================
(function () {
  const PROFILE = {
    name: 'JajanYuk by Sufi',
    address: 'Griya Kedaung Asri 2 Blok i40',
    wa: '085927785855',
    ig: '@jajanyukbysufi'
  };
  const WATERMARK = 'JajanYuk by Sufi 2024';
  const JSPDF_URL = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
  const JSPDF_SRI = 'sha384-JcnsjUPPylna1s1fvi1u12X5qjY5OL56iySh75FdtrwhO/SWXgMjoVqcKyIIWOLk';
  const LOGO_URL = 'images/jajanyukLogo.png';
  const DRAFT_KEY = 'jajanyuk_invoice_draft';
  const LOCAL_SEQ_KEY = 'jajanyuk_invoice_local_seq';
  const MAX_TOTAL = 99999999;
  const BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];

  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const num = v => { const n = parseInt(String(v == null ? '' : v).replace(/\D/g, ''), 10); return Number.isFinite(n) ? n : 0; };
  const fmt = n => Math.round(n || 0).toLocaleString('id-ID');
  const rp = n => 'Rp ' + fmt(n);
  const pad = (v, l = 2) => String(v).padStart(l, '0');
  const ymd = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const tgl = s => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || ''); return m ? Number(m[3]) + ' ' + BULAN[Number(m[2]) - 1] + ' ' + m[1] : '-'; };
  // Font standar PDF hanya mendukung Latin-1: emoji / huruf lain dibuang supaya teks tidak rusak
  const pdfText = s => String(s == null ? '' : s).replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, '-')
    .replace(/[^\x20-\x7E\xA0-\xFF\n]/g, '').replace(/[ \t]+/g, ' ').trim();

  // ---------- state & draft ----------
  const blankItem = () => ({ name: '', price: 0, qty: 1 });
  function blank() {
    const t = ymd(new Date());
    return { number: '', numberFor: '', invoiceDate: t, name: '', phone: '', address: '', orderDate: t,
             items: [blankItem()], packingOn: false, packing: 0, shippingOn: false, shipping: 0,
             discountOn: false, discount: 0 };
  }
  function loadDraft() {
    try {
      const d = JSON.parse(localStorage.getItem(DRAFT_KEY) || 'null');
      if (d && Array.isArray(d.items) && d.items.length) {
        const s = Object.assign(blank(), d);
        s.items = d.items.slice(0, 200).map(i => ({ name: String(i.name || ''), price: num(i.price), qty: Math.max(1, num(i.qty) || 1) }));
        return s;
      }
    } catch (_) {}
    return blank();
  }
  let st = null;
  let saveTimer = null;
  function saveDraft() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => { try { localStorage.setItem(DRAFT_KEY, JSON.stringify(st)); } catch (_) {} }, 300);
  }
  let lastPdf = null;   // { blob, url, filename, number } hasil terakhir (dibuang bila form diubah)

  function totals() {
    const lines = st.items.map(i => num(i.price) * Math.max(1, num(i.qty) || 1));
    const subtotal = st.items.reduce((t, i, k) => t + (String(i.name).trim() || num(i.price) ? lines[k] : 0), 0);
    const packing = st.packingOn ? num(st.packing) : 0;
    const shipping = st.shippingOn ? num(st.shipping) : 0;
    const discount = st.discountOn ? num(st.discount) : 0;   // diskon nominal, mengurangi total
    const gross = subtotal + packing + shipping;
    return { lines, subtotal, packing, shipping, discount, gross, total: Math.max(0, gross - discount) };
  }

  // ---------- tampilan form ----------
  function itemRow(it, k) {
    return `
      <div class="inv-item" data-i="${k}">
        <div class="inv-item-top">
          <span class="inv-item-no">${k + 1}</span>
          <input class="form-input inv-f-name" list="invProducts" maxlength="80" placeholder="Nama item" value="${esc(it.name)}">
          <button type="button" class="inv-item-del" data-del="${k}" title="Hapus item" aria-label="Hapus item">✕</button>
        </div>
        <div class="inv-item-nums">
          <label class="inv-mini"><span>Harga</span><input class="form-input inv-f-price" inputmode="numeric" placeholder="0" value="${it.price ? fmt(it.price) : ''}"></label>
          <label class="inv-mini inv-mini-qty"><span>Jumlah</span><input class="form-input inv-f-qty" type="number" inputmode="numeric" min="1" max="9999" step="1" value="${it.qty}"></label>
          <div class="inv-item-sub"><span>Subtotal</span><b data-sub="${k}">${rp(num(it.price) * it.qty)}</b></div>
        </div>
      </div>`;
  }
  function renderItems() {
    const box = $('invItems');
    if (box) box.innerHTML = st.items.map(itemRow).join('');
  }
  function renderTotals() {
    const t = totals();
    st.items.forEach((_, k) => { const el = document.querySelector('[data-sub="' + k + '"]'); if (el) el.textContent = rp(t.lines[k]); });
    const box = $('invTotals');
    if (!box) return;
    box.innerHTML =
      `<div class="inv-total-row"><span>Subtotal</span><span>${rp(t.subtotal)}</span></div>` +
      (st.packingOn ? `<div class="inv-total-row"><span>Ongkos Packing</span><span>${rp(t.packing)}</span></div>` : '') +
      (st.shippingOn ? `<div class="inv-total-row"><span>Ongkos Kirim</span><span>${rp(t.shipping)}</span></div>` : '') +
      (st.discountOn ? `<div class="inv-total-row inv-discount"><span>Diskon</span><span>- ${rp(t.discount)}</span></div>` : '') +
      `<div class="inv-total-row inv-grand"><span>Total</span><span>${rp(t.total)}</span></div>`;
  }
  function renderAll() {
    if (!st) st = loadDraft();
    const set = (id, v) => { const el = $(id); if (el && el !== document.activeElement) el.value = v; };
    set('invNumber', st.number || '');
    set('invDate', st.invoiceDate);
    set('invName', st.name);
    set('invPhone', st.phone);
    set('invAddress', st.address);
    set('invOrderDate', st.orderDate);
    if ($('invPackingOn')) $('invPackingOn').checked = !!st.packingOn;
    if ($('invShippingOn')) $('invShippingOn').checked = !!st.shippingOn;
    set('invPacking', st.packing ? fmt(st.packing) : '');
    set('invShipping', st.shipping ? fmt(st.shipping) : '');
    if ($('invDiscountOn')) $('invDiscountOn').checked = !!st.discountOn;
    set('invDiscount', st.discount ? fmt(st.discount) : '');
    syncExtras();
    renderItems();
    renderTotals();
    renderResult();
  }
  function syncExtras() {
    const p = $('invPacking'), s = $('invShipping'), d = $('invDiscount');
    if (p) p.disabled = !st.packingOn;
    if (s) s.disabled = !st.shippingOn;
    if (d) d.disabled = !st.discountOn;
  }
  function fillProducts() {
    const dl = $('invProducts');
    if (!dl) return;
    let list = [];
    try { list = (typeof products !== 'undefined' && Array.isArray(products)) ? products : []; } catch (_) {}
    const names = [...new Map(list.filter(p => p && p.name).map(p => [String(p.name).trim().toLowerCase(), p])).values()];
    const html = names.map(p => `<option value="${esc(String(p.name).trim())}">${p.price ? esc(rp(p.price)) : ''}</option>`).join('');
    if (dl.innerHTML !== html) dl.innerHTML = html;
  }
  function productPrice(name) {
    try {
      const key = String(name || '').trim().toLowerCase();
      const p = (typeof products !== 'undefined' && Array.isArray(products) ? products : []).find(x => x && String(x.name || '').trim().toLowerCase() === key);
      return p ? num(p.price) : 0;
    } catch (_) { return 0; }
  }

  function renderResult() {
    const box = $('invResult');
    if (!box) return;
    if (!lastPdf) { box.style.display = 'none'; box.innerHTML = ''; return; }
    const canShare = !!(navigator.canShare && (() => { try { return navigator.canShare({ files: [lastPdf.file] }); } catch (_) { return false; } })());
    box.style.display = '';
    box.innerHTML = `
      <div class="inv-result-title">✅ ${esc(lastPdf.kind)} <b>${esc(lastPdf.number)}</b> siap</div>
      ${lastPdf.warn ? `<div class="inv-result-warn">⚠️ ${esc(lastPdf.warn)}</div>` : ''}
      <div class="inv-result-actions">
        <button type="button" class="btn btn-sm btn-ghost" onclick="invoiceDownloadAgain()">⬇️ Download lagi</button>
        <button type="button" class="btn btn-sm btn-ghost" onclick="invoicePreview()">👁️ Lihat</button>
        ${canShare ? '<button type="button" class="btn btn-sm btn-ghost" onclick="invoiceShare()">📤 Bagikan</button>' : ''}
      </div>`;
  }
  function dropResult() {
    if (!lastPdf) return;
    const url = lastPdf.url;
    lastPdf = null;
    setTimeout(() => { try { URL.revokeObjectURL(url); } catch (_) {} }, 60000);
    renderResult();
  }
  function changed() { dropResult(); renderTotals(); saveDraft(); }

  // ---------- event form (dipasang sekali) ----------
  let wired = false;
  function wire() {
    if (wired) return;
    const tab = $('tab-invoice');
    if (!tab) return;
    wired = true;
    const field = { invDate: 'invoiceDate', invName: 'name', invPhone: 'phone', invAddress: 'address', invOrderDate: 'orderDate' };
    // Biaya tambahan / potongan opsional: id input -> field nominal, id checkbox -> [field aktif, id input]
    const extraAmount = { invPacking: 'packing', invShipping: 'shipping', invDiscount: 'discount' };
    const extraToggle = { invPackingOn: ['packingOn', 'invPacking'], invShippingOn: ['shippingOn', 'invShipping'], invDiscountOn: ['discountOn', 'invDiscount'] };
    tab.addEventListener('input', e => {
      const el = e.target;
      if (field[el.id]) { st[field[el.id]] = el.value; return changed(); }
      if (extraAmount[el.id]) {
        st[extraAmount[el.id]] = Math.min(num(el.value), MAX_TOTAL);
        return changed();
      }
      const row = el.closest('.inv-item');
      if (!row) return;
      const it = st.items[Number(row.dataset.i)];
      if (!it) return;
      if (el.classList.contains('inv-f-name')) it.name = el.value;
      else if (el.classList.contains('inv-f-price')) it.price = Math.min(num(el.value), MAX_TOTAL);
      else if (el.classList.contains('inv-f-qty')) it.qty = Math.min(Math.max(1, num(el.value) || 1), 9999);
      changed();
    });
    tab.addEventListener('change', e => {
      const el = e.target;
      if (extraToggle[el.id]) {
        const [key, inputId] = extraToggle[el.id];
        st[key] = el.checked;
        syncExtras();
        if (el.checked) { const inp = $(inputId); if (inp) inp.focus(); }
        return changed();
      }
      // Nama item dipilih dari daftar produk -> harga terisi otomatis (jika masih kosong)
      if (el.classList.contains('inv-f-name')) {
        const row = el.closest('.inv-item');
        const it = row && st.items[Number(row.dataset.i)];
        if (it && !it.price) {
          const p = productPrice(el.value);
          if (p) { it.price = p; const pi = row.querySelector('.inv-f-price'); if (pi) pi.value = fmt(p); changed(); }
        }
      }
      if (el.classList.contains('inv-f-qty')) el.value = Math.min(Math.max(1, num(el.value) || 1), 9999);
    });
    // Format angka ribuan saat selesai mengetik
    tab.addEventListener('focusout', e => {
      const el = e.target;
      if (el.classList.contains('inv-f-price') || extraAmount[el.id]) el.value = num(el.value) ? fmt(num(el.value)) : '';
    });
    tab.addEventListener('focusin', e => { if (e.target.classList.contains('inv-f-name')) fillProducts(); });
    tab.addEventListener('click', e => {
      const b = e.target.closest('[data-del]');
      if (!b) return;
      const k = Number(b.dataset.del);
      if (st.items.length <= 1) st.items = [blankItem()];
      else st.items.splice(k, 1);
      renderItems();
      changed();
    });
  }

  window.invoiceAddItem = function () {
    if (!isAdmin || !st) return;
    if (st.items.length >= 200) { showToast('Maksimal 200 item', '⚠️'); return; }
    st.items.push(blankItem());
    renderItems();
    changed();
    const rows = document.querySelectorAll('#invItems .inv-f-name');
    if (rows.length) rows[rows.length - 1].focus();
  };

  window.invoiceNew = function () {
    if (!isAdmin) return;
    const dirty = st && (st.name.trim() || st.items.some(i => String(i.name).trim() || i.price));
    if (dirty && !confirm('Kosongkan form dan mulai invoice baru?')) return;
    st = blank();
    dropResult();
    try { localStorage.removeItem(DRAFT_KEY); } catch (_) {}
    renderAll();
    const n = $('invName'); if (n) n.focus();
  };

  // ---------- validasi ----------
  function validate() {
    const fail = (msg, focusEl) => { showToast(msg, '⚠️'); if (focusEl) { focusEl.focus(); focusEl.classList.add('inv-invalid'); setTimeout(() => focusEl.classList.remove('inv-invalid'), 2500); } return null; };
    if (!st.name.trim()) return fail('Nama pelanggan wajib diisi', $('invName'));
    if (st.phone.trim()) {
      const d = st.phone.replace(/\D/g, '');
      if (!/^[+\d\s().-]+$/.test(st.phone.trim()) || d.length < 8 || d.length > 15) return fail('Nomor HP tidak valid', $('invPhone'));
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(st.invoiceDate)) return fail('Tanggal invoice belum diisi', $('invDate'));
    const rows = document.querySelectorAll('#invItems .inv-item');
    const items = [];
    for (let k = 0; k < st.items.length; k++) {
      const it = st.items[k];
      const name = it.name.trim();
      if (!name && !it.price) continue;                       // baris kosong diabaikan
      const row = rows[k];
      if (!name) return fail('Nama item no. ' + (k + 1) + ' belum diisi', row && row.querySelector('.inv-f-name'));
      if (!it.price) return fail('Harga "' + name + '" belum diisi', row && row.querySelector('.inv-f-price'));
      items.push({ name, price: num(it.price), qty: Math.max(1, num(it.qty) || 1) });
    }
    if (!items.length) return fail('Tambahkan minimal 1 item pesanan', document.querySelector('#invItems .inv-f-name'));
    if (st.packingOn && !num(st.packing)) return fail('Isi ongkos packing atau matikan pilihannya', $('invPacking'));
    if (st.shippingOn && !num(st.shipping)) return fail('Isi ongkos kirim atau matikan pilihannya', $('invShipping'));
    if (st.discountOn && !num(st.discount)) return fail('Isi nominal diskon atau matikan pilihannya', $('invDiscount'));
    const t = totals();
    if (t.discount >= t.gross) return fail('Diskon tidak boleh sama dengan atau melebihi ' + rp(t.gross), $('invDiscount'));
    if (t.total < 1) return fail('Total invoice masih Rp 0');
    if (t.total > MAX_TOTAL) return fail('Total terlalu besar (maks. ' + rp(MAX_TOTAL) + ')');
    return { items, ...t };
  }

  // ---------- nomor invoice ----------
  function localNumber() {
    const d = new Date();
    const day = d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate());
    let seq = 1;
    try {
      const s = JSON.parse(localStorage.getItem(LOCAL_SEQ_KEY) || 'null');
      if (s && s.day === day) seq = (Number(s.n) || 0) + 1;
      localStorage.setItem(LOCAL_SEQ_KEY, JSON.stringify({ day, n: seq }));
    } catch (_) {}
    return 'INV-' + day + '-' + pad(d.getHours()) + pad(d.getMinutes()) + '-' + pad(seq, 3);
  }
  // Nomor dipertahankan selama pelanggan sama (buat ulang PDF setelah koreksi = nomor sama).
  // Nama pelanggan berganti -> nomor baru.
  async function ensureNumber() {
    const who = st.name.trim().toLowerCase();
    if (st.number && st.numberFor === who) return { number: st.number };
    let number = '', warn = '';
    try {
      const r = await callApi('/api/invoice/next', {});
      if (r && r.ok && r.number) number = r.number;
    } catch (e) { console.warn('Nomor invoice dari server gagal:', e); }
    if (!number) { number = localNumber(); warn = 'Nomor invoice dibuat di HP ini (server belum mendukung / offline).'; }
    st.number = number; st.numberFor = who;
    saveDraft();
    const el = $('invNumber'); if (el) el.value = number;
    return { number, warn };
  }

  // ---------- PDF ----------
  const loadedScripts = {};
  function loadScript(url) {
    if (!loadedScripts[url]) {
      loadedScripts[url] = new Promise((resolve, reject) => {
        const s = document.createElement('script');
        if (url === JSPDF_URL) { s.integrity = JSPDF_SRI; s.crossOrigin = 'anonymous'; }
        s.src = url; s.async = true;
        s.onload = resolve;
        s.onerror = () => { delete loadedScripts[url]; reject(new Error('Gagal memuat pembuat PDF, cek koneksi internet')); };
        document.head.appendChild(s);
      });
    }
    return loadedScripts[url];
  }
  let logoCache;
  function loadLogo() {
    if (logoCache !== undefined) return Promise.resolve(logoCache);
    return new Promise(resolve => {
      const im = new Image();
      im.onload = () => {
        try {
          const c = document.createElement('canvas');
          const k = Math.min(1, 300 / Math.max(im.naturalWidth, im.naturalHeight));
          c.width = Math.max(1, Math.round(im.naturalWidth * k)); c.height = Math.max(1, Math.round(im.naturalHeight * k));
          c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
          logoCache = { data: c.toDataURL('image/png'), ratio: c.width / c.height };
        } catch (_) { logoCache = null; }
        resolve(logoCache);
      };
      im.onerror = () => { logoCache = null; resolve(null); };
      im.src = LOGO_URL;
    });
  }

  // Angka -> kata (Bahasa Indonesia) untuk baris "Terbilang" di kwitansi
  const SATUAN = ['', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'delapan', 'sembilan', 'sepuluh', 'sebelas'];
  function kata(n) {
    if (n < 12) return SATUAN[n];
    if (n < 20) return kata(n - 10) + ' belas';
    if (n < 100) return kata(Math.floor(n / 10)) + ' puluh ' + kata(n % 10);
    if (n < 200) return 'seratus ' + kata(n - 100);
    if (n < 1000) return kata(Math.floor(n / 100)) + ' ratus ' + kata(n % 100);
    if (n < 2000) return 'seribu ' + kata(n - 1000);
    if (n < 1e6) return kata(Math.floor(n / 1000)) + ' ribu ' + kata(n % 1000);
    if (n < 1e9) return kata(Math.floor(n / 1e6)) + ' juta ' + kata(n % 1e6);
    return kata(Math.floor(n / 1e9)) + ' miliar ' + kata(n % 1e9);
  }
  const terbilang = n => { const s = kata(Math.round(n || 0)).replace(/\s+/g, ' ').trim() || 'nol'; return s.charAt(0).toUpperCase() + s.slice(1) + ' rupiah'; };

  // Kode verifikasi kwitansi: 12 karakter dari SHA-256 (nomor|total|nama|tanggal bayar)
  async function verifyCode(text) {
    let hex = '';
    try {
      const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
      hex = [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
    } catch (_) {
      let h = 0x811c9dc5, h2 = 0x01000193;   // cadangan bila crypto.subtle tidak tersedia (bukan https)
      for (let i = 0; i < text.length; i++) { h = Math.imul(h ^ text.charCodeAt(i), 16777619) >>> 0; h2 = Math.imul(h2 + text.charCodeAt(i), 2654435761) >>> 0; }
      hex = h.toString(16).padStart(8, '0') + h2.toString(16).padStart(8, '0');
    }
    return hex.slice(0, 12).toUpperCase().match(/.{4}/g).join('-');
  }

  // opt (kwitansi): { receipt: true, ref: nomor invoice, paidDate: 'YYYY-MM-DD', signedAt: 'HH:mm', code }
  function drawPdf(v, number, qr, logo, opt) {
    opt = opt || {};
    const R = !!opt.receipt;
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ unit: 'mm', format: 'a4', compress: true });
    const W = 210, H = 297, M = 15, BOTTOM = H - 30;
    const BRAND = [212, 144, 10], DARK = [26, 21, 16], GRAY = [122, 110, 99], LINE = [232, 226, 218], SOFT = [250, 246, 238];
    const STAMP = [200, 32, 48];
    const color = c => doc.setTextColor(c[0], c[1], c[2]);
    const font = (style, size) => { doc.setFont('helvetica', style); doc.setFontSize(size); };
    let y = M;

    // --- kop: profil toko + judul invoice ---
    let hx = M;
    if (logo) {
      // Logo JajanYuk berwarna putih -> diberi latar kotak warna brand supaya terlihat
      const box = 22, pad = 2.5, maxW = box - 2 * pad;
      let w = maxW, h = maxW / logo.ratio;
      if (h > maxW) { h = maxW; w = maxW * logo.ratio; }
      doc.setFillColor(BRAND[0], BRAND[1], BRAND[2]);
      doc.roundedRect(M, y, box, box, 4, 4, 'F');
      doc.addImage(logo.data, 'PNG', M + (box - w) / 2, y + (box - h) / 2, w, h);
      hx = M + box + 5;
    }
    font('bold', 16); color(DARK); doc.text(PROFILE.name, hx, y + 6);
    font('normal', 9); color(GRAY);
    doc.text(PROFILE.address, hx, y + 11.5);
    doc.text('WhatsApp : ' + PROFILE.wa, hx, y + 16);
    doc.text('Instagram : ' + PROFILE.ig, hx, y + 20.5);
    font('bold', 24); color(BRAND); doc.text(R ? 'KWITANSI' : 'INVOICE', W - M, y + 8, { align: 'right' });
    font('normal', 9); color(GRAY);
    const lx = W - M - (R ? 62 : 52);   // nomor kwitansi lebih panjang -> label digeser ke kiri
    doc.text(R ? 'No. Kwitansi' : 'No. Invoice', lx, y + 15); doc.text(R ? 'Tgl. Bayar' : 'Tanggal', lx, y + 20.5);
    font('bold', 9); color(DARK);
    doc.text(number, W - M, y + 15, { align: 'right' });
    doc.text(tgl(R ? opt.paidDate : st.invoiceDate), W - M, y + 20.5, { align: 'right' });
    y += 27;
    doc.setDrawColor(BRAND[0], BRAND[1], BRAND[2]); doc.setLineWidth(0.8); doc.line(M, y, W - M, y);
    y += 6;

    // --- detail pelanggan ---
    const valX = M + 40, valW = W - M - 4 - valX;
    font('normal', 10);
    const addr = doc.splitTextToSize(pdfText(st.address) || '-', valW);
    const rows = R ? [
      ['Telah terima dari', [pdfText(st.name) || '-'], true],
      ['No. HP', [pdfText(st.phone) || '-']],
      ['Uang sejumlah', [rp(v.total)], true],
      ['Terbilang', doc.splitTextToSize(terbilang(v.total), valW)],
      ['Untuk pembayaran', doc.splitTextToSize('Pesanan sesuai invoice ' + opt.ref + ' (tanggal pesanan ' + tgl(st.orderDate) + ')', valW)]
    ] : [
      ['Nama', [pdfText(st.name) || '-'], true],
      ['No. HP', [pdfText(st.phone) || '-']],
      ['Alamat Pengiriman', addr],
      ['Tanggal Pesanan', [tgl(st.orderDate)]]
    ];
    const LH = 5;
    const boxH = 10 + rows.reduce((t, r) => t + r[1].length * LH + 1.5, 0);
    doc.setFillColor(SOFT[0], SOFT[1], SOFT[2]); doc.setDrawColor(LINE[0], LINE[1], LINE[2]); doc.setLineWidth(0.3);
    doc.roundedRect(M, y, W - 2 * M, boxH, 2, 2, 'FD');
    font('bold', 8); color(BRAND); doc.text(R ? 'DETAIL PEMBAYARAN' : 'DETAIL PELANGGAN', M + 4, y + 5.5);
    let ry = y + 11;
    rows.forEach(([label, lines, bold]) => {
      font('normal', 9); color(GRAY); doc.text(label, M + 4, ry);
      font(bold ? 'bold' : 'normal', 10); color(DARK); doc.text(lines, valX, ry);
      ry += lines.length * LH + 1.5;
    });
    y += boxH + 7;

    // --- tabel pesanan ---
    const cols = [
      { t: 'No', w: 10, a: 'center' }, { t: 'Nama Item', w: 82, a: 'left' }, { t: 'Harga', w: 32, a: 'right' },
      { t: 'Jml', w: 16, a: 'center' }, { t: 'Subtotal', w: 40, a: 'right' }
    ];
    const colX = []; cols.reduce((x, c) => { colX.push(x); return x + c.w; }, M);
    const cellX = (k) => cols[k].a === 'right' ? colX[k] + cols[k].w - 3 : cols[k].a === 'center' ? colX[k] + cols[k].w / 2 : colX[k] + 3;
    const header = () => {
      doc.setFillColor(BRAND[0], BRAND[1], BRAND[2]); doc.rect(M, y, W - 2 * M, 8, 'F');
      font('bold', 9); doc.setTextColor(255, 255, 255);
      cols.forEach((c, k) => doc.text(c.t, cellX(k), y + 5.4, { align: c.a }));
      y += 8;
    };
    font('bold', 8); color(BRAND); doc.text('DETAIL PESANAN', M, y); y += 3;
    header();
    v.items.forEach((it, k) => {
      font('normal', 9.5);
      const nameLines = doc.splitTextToSize(pdfText(it.name) || '-', cols[1].w - 6);
      const rh = Math.max(7.5, nameLines.length * 4.4 + 3.2);
      if (y + rh > BOTTOM) { doc.addPage(); y = M; header(); font('normal', 9.5); }
      if (k % 2 === 1) { doc.setFillColor(SOFT[0], SOFT[1], SOFT[2]); doc.rect(M, y, W - 2 * M, rh, 'F'); }
      color(DARK);
      const ty = y + 4.9;
      doc.text(String(k + 1), cellX(0), ty, { align: 'center' });
      doc.text(nameLines, cellX(1), ty);
      doc.text(rp(it.price), cellX(2), ty, { align: 'right' });
      doc.text(String(it.qty), cellX(3), ty, { align: 'center' });
      font('bold', 9.5); doc.text(rp(it.price * it.qty), cellX(4), ty, { align: 'right' });
      y += rh;
      doc.setDrawColor(LINE[0], LINE[1], LINE[2]); doc.setLineWidth(0.2); doc.line(M, y, W - M, y);
    });

    // --- ringkasan biaya ---
    const sums = [['Subtotal', v.subtotal]];
    if (st.packingOn) sums.push(['Ongkos Packing', v.packing]);
    if (st.shippingOn) sums.push(['Ongkos Kirim', v.shipping]);
    if (st.discountOn) sums.push(['Diskon', v.discount, true]);
    const sumH = sums.length * 6.5 + 13;
    if (y + 4 + sumH > BOTTOM) { doc.addPage(); y = M; }
    y += 4;
    const sx = W - M - 85;
    sums.forEach(([label, val, minus]) => {
      font('normal', 9.5); color(GRAY); doc.text(label, sx + 3, y + 4.5);
      font('normal', 9.5); color(DARK); doc.text((minus ? '- ' : '') + rp(val), W - M - 3, y + 4.5, { align: 'right' });
      y += 6.5;
    });
    y += 1;
    doc.setFillColor(BRAND[0], BRAND[1], BRAND[2]); doc.roundedRect(sx, y, 85, 10, 1.5, 1.5, 'F');
    font('bold', 11); doc.setTextColor(255, 255, 255);
    doc.text(R ? 'TOTAL DIBAYAR' : 'TOTAL', sx + 4, y + 6.7);
    doc.text(rp(v.total), W - M - 4, y + 6.7, { align: 'right' });
    y += 10 + 8;

    if (R) {
      // --- cap LUNAS (kiri) + tanda tangan digital JajanYuk (kanan) ---
      const secH = 62;
      if (y + secH > BOTTOM) { doc.addPage(); y = M; }
      drawStamp(doc, M + 42, y + 27, opt.paidDate, STAMP);
      const cx = W - M - 36;
      font('normal', 9.5); color(DARK); doc.text('Hormat kami,', cx, y + 4, { align: 'center' });
      drawSignature(doc, cx - 22, y + 19, BRAND);
      doc.setDrawColor(DARK[0], DARK[1], DARK[2]); doc.setLineWidth(0.3); doc.line(cx - 30, y + 29, cx + 30, y + 29);
      font('bold', 10); color(DARK); doc.text(PROFILE.name, cx, y + 34, { align: 'center' });
      // label tanda digital
      const by = y + 38, bwid = 70, bh = 22, bx0 = cx - bwid / 2;
      doc.setDrawColor(BRAND[0], BRAND[1], BRAND[2]); doc.setFillColor(SOFT[0], SOFT[1], SOFT[2]); doc.setLineWidth(0.4);
      doc.roundedRect(bx0, by, bwid, bh, 2, 2, 'FD');
      let tx = bx0 + 3;
      if (logo) {
        doc.setFillColor(BRAND[0], BRAND[1], BRAND[2]); doc.roundedRect(bx0 + 2.5, by + 4, 14, 14, 2, 2, 'F');
        let lw = 11, lh = 11 / logo.ratio; if (lh > 11) { lh = 11; lw = 11 * logo.ratio; }
        doc.addImage(logo.data, 'PNG', bx0 + 2.5 + (14 - lw) / 2, by + 4 + (14 - lh) / 2, lw, lh);
        tx = bx0 + 19.5;
      }
      font('bold', 7); color(BRAND); doc.text('DITANDATANGANI SECARA DIGITAL', tx, by + 5.5);
      font('normal', 7.5); color(DARK);
      doc.text('oleh ' + PROFILE.name, tx, by + 10);
      doc.text(tgl(opt.paidDate) + ', ' + opt.signedAt, tx, by + 14);
      font('bold', 7.5); doc.text('Kode: ' + opt.code, tx, by + 18.5);
      y += secH + 4;
    } else {
    // --- QRIS pembayaran ---
    const qrBoxH = qr ? 84 : 26;
    if (y + qrBoxH > BOTTOM) { doc.addPage(); y = M; }
    const bw = 92, bx = (W - bw) / 2;
    doc.setDrawColor(LINE[0], LINE[1], LINE[2]); doc.setLineWidth(0.4); doc.setFillColor(255, 255, 255);
    doc.roundedRect(bx, y, bw, qrBoxH, 3, 3, 'FD');
    if (qr) {
      font('bold', 11); color(DARK); doc.text('Scan QRIS untuk Membayar', W / 2, y + 8, { align: 'center' });
      doc.addImage(qr, 'PNG', (W - 56) / 2, y + 11, 56, 56);
      font('bold', 13); color(BRAND); doc.text(rp(v.total), W / 2, y + 74, { align: 'center' });
      font('normal', 8); color(GRAY); doc.text('Nominal sudah terisi otomatis saat QR di-scan', W / 2, y + 79.5, { align: 'center' });
    } else {
      font('bold', 10); color(DARK); doc.text('Pembayaran', W / 2, y + 8, { align: 'center' });
      font('normal', 9); color(GRAY);
      doc.text('Silakan hubungi WhatsApp ' + PROFILE.wa + ' untuk info pembayaran.', W / 2, y + 15, { align: 'center' });
    }
    y += qrBoxH + 7;
    }
    if (y + 6 <= BOTTOM + 8) { font('italic', 9.5); color(GRAY); doc.text('Terima kasih telah berbelanja di ' + PROFILE.name + '!', W / 2, y, { align: 'center' }); }

    // --- tulisan transparan + nomor halaman di setiap halaman ---
    const pages = doc.getNumberOfPages();
    for (let i = 1; i <= pages; i++) {
      doc.setPage(i);
      let faded = false;
      try { doc.setGState(new doc.GState({ opacity: 0.12 })); faded = true; } catch (_) {}
      font('bold', 30);
      if (faded) color(BRAND); else doc.setTextColor(240, 228, 205);
      doc.text(WATERMARK, W / 2, H - 13, { align: 'center' });
      if (faded) { try { doc.setGState(new doc.GState({ opacity: 1 })); } catch (_) {} }
      font('normal', 7.5); color(GRAY);
      doc.text(number, M, H - 5);
      doc.text('Halaman ' + i + ' dari ' + pages, W - M, H - 5, { align: 'right' });
    }
    const kind = R ? 'Kwitansi ' : 'Invoice ';
    doc.setProperties({ title: kind + number, subject: kind + PROFILE.name, author: PROFILE.name, creator: PROFILE.name });
    return doc.output('blob');
  }

  // Titik (dx, dy) diputar berlawanan jarum jam sebesar a derajat (koordinat PDF: y ke bawah)
  function rot(dx, dy, a) {
    const r = a * Math.PI / 180, c = Math.cos(r), s = Math.sin(r);
    return [dx * c + dy * s, -dx * s + dy * c];
  }
  function rotRect(doc, cx, cy, w, h, a) {
    const pts = [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]].map(p => rot(p[0], p[1], a));
    const segs = pts.slice(1).map((p, i) => [p[0] - pts[i][0], p[1] - pts[i][1]]);
    doc.lines(segs, cx + pts[0][0], cy + pts[0][1], [1, 1], 'S', true);
  }
  function rotText(doc, str, cx, cy, baseline, a) {
    const tw = doc.getTextWidth(str);
    const p = rot(-tw / 2, baseline, a);
    doc.text(str, cx + p[0], cy + p[1], { angle: a });
  }
  // Cap "LUNAS" miring, bingkai ganda, sedikit transparan seperti cap tinta
  function drawStamp(doc, cx, cy, paidDate, C) {
    const a = 12;
    let faded = false;
    try { doc.setGState(new doc.GState({ opacity: 0.85 })); faded = true; } catch (_) {}
    doc.setDrawColor(C[0], C[1], C[2]); doc.setTextColor(C[0], C[1], C[2]);
    doc.setLineWidth(1.2); rotRect(doc, cx, cy, 66, 30, a);
    doc.setLineWidth(0.4); rotRect(doc, cx, cy, 61, 25, a);
    doc.setFont('helvetica', 'bold'); doc.setFontSize(30); rotText(doc, 'LUNAS', cx, cy, 3, a);
    doc.setFontSize(7.5);
    rotText(doc, PROFILE.name.toUpperCase(), cx, cy, -7.5, a);
    rotText(doc, 'PAID - ' + tgl(paidDate).toUpperCase(), cx, cy, 9.5, a);
    if (faded) { try { doc.setGState(new doc.GState({ opacity: 1 })); } catch (_) {} }
  }
  // Goresan paraf JajanYuk (kurva bezier), titik awal (x, y)
  function drawSignature(doc, x, y, C) {
    doc.setDrawColor(C[0], C[1], C[2]); doc.setLineWidth(0.7);
    doc.lines([
      [2, -9, 7, -12, 6, -4],          // batang J naik
      [-1, 6, -6, 9, -8, 5],           // lengkung bawah J
      [-1.5, -3, 4, -4, 9, -3],        // ayunan ke kanan
      [3, 1, 2, -5, 5, -5],            // lengkung a
      [2, 0, 1, 4, 3, 4],
      [2, 0, 3, -6, 6, -6],            // lengkung y
      [2, 0, 1, 5, 3, 5],
      [3, 0, 6, -5, 10, -4],           // ekor
      [4, 1, 8, 2, 12, 1]
    ], x, y, [1, 1], 'S', false);
    doc.setLineWidth(0.45);
    doc.lines([[10, -1.5, 26, -1, 40, -3]], x + 2, y + 4, [1, 1], 'S', false);   // garis bawah paraf
  }

  function saveBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename; a.rel = 'noopener';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  }

  let busy = false;
  // receipt=false -> invoice (dengan QRIS); receipt=true -> kwitansi LUNAS (cap + tanda tangan digital)
  async function makePdf(receipt) {
    if (!isAdmin || !st || busy) return;
    const v = validate();
    if (!v) return;
    busy = true;
    const btn = $(receipt ? 'invReceiptBtn' : 'invPdfBtn');
    const label = btn ? btn.innerHTML : '';
    if (btn) { btn.disabled = true; btn.innerHTML = receipt ? '⏳ Membuat kwitansi...' : '⏳ Membuat PDF...'; }
    try {
      const [n] = await Promise.all([ensureNumber(), loadScript(JSPDF_URL)]);
      let qr = null, qrWarn = '', opt = null, number = n.number;
      if (receipt) {
        // Nomor kwitansi mengikuti nomor invoice: INV-20261216-0930-001 -> KWT-20261216-0930-001
        number = 'KWT-' + n.number.replace(/^INV-/, '');
        const now = new Date();
        const paidDate = ymd(now);
        opt = { receipt: true, ref: n.number, paidDate, signedAt: pad(now.getHours()) + ':' + pad(now.getMinutes()),
                code: await verifyCode([number, v.total, st.name.trim(), paidDate].join('|')) };
      } else {
        try {
          if (!window.__qrisDyn || !window.__qrisDyn.dynamicQrFor) throw new Error('modul QRIS belum siap');
          qr = await window.__qrisDyn.dynamicQrFor(v.total);
        } catch (e) { qrWarn = 'QRIS tidak dicantumkan: ' + (e.message || e); }
      }
      const logo = await loadLogo();
      const blob = drawPdf(v, number, qr, logo, opt);
      const filename = (number + ' ' + pdfText(st.name).replace(/[^A-Za-z0-9 _-]/g, '').trim().slice(0, 40)).trim() + '.pdf';
      dropResult();
      lastPdf = { blob, url: URL.createObjectURL(blob), filename, number, kind: receipt ? 'Kwitansi' : 'Invoice',
                  file: new File([blob], filename, { type: 'application/pdf' }),
                  warn: [n.warn, qrWarn].filter(Boolean).join(' ') };
      saveBlob(blob, lastPdf.filename);
      renderResult();
      if (receipt) showToast('Kwitansi LUNAS berhasil dibuat', '🧾');
      else showToast(qr ? 'Invoice PDF berhasil dibuat' : 'PDF dibuat tanpa QRIS', qr ? '📄' : '⚠️');
    } catch (e) {
      console.error('Buat PDF gagal:', e);
      showToast('Gagal membuat PDF: ' + (e.message || e), '❌');
    } finally {
      busy = false;
      if (btn) { btn.disabled = false; btn.innerHTML = label; }
    }
  }
  window.invoiceDownload = () => makePdf(false);
  window.invoiceReceipt = () => makePdf(true);
  window.invoiceDownloadAgain = function () { if (lastPdf) saveBlob(lastPdf.blob, lastPdf.filename); };
  window.invoicePreview = function () {
    if (!lastPdf) return;
    const w = window.open(lastPdf.url, '_blank');
    if (!w) saveBlob(lastPdf.blob, lastPdf.filename);
  };
  window.invoiceShare = async function () {
    if (!lastPdf) return;
    try {
      await navigator.share({ files: [lastPdf.file], title: lastPdf.kind + ' ' + lastPdf.number, text: lastPdf.kind + ' ' + lastPdf.number + ' - ' + PROFILE.name });
    } catch (e) {
      if (e && e.name === 'AbortError') return;
      showToast('Tidak bisa membagikan, file di-download saja', '⚠️');
      saveBlob(lastPdf.blob, lastPdf.filename);
    }
  };

  // ---------- sisipkan tab ke switchTab ----------
  const baseSwitchTab = window.switchTab;
  window.switchTab = function (name) {
    if (name === 'invoice' && !isAdmin) {
      showToast('Login sebagai Admin untuk akses tab ini', '🔒');
      return;
    }
    baseSwitchTab.apply(this, arguments);
    if (name === 'invoice') {
      const navEl = $('navInvoice');
      if (navEl) { navEl.classList.add('active'); navEl.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' }); }
      wire();
      renderAll();
      if (typeof startProductsListener === 'function') { try { startProductsListener(); } catch (_) {} }
    }
  };

  window.__invoice = { totals: () => totals(), state: () => st, pdfText, validate: () => validate(), localNumber, terbilang, verifyCode, drawPdf: (...a) => drawPdf(...a) };
})();

// ============================================================
// NAMA & LOKASI UTB: karakter < > " ` \ ${ ditolak server (anti XSS). Dicek di sini sejak nama /
// lokasi diisi, supaya pembeli langsung dapat pesan yang jelas, bukan "Gagal pilih item" saat memilih.
// ============================================================
(function () {
  const BAD = /[<>"`\\]|\$\{/;
  const MSG = 'tidak boleh berisi karakter < > " ` \\ atau ${';
  const orig = window.utbSetName;
  if (typeof orig !== 'function') return;
  window.utbSetName = function () {
    const el = document.getElementById('utbNameInput');
    if (el && BAD.test(el.value)) { showToast('Nama ' + MSG, '⚠️'); el.focus(); return; }
    // Lokasi ditanyakan lewat prompt() di dalam fungsi asli: ulangi pertanyaan bila isinya ditolak
    const realPrompt = window.prompt;
    window.prompt = function (msg, def) {
      for (;;) {
        const v = realPrompt.call(window, msg, def);
        if (v === null || !BAD.test(v)) return v;
        window.alert('Lokasi ' + MSG);
      }
    };
    try { return orig.apply(this, arguments); }
    finally { window.prompt = realPrompt; }
  };
})();

// ============================================================
// UPDATE OTOMATIS: pengguna yang masih membuka versi lama ikut ter-update
// Versi = angka di "script.js?v=..." pada index.html (dinaikkan setiap deploy).
// Berkala (dan saat aplikasi dibuka lagi) index.html terbaru dicek langsung ke server (tanpa cache).
// Ada versi lebih baru -> banner "Muat ulang". Kembali ke aplikasi setelah > 5 menit ditinggal
// -> dimuat ulang otomatis (data tersimpan di server, jadi aman).
// ============================================================
(function () {
  const FIRST_MS = 15 * 1000;          // cek pertama setelah halaman dibuka
  const CHECK_MS = 5 * 60 * 1000;      // cek berkala selama halaman terlihat
  const AWAY_MS = 5 * 60 * 1000;       // ditinggal selama ini -> boleh muat ulang otomatis
  const SNOOZE_MS = 30 * 60 * 1000;    // "nanti" -> banner disembunyikan 30 menit
  const RETRY_KEY = 'jajanyuk_update_try';

  const verOf = s => { const m = /script\.js\?v=([\w.-]+)/.exec(s || ''); return m ? m[1] : null; };
  // "20261123-2" vs "20261120-3": bandingkan per kelompok angka
  const newer = (a, b) => {
    const x = String(a).split(/\D+/).filter(Boolean).map(Number), y = String(b).split(/\D+/).filter(Boolean).map(Number);
    for (let i = 0; i < Math.max(x.length, y.length); i++) { const d = (x[i] || 0) - (y[i] || 0); if (d) return d > 0; }
    return false;
  };
  const el = document.querySelector('script[src*="script.js?v="]');
  const current = el ? verOf(el.getAttribute('src')) : null;
  if (!current) return;

  // Bersihkan penanda muat ulang (?_v=) dari alamat
  try {
    const u = new URL(location.href);
    if (u.searchParams.has('_v')) { u.searchParams.delete('_v'); history.replaceState(history.state, '', u.pathname + u.search + u.hash); }
  } catch (_) {}

  let latest = null, checking = null, lastCheck = 0, hiddenAt = 0, snoozeUntil = 0;

  function check() {
    if (checking) return checking;
    if (navigator.onLine === false) return Promise.resolve(latest);
    lastCheck = Date.now();
    checking = fetch(location.pathname + '?_vc=' + Date.now(), { cache: 'no-store' })
      .then(r => r.ok ? r.text() : '')
      .then(html => {
        const v = verOf(html);
        if (v && newer(v, current)) { latest = v; showBanner(); }
        return latest;
      })
      .catch(() => latest)
      .finally(() => { checking = null; });
    return checking;
  }

  // Muat ulang dengan alamat baru (?_v=versi) supaya index.html tidak diambil dari cache browser/CDN
  function reloadTo(v, manual) {
    try {
      const t = JSON.parse(sessionStorage.getItem(RETRY_KEY) || 'null');
      // CDN kadang masih memberi versi lama beberapa menit: jangan muat ulang otomatis berulang-ulang
      if (!manual && t && t.v === v && Date.now() - t.at < 10 * 60 * 1000) return false;
      sessionStorage.setItem(RETRY_KEY, JSON.stringify({ v, at: Date.now() }));
    } catch (_) {}
    const u = new URL(location.href);
    u.searchParams.set('_v', v);
    location.replace(u.toString());
    return true;
  }

  function busyTyping() {
    const a = document.activeElement;
    return !!(a && (/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) || a.isContentEditable));
  }

  function showBanner() {
    if (Date.now() < snoozeUntil) return;
    let b = document.getElementById('appUpdateBar');
    if (!b) {
      b = document.createElement('div');
      b.id = 'appUpdateBar';
      b.className = 'app-update-bar';
      b.setAttribute('role', 'status');
      b.innerHTML = '<span class="app-update-text">🔄 Versi baru JajanYuk tersedia</span>' +
        '<button type="button" class="app-update-go" data-upd="go">Muat ulang</button>' +
        '<button type="button" class="app-update-x" data-upd="later" aria-label="Nanti saja">✕</button>';
      b.addEventListener('click', e => {
        const t = e.target.closest('[data-upd]');
        if (!t) return;
        if (t.dataset.upd === 'go') { t.disabled = true; t.textContent = 'Memuat…'; reloadTo(latest, true); }
        else { snoozeUntil = Date.now() + SNOOZE_MS; b.remove(); }
      });
      document.body.appendChild(b);
    }
  }

  async function onVisible() {
    const away = hiddenAt ? Date.now() - hiddenAt : 0;
    hiddenAt = 0;
    if (!latest && Date.now() - lastCheck > 60 * 1000) await check();
    if (latest && away >= AWAY_MS && !busyTyping()) reloadTo(latest, false);
  }

  setTimeout(check, FIRST_MS);
  setInterval(() => { if (!document.hidden) check(); }, CHECK_MS);
  document.addEventListener('visibilitychange', () => { if (document.hidden) hiddenAt = Date.now(); else onVisible(); });
  window.addEventListener('online', () => check());
  // Halaman dipulihkan dari bfcache (tombol kembali / buka ulang tab) -> cek versi
  window.addEventListener('pageshow', e => { if (e.persisted) check(); });

  window.__appUpdate = { check, current, latest: () => latest, newer, _away: ms => { hiddenAt = Date.now() - ms; return onVisible(); } };
})();
