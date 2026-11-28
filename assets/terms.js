/* Bảng thuật ngữ dùng chung và tooltip khi bấm vào thuật ngữ.
   Dùng ở trang bài (nạp sau app.js) và trang chủ (generate.mjs tự gắn thuật ngữ vào mô tả bài).
   Đánh dấu một thuật ngữ: <button type="button" class="term" data-term="tls">TLS</button>.
   Chỉ gắn cho lần nhắc đầu tiên của thuật ngữ mà trang đó không giảng sâu; lời giải thích một hai câu,
   đủ để đọc tiếp, mỗi thuật ngữ chỉ có một lời giải thích cho cả khoá.
   Phần đầu tệp giữ thuần (không chạm DOM) vì generate.mjs require tệp này để lấy bảng thuật ngữ. */
(function (root) {
  var GLOSSARY = {
    'ip': { label: 'IP', tip: 'Protocol đưa packet qua nhiều mạng tới máy nhận. Mỗi máy trên mạng có một địa chỉ IP dạng số, kiểu 57.144.64.1, và packet ghi địa chỉ IP nơi gửi và nơi nhận.' },
    'tcp-ip': { label: 'TCP/IP', tip: 'Bộ protocol mà Internet đang chạy, đặt tên theo hai protocol chính của nó là TCP và IP.' },
    'nic': { label: 'NIC', tip: 'Network interface card, tấm card cắm vào máy để nối máy với mạng.' },
    'mac': { label: 'MAC', tip: 'Địa chỉ riêng của một card mạng (NIC), viết thành sáu cặp số hex. Chỉ dùng để gửi dữ liệu tới thiết bị ngay kế bên trong cùng một mạng.' },
    'tls': { label: 'TLS', tip: 'Layer encrypt của HTTPS: kiểm tra server bên kia có phải server của trang bạn muốn vào không, rồi encrypt dữ liệu để người đứng giữa đường không đọc được.' },
    'ssl': { label: 'SSL', tip: 'Tên đời trước của TLS. Nhiều người vẫn gọi certificate của HTTPS là SSL certificate.' },
    'http': { label: 'HTTP', tip: 'Protocol mà browser và server dùng để gửi request và trả response. Controller Spring Boot của bạn nhận request theo protocol này.' },
    'https': { label: 'HTTPS', tip: 'HTTP chạy bên trong layer encrypt TLS. Địa chỉ bắt đầu bằng https:// thì dữ liệu đi trên đường đã được encrypt.' },
    'dns': { label: 'DNS', tip: 'Hệ thống đổi domain như facebook.com thành địa chỉ IP. Máy bạn hỏi một server DNS rồi mới biết gửi dữ liệu tới đâu.' },
    'root-server': { label: 'root server', tip: 'Server DNS ở cấp trên cùng, gọi tắt là root. Root không giữ địa chỉ của từng domain mà chỉ biết server nào giữ từng phần đuôi như com hay vn.' },
    'tcp': { label: 'TCP', tip: 'Protocol chở dữ liệu giữa hai chương trình. TCP cắt dữ liệu thành từng phần gọi là segment, mỗi segment đi trong một packet, rồi đánh số, gửi lại segment bị mất và ráp lại theo thứ tự ở đầu kia.' },
    'udp': { label: 'UDP', tip: 'Protocol chở dữ liệu gọn hơn TCP: không mở kết nối trước, packet nào mất thì thôi, hợp với những câu hỏi đáp ngắn như DNS.' },
    'port': { label: 'port', tip: 'Con số chọn chương trình nào trên máy nhận dữ liệu, ví dụ 443 cho HTTPS, 8080 cho app Spring Boot chạy thử trên máy.' },
    'router': { label: 'router', tip: 'Thiết bị nối các mạng với nhau. Nó đọc địa chỉ IP của packet rồi chuyển packet sang mạng gần đích hơn.' },
    'ethernet': { label: 'Ethernet', tip: 'Chuẩn nối mạng bằng dây cáp, dùng trong hầu hết mạng có dây ở nhà và văn phòng.' },
    'hex': { label: 'hex', tip: 'Cách viết số theo cơ số 16, dùng chữ số 0 tới 9 và chữ a tới f, viết hoa hay thường đều được. Hai ký tự hex là một byte.' },
    'vpn': { label: 'VPN', tip: 'Kết nối đã encrypt đưa máy bạn vào một mạng ở xa, kiểu mạng công ty, như thể máy đang nằm trong mạng đó.' },
    'modem': { label: 'modem', tip: 'Thiết bị nhà mạng lắp ở nhà, nối mạng trong nhà ra đường truyền của nhà mạng.' },
    'bgp': { label: 'BGP', tip: 'Protocol các nhà mạng dùng để báo cho nhau đường đi tới các dải địa chỉ IP trên Internet.' },
    'data-center': { label: 'data center', tip: 'Toà nhà chuyên đặt server, có sẵn điện dự phòng, máy làm mát và đường mạng lớn nối ra Internet.' },
    'wireshark': { label: 'Wireshark', tip: 'Chương trình bắt lại các packet đi qua card mạng (NIC) rồi bóc từng layer ra cho người đọc.' },
    'load-balancer': { label: 'load balancer', tip: 'Thiết bị hay chương trình đứng trước nhiều server, chia request cho chúng và bỏ qua server đang chết.' },
    'itu-t': { label: 'ITU-T', tip: 'Bộ phận soạn chuẩn viễn thông của Liên minh Viễn thông Quốc tế (ITU), một cơ quan của Liên Hợp Quốc.' },
    'reverse-proxy': { label: 'reverse proxy', tip: 'Chương trình đứng trước app, nhận request từ ngoài thay cho app rồi chuyển vào trong, kiểu Nginx.' },
    'firewall': { label: 'firewall', tip: 'Bộ lọc xem từng packet đi vào rồi cho qua hay chặn theo luật, kiểu chỉ cho vào port 443.' },
    'cookie': { label: 'cookie', tip: 'Mẩu dữ liệu nhỏ server gửi về để browser cất lại. Mỗi request sau tới trang ấy, browser gửi kèm cookie, nên server nhận ra bạn đã đăng nhập.' },
    'json': { label: 'JSON', tip: 'Định dạng chữ ghi dữ liệu thành các cặp tên và giá trị trong ngoặc nhọn. API của app Spring Boot thường trả response bằng JSON.' },
    'ssh': { label: 'SSH', tip: 'Cách gõ lệnh trên một máy ở xa qua kết nối đã encrypt.' },
    'nat': { label: 'NAT', tip: 'Cách cho nhiều máy mang địa chỉ của mạng riêng cùng ra Internet qua một địa chỉ công khai.' },
    'vpc': { label: 'VPC', tip: 'Mạng riêng của bạn trên cloud, chỉ những máy bạn cho vào mới nằm trong đó.' },
    'yaml': { label: 'YAML', tip: 'Định dạng file cấu hình dùng thụt lề để lồng các mục vào nhau; Kubernetes, GitLab CI và Docker Compose đều dùng nó.' },
    'jvm': { label: 'JVM', tip: 'Java Virtual Machine, chương trình chạy file .class và .jar; app Spring Boot chạy bên trong nó.' },
    'root': { label: 'root', tip: 'User có mọi quyền trên một máy Linux, làm gì cũng được, kể cả xoá hỏng cả máy.' },
    'linux': { label: 'Linux', tip: 'Hệ điều hành miễn phí, mã nguồn mở, mà nhiều server chạy.' },
    'ubuntu': { label: 'Ubuntu', tip: 'Một distribution Linux phổ biến, tức kernel Linux gói cùng bộ chương trình và cách cài phần mềm riêng.' },
    'wsl': { label: 'WSL', tip: 'Windows Subsystem for Linux, tính năng của Windows cho chạy một máy Linux (thường là Ubuntu) ngay bên trong Windows, có cửa sổ dòng lệnh riêng.' },
    'sudo': { label: 'sudo', tip: 'Chữ đặt trước một lệnh trên Linux để chạy lệnh đó bằng quyền của root, như khi cài phần mềm hay bắt packet; máy sẽ hỏi mật khẩu của bạn.' },
  };
  if (typeof module === 'object' && module.exports) module.exports = GLOSSARY;
  if (typeof document === 'undefined') return;
  root.GLOSSARY = GLOSSARY;

  var pop = null, current = null;
  function close() {
    if (!pop) return;
    pop.remove(); pop = null;
    if (current) current.setAttribute('aria-expanded', 'false');
    current = null;
  }
  function open(btn) {
    close();
    var key = btn.getAttribute('data-term');
    var entry = GLOSSARY[key];
    var tip = btn.getAttribute('data-tip') || (entry && entry.tip);
    if (!tip) return;
    pop = document.createElement('div');
    pop.className = 'term-pop';
    pop.setAttribute('role', 'tooltip');
    pop.innerHTML = '<b></b><span></span>';
    pop.firstChild.textContent = (entry && entry.label) || btn.textContent;
    pop.lastChild.textContent = tip;
    document.body.appendChild(pop);
    var r = btn.getBoundingClientRect();
    var width = document.documentElement.clientWidth;
    var left = Math.min(Math.max(16, r.left + window.scrollX), window.scrollX + width - pop.offsetWidth - 16);
    var below = r.bottom + 8 + pop.offsetHeight <= window.innerHeight;
    pop.style.left = left + 'px';
    pop.style.top = ((below ? r.bottom + 8 : r.top - 8 - pop.offsetHeight) + window.scrollY) + 'px';
    btn.setAttribute('aria-expanded', 'true');
    current = btn;
  }
  // Bắt ở pha capture và chặn lan ra ngoài, để click vào thuật ngữ nằm trong thẻ bài ở trang chủ
  // không làm thẻ mở hay gập.
  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('.term');
    if (btn) {
      e.preventDefault(); e.stopPropagation();
      if (current === btn) close(); else open(btn);
      return;
    }
    if (pop && !pop.contains(e.target)) close();
  }, true);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  window.addEventListener('resize', close);
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.term').forEach(function (btn) {
      btn.setAttribute('aria-expanded', 'false');
      var entry = GLOSSARY[btn.getAttribute('data-term')];
      if (entry && !btn.getAttribute('aria-label')) btn.setAttribute('aria-label', btn.textContent + ': ' + entry.tip);
    });
  });
})(this);
