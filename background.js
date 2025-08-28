chrome.storage.sync.get({autoCheck:true}, ({autoCheck})=>{
  if(!autoCheck) return;
  chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab)=>{
    if(changeInfo.status === 'complete' && tab.url?.startsWith('http')){
      fetch(`https://YOUR-API/check?url=${encodeURIComponent(tab.url)}`)
        .then(r=>r.json()).then(data=>{
          if(data.label === 'phishing'){
            chrome.tabs.sendMessage(tabId, {type:'PHISH', data});
          }
        }).catch(()=>{/* fallback */});
    }
  });
});
