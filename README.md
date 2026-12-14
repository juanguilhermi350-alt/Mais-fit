# Mais-fit
Criei só por diversão tava precisando 
```html
<!DOCTYPE html>
<html lang="pt-BR" class="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <meta name="theme-color" content="#0B0B0C" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
  <meta name="apple-mobile-web-app-title" content="MacroFit AI" />
  <title>MacroFit AI — Diário Nutricional & Jejum</title>
  
  <!-- Tailwind CSS -->
  <script src="https://cdn.tailwindcss.com"></script>
  
  <!-- Fonte Inter -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">

  <script>
    tailwind.config = {
      darkMode: 'class',
      theme: {
        extend: {
          fontFamily: {
            sans: ['Inter', 'sans-serif'],
          },
          colors: {
            oled: '#0B0B0C',
            card: '#161618',
            cardHover: '#1E1E22',
            amberAccent: '#F5B800',
            greenAccent: '#22C55E',
          }
        }
      }
    }
  </script>

  <style>
    * {
      -webkit-tap-highlight-color: transparent;
      box-sizing: border-box;
    }
    body {
      background-color: #0B0B0C;
      color: #F4F4F5;
      font-family: 'Inter', sans-serif;
      overscroll-behavior-y: none;
    }
    /* Custom scrollbar ultra discreta */
    ::-webkit-scrollbar {
      width: 4px;
      height: 4px;
    }
    ::-webkit-scrollbar-track {
      background: #0B0B0C;
    }
    ::-webkit-scrollbar-thumb {
      background: #27272A;
      border-radius: 9999px;
    }
    .glass-nav {
      background: rgba(18, 18, 20, 0.92);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border-top: 1px solid rgba(255, 255, 255, 0.08);
    }
    @keyframes pulseSoft {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.5; }
    }
    .animate-pulse-soft {
      animation: pulseSoft 1.8s cubic-bezier(0.4, 0, 0.6, 1) infinite;
    }
  </style>
</head>
<body class="min-h-screen flex justify-center bg-[#050506] text-zinc-100">

  <!-- Container Principal Mobile-First -->
  <div id="app" class="w-full max-w-md min-h-screen bg-[#0B0B0C] flex flex-col relative shadow-2xl border-x border-zinc-900/80 pb-24">

    <!-- Toast Notification (Substitui alert()) -->
    <div id="toast" class="fixed top-4 left-1/2 -translate-x-1/2 z-50 hidden items-center gap-2.5 bg-[#1E1E22] border border-zinc-700/80 text-white px-4 py-3 rounded-2xl shadow-xl text-sm font-medium transition-all duration-300 max-w-[90vw]">
      <span id="toast-icon" class="text-amberAccent">●</span>
      <span id="toast-msg">Mensagem</span>
    </div>

    <!-- ==========================================
         ABA 1: PLANO (TELA PRINCIPAL)
         ========================================== -->
    <main id="tab-plano" class="flex-1 px-4 pt-4 space-y-4">
      
      <!-- Cabeçalho Superior: Data + Ofensiva + Menu -->
      <header class="flex items-center justify-between">
        <div>
          <div class="flex items-center gap-1.5">
            <h1 id="header-day-title" class="text-2xl font-extrabold tracking-tight text-white">Hoje</h1>
            <span class="text-xs font-medium px-2 py-0.5 rounded-full bg-zinc-800/90 text-zinc-400" id="header-date-sub">Seg, 14 Dez</span>
          </div>
        </div>

        <div class="flex items-center gap-2.5">
          <!-- Badge de Ofensiva -->
          <div class="flex items-center gap-1 bg-[#161618] border border-zinc-800/80 px-3 py-1.5 rounded-full" title="Dias seguidos registrando">
            <svg class="w-4 h-4 text-[#F5B800] fill-[#F5B800]" viewBox="0 0 24 24">
              <path d="M12 2c.5 3.5-1.5 5.5-1.5 5.5s2.5-.5 4 2c1.5 2.5.5 6.5-2.5 8.5 1-2.5 0-4.5-1.5-5.5 0 2-1.5 3.5-3 3.5-1.5 0-2.5-1.5-2.5-3.5 0-3.5 3.5-7 7-10.5z"/>
              <path d="M12 22c4.418 0 8-3.582 8-8 0-3.36-2.08-6.49-4.5-8.5.42 1.85-.21 3.74-1.5 4.8-.32-2.2-1.68-4.1-3.5-5.3C7.2 7.5 4 11 4 14c0 4.418 3.582 8 8 8z" opacity="0.35"/>
            </svg>
            <span id="streak-count" class="text-sm font-bold text-white">1</span>
          </div>

          <!-- Botão Menu Opções / Atalho -->
          <button onclick="openOptionsModal()" class="p-2 rounded-full bg-[#161618] border border-zinc-800/80 text-zinc-300 hover:text-white active:scale-95 transition" aria-label="Opções e Atalho">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>
            </svg>
          </button>
        </div>
      </header>

      <!-- Seletor Semanal (S 14 .. D 20) -->
      <section aria-label="Seletor da semana" class="grid grid-cols-7 gap-1.5 pt-1">
        <!-- Renderizado dinamicamente via JS -->
        <div id="week-selector" class="col-span-7 grid grid-cols-7 gap-1.5"></div>
      </section>

      <!-- Cartão Principal de Resumo Calórico e Macros -->
      <section class="bg-[#161618] border border-zinc-800/70 rounded-3xl p-4 shadow-lg space-y-4">
        
        <!-- Topo do Cartão: Editar Metas | Kcal | Saldo -->
        <div class="flex items-start justify-between">
          <button onclick="openGoalsModal()" class="p-2 -ml-2 -mt-1 rounded-xl text-zinc-400 hover:text-white hover:bg-zinc-800/60 transition" title="Editar metas diárias">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>
            </svg>
          </button>

          <div class="text-center flex-1">
            <div class="text-xs font-medium text-zinc-400 uppercase tracking-wider flex items-center justify-center gap-1">
              <span>kcal consumidas</span>
            </div>
            <div class="mt-0.5 flex items-baseline justify-center gap-1.5">
              <span id="cal-consumed" class="text-3xl font-extrabold tracking-tight text-white">1.049</span>
              <span class="text-zinc-500 font-semibold text-lg">/</span>
              <span id="cal-goal" class="text-lg font-bold text-zinc-300">1.770</span>
            </div>
          </div>

          <!-- Saldo Restante Badge -->
          <div class="text-right">
            <span class="text-[10px] uppercase tracking-wider text-zinc-400 block">Restam</span>
            <span id="cal-remaining-badge" class="inline-block mt-0.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#F5B800]/15 text-[#F5B800] border border-[#F5B800]/30">
              721 kcal
            </span>
          </div>
        </div>

        <!-- Barra de Progresso Calórica com Marcadores de Faixa Mín/Máx -->
        <div class="pt-1 pb-2">
          <div class="relative h-3 bg-zinc-800/90 rounded-full overflow-visible">
            <!-- Barra preenchida -->
            <div id="cal-progress-bar" class="h-full rounded-full bg-[#F5B800] transition-all duration-500" style="width: 59%;"></div>
            
            <!-- Marcador Mínimo (ex: 1593) -->
            <div id="marker-min" class="absolute -top-1.5 bottom-[-6px] w-0.5 bg-zinc-400/80 rounded-full" style="left: 75%;">
              <span id="label-min" class="absolute top-5 -translate-x-1/2 text-[11px] font-medium text-zinc-400 whitespace-nowrap">1.593</span>
            </div>

            <!-- Marcador Máximo (ex: 1948) -->
            <div id="marker-max" class="absolute -top-1.5 bottom-[-6px] w-0.5 bg-zinc-400/80 rounded-full" style="left: 92%;">
              <span id="label-max" class="absolute top-5 -translate-x-1/2 text-[11px] font-medium text-zinc-400 whitespace-nowrap">1.948</span>
            </div>
          </div>
          <div class="h-4"></div>
        </div>

        <!-- 3 Barras de Macronutrientes (Proteínas, Carbos, Gorduras) -->
        <div class="grid grid-cols-3 gap-3 pt-1 border-t border-zinc-800/70">
          <!-- Proteínas -->
          <div class="space-y-1.5">
            <div class="flex items-center justify-between text-xs">
              <span class="text-zinc-400 font-medium">Proteínas</span>
            </div>
            <div class="text-sm font-bold text-white">
              <span id="prot-consumed">51</span> <span class="text-zinc-500 font-normal">/ <span id="prot-goal">91</span>g</span>
            </div>
            <div class="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
              <div id="prot-bar" class="h-full bg-[#F5B800] rounded-full transition-all duration-500" style="width: 56%;"></div>
            </div>
          </div>

          <!-- Carboidratos -->
          <div class="space-y-1.5">
            <div class="flex items-center justify-between text-xs">
              <span class="text-zinc-400 font-medium">Carbos</span>
            </div>
            <div class="text-sm font-bold text-white">
              <span id="carb-consumed">143</span> <span class="text-zinc-500 font-normal">/ <span id="carb-goal">219</span>g</span>
            </div>
            <div class="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
              <div id="carb-bar" class="h-full bg-[#F5B800] rounded-full transition-all duration-500" style="width: 65%;"></div>
            </div>
          </div>

          <!-- Gorduras -->
          <div class="space-y-1.5">
            <div class="flex items-center justify-between text-xs">
              <span class="text-zinc-400 font-medium">Gorduras</span>
            </div>
            <div class="text-sm font-bold text-white">
              <span id="fat-consumed">32</span> <span class="text-zinc-500 font-normal">/ <span id="fat-goal">59</span>g</span>
            </div>
            <div class="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
              <div id="fat-bar" class="h-full bg-[#F5B800] rounded-full transition-all duration-500" style="width: 54%;"></div>
            </div>
          </div>
        </div>

        <!-- Botão Finalizar Dia -->
        <button onclick="finishCurrentDay()" id="btn-finish-day" class="w-full py-3 rounded-2xl bg-[#0B0B0C] hover:bg-zinc-900 border border-zinc-800 text-sm font-semibold text-white transition active:scale-[0.99] flex items-center justify-center gap-2">
          <svg class="w-4 h-4 text-[#22C55E]" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
          <span>Finalizar dia e salvar no histórico</span>
        </button>
      </section>

      <!-- Lista de Refeições Expansíveis -->
      <section id="meals-container" class="space-y-3.5 pb-4">
        <!-- Renderizado via JavaScript -->
      </section>

    </main>

    <!-- ==========================================
         ABA 2: JEJUM INTERMITENTE
         ========================================== -->
    <main id="tab-jejum" class="hidden flex-1 px-4 pt-5 space-y-5">
      <header class="flex items-center justify-between">
        <div>
          <h1 class="text-2xl font-extrabold text-white">Jejum</h1>
          <p class="text-xs text-zinc-400 mt-0.5">Controle sua janela metabólica</p>
        </div>
        <span id="fasting-status-pill" class="px-3 py-1 rounded-full text-xs font-bold bg-zinc-800 text-zinc-300">
          Inativo
        </span>
      </header>

      <!-- Seletor de Protocolos -->
      <div class="bg-[#161618] border border-zinc-800/80 rounded-2xl p-1.5 grid grid-cols-4 gap-1.5">
        <button onclick="setFastingProtocol(14)" data-proto="14" class="proto-btn py-2 rounded-xl text-xs font-bold transition bg-zinc-800 text-white">14:10</button>
        <button onclick="setFastingProtocol(16)" data-proto="16" class="proto-btn py-2 rounded-xl text-xs font-bold transition text-zinc-400 hover:text-white">16:8</button>
        <button onclick="setFastingProtocol(18)" data-proto="18" class="proto-btn py-2 rounded-xl text-xs font-bold transition text-zinc-400 hover:text-white">18:6</button>
        <button onclick="setFastingProtocol(20)" data-proto="20" class="proto-btn py-2 rounded-xl text-xs font-bold transition text-zinc-400 hover:text-white">20:4</button>
      </div>

      <!-- Cartão Circular do Cronômetro -->
      <div class="bg-[#161618] border border-zinc-800/80 rounded-3xl p-6 flex flex-col items-center justify-center space-y-5">
        <div class="relative w-56 h-56 flex items-center justify-center">
          <svg class="w-full h-full -rotate-90" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="52" fill="none" stroke="#27272A" stroke-width="8" />
            <circle id="fasting-ring" cx="60" cy="60" r="52" fill="none" stroke="#F5B800" stroke-width="8" stroke-linecap="round"
              stroke-dasharray="326.72" stroke-dashoffset="326.72" class="transition-all duration-700" />
          </svg>
          <div class="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span id="fasting-phase-label" class="text-[11px] uppercase tracking-wider font-semibold text-zinc-400">Meta: 16 horas</span>
            <span id="fasting-timer-display" class="text-3xl font-extrabold tracking-tight text-white mt-1 tabular-nums">00:00:00</span>
            <span id="fasting-percent-label" class="text-xs font-semibold text-[#F5B800] mt-1">0% concluído</span>
          </div>
        </div>

        <!-- Horários de Início e Previsão de Término -->
        <div class="w-full grid grid-cols-2 gap-3 pt-2 border-t border-zinc-800/80 text-center">
          <div class="bg-[#0B0B0C] rounded-2xl p-3 border border-zinc-800/60">
            <span class="text-[11px] text-zinc-400 block">Início do jejum</span>
            <span id="fasting-start-text" class="text-sm font-bold text-white mt-0.5 block">--:--</span>
          </div>
          <div class="bg-[#0B0B0C] rounded-2xl p-3 border border-zinc-800/60">
            <span class="text-[11px] text-zinc-400 block">Meta de término</span>
            <span id="fasting-end-text" class="text-sm font-bold text-[#22C55E] mt-0.5 block">--:--</span>
          </div>
        </div>

        <!-- Botão Iniciar / Encerrar -->
        <button id="btn-toggle-fasting" onclick="toggleFasting()" class="w-full py-3.5 rounded-2xl bg-[#F5B800] hover:bg-[#e0a800] text-black font-bold text-sm transition active:scale-[0.98] shadow-lg shadow-[#F5B800]/10">
          Iniciar Jejum Agora
        </button>
      </div>

      <!-- Fases Metabólicas Informativas -->
      <div class="bg-[#161618] border border-zinc-800/80 rounded-3xl p-4 space-y-2.5">
        <h3 class="text-xs font-bold uppercase tracking-wider text-zinc-400">Estágios do Jejum</h3>
        <div class="space-y-2 text-xs">
          <div class="flex items-center justify-between p-2.5 rounded-xl bg-[#0B0B0C] border border-zinc-800/50">
            <span class="text-zinc-300 font-medium">0h – 4h • Digestão e Absorção</span>
            <span class="text-zinc-500">Insulina ativa</span>
          </div>
          <div class="flex items-center justify-between p-2.5 rounded-xl bg-[#0B0B0C] border border-zinc-800/50">
            <span class="text-zinc-300 font-medium">12h – 16h • Queima de Gordura</span>
            <span class="text-[#F5B800] font-semibold">Cetose leve</span>
          </div>
          <div class="flex items-center justify-between p-2.5 rounded-xl bg-[#0B0B0C] border border-zinc-800/50">
            <span class="text-zinc-300 font-medium">16h+ • Autofagia Celular</span>
            <span class="text-[#22C55E] font-semibold">Renovação</span>
          </div>
        </div>
      </div>
    </main>

    <!-- ==========================================
         ABA 3: PROGRESSO E HISTÓRICO
         ========================================== -->
    <main id="tab-progresso" class="hidden flex-1 px-4 pt-5 space-y-5">
      <header>
        <h1 class="text-2xl font-extrabold text-white">Progresso</h1>
        <p class="text-xs text-zinc-400 mt-0.5">Consistência calórica e média semanal</p>
      </header>

      <!-- Cards de Métricas Resumidas -->
      <div class="grid grid-cols-2 gap-3">
        <div class="bg-[#161618] border border-zinc-800/80 rounded-3xl p-4">
          <span class="text-xs text-zinc-400 block">Média Calórica (7d)</span>
          <span id="avg-cal-stat" class="text-2xl font-extrabold text-white mt-1 block">1.049 kcal</span>
          <span class="text-[11px] text-[#22C55E] font-medium mt-1 block">Dentro da faixa alvo</span>
        </div>
        <div class="bg-[#161618] border border-zinc-800/80 rounded-3xl p-4">
          <span class="text-xs text-zinc-400 block">Média de Proteínas</span>
          <span id="avg-prot-stat" class="text-2xl font-extrabold text-[#F5B800] mt-1 block">51 g/dia</span>
          <span id="avg-prot-target" class="text-[11px] text-zinc-400 mt-1 block">Meta: 91 g/dia</span>
        </div>
      </div>

      <!-- Gráfico Visual de Barras (Últimos 7 Dias) -->
      <section class="bg-[#161618] border border-zinc-800/80 rounded-3xl p-4 space-y-4">
        <div class="flex items-center justify-between">
          <h2 class="text-sm font-bold text-white">Calorias nos últimos 7 dias</h2>
          <span id="chart-goal-label" class="text-xs text-zinc-400">Meta: 1.770 kcal</span>
        </div>

        <div id="weekly-chart" class="h-44 flex items-end justify-between gap-2 pt-4 px-1 border-b border-zinc-800">
          <!-- Barras geradas via JS -->
        </div>
      </section>

      <!-- Histórico de Dias Finalizados -->
      <section class="space-y-2.5">
        <h2 class="text-sm font-bold text-white px-1">Histórico Salvo</h2>
        <div id="history-list" class="space-y-2">
          <!-- Itens renderizados via JS -->
        </div>
      </section>
    </main>

    <!-- ==========================================
         ABA 4: COACH NUTRICIONAL (GEMINI AI)
         ========================================== -->
    <main id="tab-coach" class="hidden flex-1 flex flex-col px-4 pt-5 h-[calc(100vh-5.5rem)]">
      <header class="flex items-center justify-between pb-3 border-b border-zinc-800/80">
        <div class="flex items-center gap-2.5">
          <div class="w-9 h-9 rounded-2xl bg-[#F5B800]/15 border border-[#F5B800]/30 flex items-center justify-center text-[#F5B800]">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path d="M12 2a4 4 0 0 1 4 4v2a4 4 0 0 1-8 0V6a4 4 0 0 1 4-4z"/>
              <path d="M16 14H8a4 4 0 0 0-4 4v2h16v-2a4 4 0 0 0-4-4z"/>
            </svg>
          </div>
          <div>
            <h1 class="text-lg font-extrabold text-white leading-tight">Coach MacroFit AI</h1>
            <p id="coach-context-subtitle" class="text-[11px] text-[#22C55E] font-medium">Lendo seu saldo em tempo real</p>
          </div>
        </div>
      </header>

      <!-- Área de Mensagens do Chat -->
      <div id="coach-messages" class="flex-1 overflow-y-auto py-4 space-y-3">
        <div class="bg-[#161618] border border-zinc-800/80 rounded-2xl rounded-tl-sm p-3.5 text-sm text-zinc-200 leading-relaxed">
          Olá! Estou acompanhando seu diário nutricional de hoje em tempo real. Posso sugerir seu próximo prato com base nas calorias e proteínas que faltam, ou recalcular suas metas. Como posso ajudar agora?
        </div>
      </div>

      <!-- Sugestões Rápidas (Chips) -->
      <div class="flex gap-2 overflow-x-auto pb-2.5 pt-1 no-scrollbar">
        <button onclick="sendCoachQuickPrompt('Sugira opções práticas de jantar brasileiro para bater exatamente o saldo restante de calorias e proteínas de hoje.')" class="shrink-0 px-3 py-1.5 rounded-full bg-[#161618] hover:bg-zinc-800 border border-zinc-700/80 text-xs font-medium text-amberAccent transition">
          🍽️ Sugerir jantar para ba
