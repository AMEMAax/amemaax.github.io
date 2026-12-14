// Aggregate in memory for this document. No network, cookies or storage.
const totals = {pdf_download_click:0,pdf_open_click:0,store_click:0};
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href]');
 if(!a)return;
 const action=a.hostname==='apps.apple.com'?'store_click':a.origin===location.origin&&a.pathname.endsWith('.pdf')?(a.hasAttribute('download')?'pdf_download_click':'pdf_open_click'):null;
 if(!action)return;
 totals[action]++;
 document.dispatchEvent(new CustomEvent('sheet-count',{detail:{action,total:totals[action]}}));
});
