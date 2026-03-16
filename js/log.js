  // عرض الإشعار عند تحميل الصفحة
    document.addEventListener('DOMContentLoaded', function() {
      // حذف الإشعار القديم إذا كان موجوداً
      const oldNotification = document.getElementById('prophet-notification');
      if (oldNotification) {
        oldNotification.remove();
      }
      
      // تحديد وقت الجمعة (من الخميس 9 مساءً حتى الجمعة 9 مساءً)
      const now = new Date();
      const day = now.getDay(); // 0 = الأحد, 1 = الاثنين, 2 = الثلاثاء, 3 = الأربعاء, 4 = الخميس, 5 = الجمعة, 6 = السبت
      const hour = now.getHours();
      
      let isFridayTime = false;
      
      // التحقق: الخميس بعد الساعة 9 مساءً
      if (day === 4 && hour >= 21) {
        isFridayTime = true;
      }
      
      // التحقق: الجمعة من 12 صباحاً حتى 9 مساءً
      if (day === 5 && hour < 21) {
        isFridayTime = true;
      }
      
      // إنشاء الإشعار المناسب
      const notificationDiv = document.createElement('div');
      notificationDiv.id = 'prophet-notification';
      notificationDiv.className = 'prophet-notification';
      notificationDiv.style.display = 'none';
      
      const contentDiv = document.createElement('div');
      contentDiv.className = 'notification-content';
      
      if (isFridayTime) {
        contentDiv.style.background = 'linear-gradient(135deg, #c9a227 0%, #0a5c36 100%)';
        contentDiv.innerHTML = `
          <h3>🌸 جمعة مباركة 🌸</h3>
          <p>اللهم صل على سيدنا محمد وعلى آله وصحبه وسلم</p>
      
        `;
      } else {
        contentDiv.innerHTML = `
          <h3>صلي على النبي ﷺ</h3>
          <p>اللهم صل على سيدنا محمد وعلى آله وصحبه وسلم</p>
        `;
      }
      
      notificationDiv.appendChild(contentDiv);
      document.body.appendChild(notificationDiv);
      
      // انتظر ثانية واحدة ثم عرض الإشعار
      setTimeout(function() {
        showProphetNotification();
        
        // إضافة مستمع حدث للنقر على الصفحة بالكامل
        document.addEventListener('click', closeProphetNotification);
      }, 500);
      
      // إضافة نجوم إضافية عند التمرير
      window.addEventListener('scroll', addMoreStars);
      
      // إضافة النجوم في الخلفية عند التحميل
      addBackgroundStars();
    });
    
    function addBackgroundStars() {
      const starsContainer = document.querySelector('.ramadan-stars');
      if (starsContainer) {
        // إزالة النجوم القديمة
        starsContainer.innerHTML = '';
        
        // إضافة 100 نجمة
        for (let i = 0; i < 100; i++) {
          const star = document.createElement('div');
          const size = Math.random() * 4 + 1;
          star.className = 'star';
          star.style.width = size + 'px';
          star.style.height = size + 'px';
          star.style.left = Math.random() * 100 + 'vw';
          star.style.top = Math.random() * 100 + 'vh';
          star.style.opacity = Math.random() * 0.8 + 0.2;
          star.style.animationDelay = Math.random() * 5 + 's';
          star.style.animationDuration = Math.random() * 3 + 2 + 's';
          starsContainer.appendChild(star);
        }
      }
    }
    
    function addMoreStars() {
      const starsContainer = document.querySelector('.ramadan-stars');
      if (starsContainer && starsContainer.children.length < 150) {
        const star = document.createElement('div');
        const size = Math.random() * 4 + 1;
        star.className = 'star';
        star.style.width = size + 'px';
        star.style.height = size + 'px';
        star.style.left = Math.random() * 100 + 'vw';
        star.style.top = (window.scrollY + Math.random() * 300) + 'px';
        star.style.opacity = Math.random() * 0.8 + 0.2;
        star.style.animationDelay = Math.random() * 5 + 's';
        star.style.animationDuration = Math.random() * 3 + 2 + 's';
        starsContainer.appendChild(star);
      }
    }
    
    function showProphetNotification() {
      const notification = document.getElementById('prophet-notification');
      if (notification) {
        notification.style.display = 'flex';
        
        // إخفاء الإشعار تلقائياً بعد 4 ثواني
        setTimeout(function() {
          closeProphetNotification();
        }, 4000);
      }
    }
    
    function closeProphetNotification() {
      const notification = document.getElementById('prophet-notification');
      if (notification) {
        notification.style.opacity = '0';
        setTimeout(function() {
          notification.style.display = 'none';
          // إزالة مستمع الحدث لمنع التداخل
          document.removeEventListener('click', closeProphetNotification);
        }, 300);
      }
    }
    // -------------------------------------------------------------------------

    
    function doLogin() {
      var username = document.login.username.value;
      var password = document.login.password ? document.login.password.value : username;
      
      if (typeof chapId !== 'undefined' && chapId && typeof hexMD5 === 'function') {
        document.sendin.username.value = username;
        document.sendin.password.value = hexMD5(chapId + password + chapChallenge);
        document.sendin.submit();
      } else {
   
        document.login.submit();
      }
      return false;
    }

    function checkCookie() {
      var username = getCookie("uname");
      var password = getCookie("paswd");
      if (username && password) {
        window.location.href = 'login?username=' + username + '&password=' + password;
      }
    }

    function getCookie(name) {
      var nameEQ = name + "=";
      var ca = document.cookie.split(';');
      for(var i=0;i < ca.length;i++) {
        var c = ca[i];
        while (c.charAt(0)==' ') c = c.substring(1,c.length);
        if (c.indexOf(nameEQ) == 0) return c.substring(nameEQ.length,c.length);
      }
      return null;
    }