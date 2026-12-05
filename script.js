

// Lấy dữ liệu từ index.html
const profile = window.PROFILE;

// Hiển thị thông báo
function toast(message) {
  const box = document.getElementById("toast");
  box.textContent = message;
  box.classList.add("show");

  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => {
    box.classList.remove("show");
  }, 2200);
}

// Kiểm tra phần tử
function setText(id, value) {
  const element = document.getElementById(id);
  if (element) element.textContent = value ?? "";
}

// Hiển thị profile
function loadProfile() {
  if (!profile) {
    toast("Không tìm thấy dữ liệu PROFILE!");
    console.error("Hãy kiểm tra window.PROFILE trong index.html");
    return;
  }

  setText("profileName", profile.name);
  setText("profileUsername", profile.username);
  setText("profileBio", profile.bio);
  setText("profileLocation", profile.location);
  setText("profileStatus", profile.status);
  setText("aboutText", profile.about);

  setText("statPosts", profile.stats?.posts);
  setText("statFollowers", profile.stats?.followers);
  setText("statFollowing", profile.stats?.following);
  setText("year", new Date().getFullYear());

  // Ảnh đại diện và ảnh bìa
  document.getElementById("avatarImage").src = profile.avatar;
  document.getElementById("coverImage").src = profile.cover;

  // Huy hiệu
  document.getElementById("verifiedBadge").style.display =
    profile.verified ? "inline-flex" : "none";

  // Mạng xã hội
  const socialList = document.getElementById("socialList");
  socialList.innerHTML = "";

  (profile.socials || []).forEach(item => {
    const link = document.createElement("a");
    link.className = "social-link";
    link.href = item.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    const icon = document.createElement("span");
    icon.className = "social-icon";
    icon.textContent = item.icon;

    const name = document.createElement("span");
    name.textContent = item.name;

    link.appendChild(icon);
    link.appendChild(name);
    socialList.appendChild(link);
  });

  // Thư viện ảnh
  const gallery = document.getElementById("galleryGrid");
  gallery.innerHTML = "";

  (profile.gallery || []).forEach(url => {
    const image = document.createElement("img");
    image.src = url;
    image.alt = "Ảnh thư viện";
    image.loading = "lazy";

    image.addEventListener("click", () => {
      document.getElementById("lightboxImage").src = url;
      document.getElementById("lightbox").classList.add("show");
    });

    gallery.appendChild(image);
  });
}

// Chuyển tab
document.querySelectorAll(".tab").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(tab => {
      tab.classList.remove("active");
    });

    document.querySelectorAll(".tab-panel").forEach(panel => {
      panel.classList.remove("active");
    });

    button.classList.add("active");

    const panel = document.getElementById(button.dataset.tab);
    if (panel) panel.classList.add("active");
  });
});

// Đóng ảnh phóng to
document.getElementById("closeLightbox").addEventListener("click", () => {
  document.getElementById("lightbox").classList.remove("show");
});

document.getElementById("lightbox").addEventListener("click", event => {
  if (event.target.id === "lightbox") {
    event.currentTarget.classList.remove("show");
  }
});

// Đổi giao diện
document.getElementById("themeBtn").addEventListener("click", () => {
  document.body.classList.toggle("light");

  const light = document.body.classList.contains("light");
  document.getElementById("themeBtn").textContent = light ? "☾" : "☼";

  toast(light ? "Đã bật giao diện sáng" : "Đã bật giao diện tối");
});

// Chia sẻ profile
document.getElementById("shareBtn").addEventListener("click", async () => {
  const url = window.location.href;

  try {
    if (navigator.share) {
      await navigator.share({
        title: document.title,
        text: "Ghé thăm profile của mình!",
        url: url
      });
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(url);
      toast("Đã sao chép liên kết!");
    } else {
      toast("Trình duyệt không hỗ trợ chia sẻ.");
    }
  } catch (error) {
    if (error.name !== "AbortError") {
      toast("Không thể chia sẻ liên kết.");
    }
  }
});

// Nút liên hệ Facebook
document.getElementById("contactBtn").addEventListener("click", () => {
  const facebook = (profile.socials || []).find(
    item => item.name.toLowerCase() === "facebook"
  );

  if (facebook) {
    window.open(facebook.url, "_blank", "noopener,noreferrer");
  } else {
    toast("Chưa cài đặt Facebook!");
  }
});

// Khởi chạy
loadProfile();
