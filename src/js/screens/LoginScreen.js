
export function LoginScreen() {
  const app = document.getElementById("app");
  app.innerHTML = "";

  const screen = document.createElement("div");
  screen.className = "login-screen fixed inset-0 bg-[#002d99] flex items-center justify-center z-40 text-white opacity-0";

  screen.innerHTML = `
    <!-- Main blue panel -->
    <div class="absolute inset-y-[100px] inset-x-0 bg-[#5c7ddf] login-panel">

      <!-- Center content area -->
      <div class="relative w-full h-full flex items-center justify-center">

        <!-- Logo + text (left side) -->
        <div class="absolute left-1/2 top-1/2 -translate-x-[110%] -translate-y-1/2 text-center">
          <img 
            src="/images/logo&background/windows_logo.jpg"
            alt="Windows.xp Logo"
            class="w-auto h-[90px] md:h-[160px] lg:h-[180px] mx-auto"
          />
          <p class="text-xs md:text-sm mt-2">To begin, click on user name</p>
        </div>

        <!-- Vertical divider -->
        <div class="absolute top-[20%] bottom-[20%] left-1/2 -translate-x-1/2 w-0.5 
                    bg-gradient-to-b from-transparent via-[#bad7f8] to-transparent 
                    opacity-35 pointer-events-none"></div>

        <!-- User profile (right side) -->
        <div class="login_profile absolute group">
          <div class="user relative flex items-start left-[45%] md:left-1/2 top-1/2 py-2.5 pr-4 pl-2.5 my-5 rounded-md min-w-[240px] cursor-pointer select-none bg-transparent border-none  overflow-hidden touch-manipulation"
            >
            
            <img 
              src="/images/profile_imgs/login_avatar.jpg" 
              alt="Login Profile Avatar"
              class="user-avatar block w-[45px] h-[45px] md:w-[70px] md:h-[70px] object-cover 
                     rounded-[3px] border-[3px] border-white 
                     shadow-[1px_1px_rgba(0,0,0,0.06),1px_2px_3px_rgba(0,0,0,0.14)]
                     transition-[border-color] duration-75 ml-2"
            />
          </div>
        </div>
      </div>

      <!-- Footer -->
      <div class="fixed bottom-8 md:bottom-5 left-8 right-8 md:left-12 md:right-12 
                  flex items-center justify-between">
        
        <!-- Restart button -->
        <div class="hidden md:flex items-center gap-2 cursor-pointer opacity-90 hover:opacity-100 transition-opacity">
          <img 
            src="/images/desktop_icons/restart_computer.webp" 
            alt="Restart"
            class="w-8 h-8"
          />
          <span class="text-[13px] text-[#eff1ed] font-medium">Restart Desktop XP</span>
        </div>

        <!-- Bottom text -->
        <div class="text-right md:text-left">
          <p class="text-xs leading-tight">After you log on, the system's yours to explore.</p>
          <p class="text-xs leading-tight mt-0.5">Every detail has been designed with a purpose.</p>
        </div>
      </div>
    </div>
  `;

  app.appendChild(screen);

  // Fade in
  gsap.to(screen, {
    opacity: 1,
    duration: 0.8,
    ease: "power2.out"
  });
}

