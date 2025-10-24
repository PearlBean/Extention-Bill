chrome.runtime.onMessage.addListener(function(request, sender, sendResponse) {
  if (request.action === "getSource") {
    const extractData = (str, pat) => {
        const match = str.match(pat);
        return match ? match[1] : null; 
    };
    const source = request.source;
    const name = extractData(source, /<div\s*class="tenant-name">(.+?)<\/div>/);
    const dateFrom = extractData(source, /<span\s*class="date from">(.+?)<\/span>/);
    const dateTo = extractData(source, /<span\s*class="date to">(.+?)<\/span>/);
    const result = extractData(source, /<span\s*class="result">(.+?)<\/span>/);
    const power = extractData(source, /<td\s*class="power">(\S+)<\/td>/);
    const unitPrice = extractData(source, /<td\s*class="unit-price">(\S+)<\/td>/);
    chrome.storage.sync.set({
        'UnitPrice': unitPrice,
        'Power': power,
        'Result': result,
        'DateFrom': dateFrom,
        'DateTo': dateTo,
        'SumPriceBill': result,
        'Name': name
    }, function() {
        if (chrome.runtime.lastError) {
            console.error('Lỗi khi lưu dữ liệu:', chrome.runtime.lastError.message);
            const message = document.querySelector('#message');
            if(message) message.innerText = 'Đã xảy ra lỗi khi lưu dữ liệu.';
            return;
        }
        console.log('Dữ liệu đã được lưu thành công.');
        const optionsUrl = chrome.runtime.getURL('index.html');
        chrome.tabs.create({ 'url': optionsUrl });
    });
  }
  return true;
});

function onWindowLoad() {
  const message = document.querySelector('#message');

  chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
    const activeTab = tabs[0];
    if (activeTab && activeTab.id) {
        chrome.scripting.executeScript({
            target: { tabId: activeTab.id },
            files: ["getPagesSource.js"]
        }, function() {
            if (chrome.runtime.lastError) {
                if(message) message.innerText = 'Lỗi: Không thể chạy trên trang này. Hãy thử trên trang web của Daikin/Homyland.';
                console.error('Lỗi khi inject script: ' + chrome.runtime.lastError.message);
            }
        });
    } else {
        if(message) message.innerText = 'Lỗi: Không tìm thấy tab hoạt động.';
    }
  });
}

window.onload = onWindowLoad;