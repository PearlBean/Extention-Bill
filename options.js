function restore_options() {
  chrome.storage.sync.get(null, function(items) {
    if (chrome.runtime.lastError) {
      console.error("Lỗi khi lấy dữ liệu:", chrome.runtime.lastError.message);
      return;
    }
    function formatDate(dateString) {
      if (!dateString || dateString === "N/A") {
        return "N/A";
      }
      const date = new Date(dateString);
      if (isNaN(date.getTime())) {
        return "N/A";
      }
      let day = ('0' + date.getDate()).slice(-2);
      let month = ('0' + (date.getMonth() + 1)).slice(-2);
      let year = date.getFullYear();
      return `${day}/${month}/${year}`;
    }
    document.getElementById("dayAfter").innerHTML = formatDate(items.DateTo);
    document.getElementById("dayBefore").innerHTML = formatDate(items.DateFrom);
    document.getElementById("electricUsed").innerHTML = items.Power || "N/A";
    document.getElementById("unitPrice").innerHTML = items.UnitPrice || "N/A";
    document.getElementById("electricPrire").innerHTML = items.Result || "N/A";
    document.getElementById("sumPriceBill").innerHTML = items.SumPriceBill || "N/A";
    document.getElementById("name").innerHTML = items.Name || "N/A";
  });
}

document.addEventListener('DOMContentLoaded', restore_options);