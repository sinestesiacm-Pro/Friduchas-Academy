window.slideDefinitions = [
  {
    num: '01',
    cat: 'SLIDE 01 (PDF P.1) — COPERTINA',
    title: 'Master PMU Professional',
    desc: 'Copertina ufficiale dal manuale PDF (Pag. 1): PMU From Foundation to Excellence — Master PMU Professional.',
    thumb: 'img/ai_cover_model.jpg',
    refCrop: 'ref_crops/ref_slide_01.png',
    render: () => `<div class="w-full h-full bg-[#faf7f2] relative flex p-10 md:p-14 select-none overflow-hidden text-[#171412]">
            <div class="w-[54%] h-full flex flex-col justify-between pr-6 z-20">
              <div class="flex justify-between items-center gap-4">
                <p class="header-meta">PMU FROM FOUNDATION TO EXCELLENCE</p>
                <p class="header-meta">FRIDUCHAS ACADEMY</p>
              </div>

              <div class="my-auto py-2">
                <svg width="64" height="20" viewBox="0 0 64 20" class="mb-4 overflow-visible" aria-hidden="true">
                  <path d="M2,15.5 C15,12.2 33,6.2 58,4.2 C61.2,4.0 62.2,6.2 59.5,8.2 C47,13.6 25,16.4 6,17.4 C2.5,17.6 0.6,16.2 2,15.5 Z" fill="#f48fb1" opacity="0.34" style="filter: blur(1.2px);"></path>
                  <path d="M5,14.8 C19,11.6 37,6.0 56.5,4.6 C59.4,4.4 60.2,6.5 57.6,8.0 C45,12.6 26,15.0 9,16.0 C5.6,16.2 3.8,15.3 5,14.8 Z" fill="#e5639c" opacity="0.52"></path>
                  <path d="M20,12.2 C33,9.2 46,6.0 56.2,5.3 C58.3,5.2 58.8,6.8 56.8,7.9 C47.5,11.0 34,12.8 22,13.4 C19.5,13.5 18.6,12.6 20,12.2 Z" fill="#c93678" opacity="0.72"></path>
                </svg>

                <h1 class="serif-title text-[#171412] mb-4 pb-1 leading-[0.94] tracking-tight" style="font-size: clamp(40px, 5.1cqw, 94px);">
                  Master PMU<br><span class="pink-italic">Professional</span>
                </h1>
                <p class="text-sm md:text-base text-[#292524] max-w-md leading-[1.5] mb-5">
                  Manuale teorico di dermopigmentazione professionale.
                </p>

                <div class="border-l-2 border-[#d8318a] pl-4 max-w-md space-y-1.5">
                  <p class="text-xs md:text-sm text-[#292524] leading-[1.5]">
                    Quasi tutti i corsi insegnano <strong class="text-[#171412]">come fare un PMU</strong>.<br>
                    Pochissimi insegnano <strong class="text-[#171412]">come vivere di PMU</strong>.
                  </p>
                  <p class="header-meta text-[#d8318a] tracking-[0.14em] pt-0.5">ECCO PERCHÉ HO CREATO QUESTO CORSO.</p>
                </div>
              </div>

              <div class="flex items-center space-x-4">
                <div class="w-10 h-[2px] bg-[#d8318a]"></div>
                <p class="header-meta text-[#78716c]">FRIDUCHAS ACADEMY &bull; PAGINA 1</p>
              </div>
            </div>

            <div class="absolute right-0 top-0 bottom-0 w-[55%] bg-[#f5c8da] z-0 pointer-events-none cut-slide1-pink"></div>
            <div class="absolute right-0 top-0 bottom-0 w-[52%] overflow-hidden z-10 pointer-events-none cut-slide1-photo">
              <img src="img/ai_cover_model.jpg" class="w-full h-full object-cover" style="object-position: 50% 22%; filter: brightness(1.02) contrast(1.02) saturate(0.96);" alt="Ritratto beauty Master PMU">
            </div>
          </div>`
  },

  {
    num: '02',
    cat: 'SLIDE 02 (PDF P.2) — COPYRIGHT E DISCLAIMER',
    title: 'Copyright e Disclaimer',
    desc: 'Tutela editoriale del manuale (PDF Pag. 2): copyright, uso personale e finalità formativa.',
    thumb: 'img/ai_texture_cream.jpg',
    refCrop: 'ref_crops/ref_slide_02.png',
    render: () => `<div class="w-full h-full bg-[#faf7f2] relative flex flex-col justify-between p-10 md:p-14 select-none overflow-hidden text-[#171412]">
            <div class="flex justify-between items-center z-20">
              <p class="header-meta">TUTELA EDITORIALE</p>
              <p class="header-meta">FRIDUCHAS ACADEMY &nbsp;&nbsp; <strong class="text-[#1c1917] text-sm">02</strong></p>
            </div>

            <div class="flex w-full flex-grow items-center my-auto z-10">
              <div class="w-[56%] pr-10 py-2">
                <svg width="64" height="20" viewBox="0 0 64 20" class="mb-4 overflow-visible" aria-hidden="true">
                  <path d="M2,15.5 C15,12.2 33,6.2 58,4.2 C61.2,4.0 62.2,6.2 59.5,8.2 C47,13.6 25,16.4 6,17.4 C2.5,17.6 0.6,16.2 2,15.5 Z" fill="#f48fb1" opacity="0.34" style="filter: blur(1.2px);"></path>
                  <path d="M5,14.8 C19,11.6 37,6.0 56.5,4.6 C59.4,4.4 60.2,6.5 57.6,8.0 C45,12.6 26,15.0 9,16.0 C5.6,16.2 3.8,15.3 5,14.8 Z" fill="#e5639c" opacity="0.52"></path>
                  <path d="M20,12.2 C33,9.2 46,6.0 56.2,5.3 C58.3,5.2 58.8,6.8 56.8,7.9 C47.5,11.0 34,12.8 22,13.4 C19.5,13.5 18.6,12.6 20,12.2 Z" fill="#c93678" opacity="0.72"></path>
                </svg>
                <h2 class="serif-title text-[#171412] mb-4 pb-1 leading-[0.96]" style="font-size: clamp(30px, 3.6cqw, 68px);">
                  Copyright<br><span class="pink-italic">e Disclaimer</span>
                </h2>
                <p class="text-xs md:text-sm text-[#292524] leading-[1.55] max-w-md">
                  Tutti i contenuti presenti in questo manuale sono protetti da copyright e riservati esclusivamente al percorso formativo Friduchas Academy.
                </p>
              </div>

              <div class="w-[44%] flex flex-col space-y-5 pl-8 border-l border-[#e7ded6]">
                <div class="flex items-start gap-4">
                  <span class="serif-title text-3xl leading-none text-[#d8318a] w-9 flex-shrink-0">01</span>
                  <div>
                    <h4 class="text-[12px] font-bold uppercase tracking-wider text-[#1c1917]">Copyright</h4>
                    <p class="text-xs text-[#57534e] leading-snug mt-1">«Tutti i contenuti presenti in questo manuale sono protetti da copyright.»</p>
                  </div>
                </div>
                <div class="flex items-start gap-4 border-t border-[#e7ded6] pt-4">
                  <span class="serif-title text-3xl leading-none text-[#d8318a] w-9 flex-shrink-0">02</span>
                  <div>
                    <h4 class="text-[12px] font-bold uppercase tracking-wider text-[#1c1917]">Uso personale</h4>
                    <p class="text-xs text-[#57534e] leading-snug mt-1">Divieto assoluto di distribuzione, diffusione o copia, anche parziale.</p>
                  </div>
                </div>
                <div class="flex items-start gap-4 border-t border-[#e7ded6] pt-4">
                  <span class="serif-title text-3xl leading-none text-[#d8318a] w-9 flex-shrink-0">03</span>
                  <div>
                    <h4 class="text-[12px] font-bold uppercase tracking-wider text-[#1c1917]">Disclaimer</h4>
                    <p class="text-xs text-[#57534e] leading-snug mt-1">Materiale a scopo formativo professionale per il percorso Master PMU.</p>
                  </div>
                </div>
              </div>
            </div>

            <div class="flex items-center space-x-3 z-20">
              <div class="w-10 h-[2px] bg-[#d8318a]"></div>
              <p class="header-meta text-[#78716c]">PROPRIETÀ INTELLETTUALE &bull; USO RISERVATO</p>
            </div>
          </div>`
  },

  {
    num: '03',
    cat: 'SLIDE 03 — MANIFESTO',
    title: 'Il manifesto di Giulia',
    desc: 'La filosofia del corso: formare professioniste consapevoli, non semplici esecutrici.',
    thumb: 'img/sample_model_profile.jpg',
    refCrop: 'ref_crops/ref_slide_05.png',
    render: () => `<div class="w-full h-full relative select-none overflow-hidden flex flex-col justify-between p-10 md:p-14" style="background-color: #F1B5CB;">
            <div class="flex justify-between items-center z-20">
              <p class="header-meta text-[#171412]/75">LETTERA DI BENVENUTO &bull; BENVENUTA NELLA ACADEMY</p>
              <p class="header-meta text-[#171412]/75">FRIDUCHAS ACADEMY &nbsp;&nbsp; <strong class="text-[#171412] text-sm">03</strong></p>
            </div>

            <div class="flex w-full flex-grow items-center z-20">
              <div class="w-[58%] pr-8 py-2">
                <svg width="64" height="20" viewBox="0 0 64 20" class="mb-4 overflow-visible" aria-hidden="true">
                  <path d="M2,15.5 C15,12.2 33,6.2 58,4.2 C61.2,4.0 62.2,6.2 59.5,8.2 C47,13.6 25,16.4 6,17.4 C2.5,17.6 0.6,16.2 2,15.5 Z" fill="#f48fb1" opacity="0.34" style="filter: blur(1.2px);"></path>
                  <path d="M5,14.8 C19,11.6 37,6.0 56.5,4.6 C59.4,4.4 60.2,6.5 57.6,8.0 C45,12.6 26,15.0 9,16.0 C5.6,16.2 3.8,15.3 5,14.8 Z" fill="#e5639c" opacity="0.52"></path>
                  <path d="M20,12.2 C33,9.2 46,6.0 56.2,5.3 C58.3,5.2 58.8,6.8 56.8,7.9 C47.5,11.0 34,12.8 22,13.4 C19.5,13.5 18.6,12.6 20,12.2 Z" fill="#c93678" opacity="0.72"></path>
                </svg>

                <h2 class="serif-title text-[#171412] mb-4 pb-1 leading-[0.96]" style="font-size: clamp(34px, 4.4cqw, 84px);">
                  Non formiamo<br><span class="pink-italic">esecutrici.</span>
                </h2>
                <p class="text-sm md:text-base text-[#3f2a2e] max-w-lg leading-[1.6]">
                  Formiamo professioniste consapevoli: la mano che pigmenta è la stessa che studia, ascolta e sa dire di no.
                </p>
                <div class="mt-6 flex items-center gap-3">
                  <div class="w-10 h-[2px] bg-[#d8318a]"></div>
                  <p class="header-meta text-[#3f2a2e]">GIULIA &bull; MASTER PMU</p>
                </div>
              </div>
            </div>

            <div class="absolute right-0 top-0 bottom-0 w-[42%] overflow-hidden z-0 pointer-events-none">
              <img src="img/sample_model_profile.jpg" class="w-full h-full object-cover object-right" alt="Ritratto profilo beauty">
            </div>
            <div class="absolute top-0 bottom-0 left-[58%] w-px bg-[#d8318a]/50 z-10 pointer-events-none"></div>

            <div class="flex items-center space-x-3 z-20 relative">
              <div class="w-10 h-[2px] bg-[#d8318a]"></div>
              <p class="header-meta text-[#171412]/75">ETICA E RESPONSABILITÀ</p>
            </div>
          </div>`
  },

  {
    num: '04',
    cat: 'SLIDE 04 — RESPONSABILITÀ DEL RUOLO',
    title: 'Saper dire di no',
    desc: 'Il dovere etico della dermopigmentista: analisi, progetto e tutela del volto.',
    thumb: 'img/slide05_macro_model.jpg',
    refCrop: 'ref_crops/ref_slide_05.png',
    render: () => `<div class="w-full h-full relative select-none overflow-hidden flex flex-col justify-between p-10 md:p-14" style="background-color: #F1B5CB;">
            <div class="flex justify-between items-center z-20">
              <p class="header-meta text-[#171412]/75">RESPONSABILITÀ DEL RUOLO</p>
              <p class="header-meta text-[#171412]/75">FRIDUCHAS ACADEMY &nbsp;&nbsp; <strong class="text-[#171412] text-sm">04</strong></p>
            </div>

            <div class="flex w-full flex-grow flex-col justify-center z-10 py-2">
              <svg width="64" height="20" viewBox="0 0 64 20" class="mb-4 overflow-visible" aria-hidden="true">
                  <path d="M2,15.5 C15,12.2 33,6.2 58,4.2 C61.2,4.0 62.2,6.2 59.5,8.2 C47,13.6 25,16.4 6,17.4 C2.5,17.6 0.6,16.2 2,15.5 Z" fill="#f48fb1" opacity="0.34" style="filter: blur(1.2px);"></path>
                  <path d="M5,14.8 C19,11.6 37,6.0 56.5,4.6 C59.4,4.4 60.2,6.5 57.6,8.0 C45,12.6 26,15.0 9,16.0 C5.6,16.2 3.8,15.3 5,14.8 Z" fill="#e5639c" opacity="0.52"></path>
                  <path d="M20,12.2 C33,9.2 46,6.0 56.2,5.3 C58.3,5.2 58.8,6.8 56.8,7.9 C47.5,11.0 34,12.8 22,13.4 C19.5,13.5 18.6,12.6 20,12.2 Z" fill="#c93678" opacity="0.72"></path>
                </svg>

              <h2 class="serif-title text-[#171412] leading-[0.94] pb-1" style="font-size: clamp(44px, 6.2cqw, 118px);">
                Saper dire<br><span class="pink-italic">di no.</span>
              </h2>
              <p class="text-sm md:text-base text-[#3f2a2e] max-w-xl leading-[1.6] mt-5">
                La dermopigmentista non esegue soltanto: analizza, progetta, tutela. Riconoscere un limite è parte del trattamento.
              </p>

              <div class="grid grid-cols-3 gap-6 mt-8 max-w-3xl">
                <div>
                  <span class="serif-title text-2xl text-[#a55572]">01</span>
                  <p class="text-[11px] font-bold uppercase tracking-wider text-[#171412] mt-1">Analisi</p>
                  <p class="text-[11px] text-[#3f2a2e] leading-snug">Anamnesi, pelle, fototipo e aspettativa.</p>
                </div>
                <div>
                  <span class="serif-title text-2xl text-[#a55572]">02</span>
                  <p class="text-[11px] font-bold uppercase tracking-wider text-[#171412] mt-1">Progetto</p>
                  <p class="text-[11px] text-[#3f2a2e] leading-snug">Disegno, proporzioni e consenso.</p>
                </div>
                <div>
                  <span class="serif-title text-2xl text-[#a55572]">03</span>
                  <p class="text-[11px] font-bold uppercase tracking-wider text-[#171412] mt-1">Tutela</p>
                  <p class="text-[11px] text-[#3f2a2e] leading-snug">Saper rinunciare quando il rischio supera il risultato.</p>
                </div>
              </div>
            </div>

            <div class="flex items-center space-x-3 z-20">
              <div class="w-10 h-[2px] bg-[#d8318a]"></div>
              <p class="header-meta text-[#171412]/75">PRIMA DI OGNI TRATTAMENTO</p>
            </div>
          </div>`
  },

  {
    num: '05',
    cat: 'SLIDE 05 — IL PERCORSO',
    title: 'Il percorso in cinque moduli',
    desc: 'Indice generale del Master: Foundation, Brows, Lips, Eyes e Business.',
    thumb: 'img/ai_texture_cream.jpg',
    refCrop: 'ref_crops/ref_slide_02.png',
    render: () => `<div class="w-full h-full bg-[#faf7f2] relative flex flex-col justify-between p-10 md:p-14 select-none overflow-hidden text-[#171412]">
            <div class="flex justify-between items-center z-20">
              <p class="header-meta">INDICE GENERALE</p>
              <p class="header-meta">FRIDUCHAS ACADEMY &nbsp;&nbsp; <strong class="text-[#171412] text-sm">05</strong></p>
            </div>

            <div class="flex w-full flex-grow items-stretch my-auto z-10">
              <div class="w-[56%] flex flex-col justify-center pr-8 py-2">
                <h2 class="serif-title text-[#171412] mb-4 pb-1 leading-[0.96]" style="font-size: clamp(28px, 3.2cqw, 62px);">
                  Il percorso<br><span class="pink-italic">in cinque moduli</span>
                </h2>

                <div class="flex flex-col space-y-2.5 max-w-md">
                  <div class="flex items-start gap-4">
                    <span class="serif-title text-3xl leading-none text-[#c0568f] w-9 flex-shrink-0">01</span>
                    <div>
                      <h4 class="text-[12px] font-bold uppercase tracking-wider text-[#1c1917]">Foundation</h4>
                      <p class="text-[11px] md:text-xs text-[#57534e] leading-snug mt-0.5">Anatomia, colorimetria, igiene e strumentazione.</p>
                    </div>
                  </div>
                  <div class="flex items-start gap-4">
                    <span class="serif-title text-3xl leading-none text-[#c0568f] w-9 flex-shrink-0">02</span>
                    <div>
                      <h4 class="text-[12px] font-bold uppercase tracking-wider text-[#1c1917]">Brows Specialist</h4>
                      <p class="text-[11px] md:text-xs text-[#57534e] leading-snug mt-0.5">Visagismo, mapping e tecniche di pelo.</p>
                    </div>
                  </div>
                  <div class="flex items-start gap-4">
                    <span class="serif-title text-3xl leading-none text-[#c0568f] w-9 flex-shrink-0">03</span>
                    <div>
                      <h4 class="text-[12px] font-bold uppercase tracking-wider text-[#1c1917]">Lips Specialist</h4>
                      <p class="text-[11px] md:text-xs text-[#57534e] leading-snug mt-0.5">Lip blush e neutralizzazione cromatica.</p>
                    </div>
                  </div>
                  <div class="flex items-start gap-4">
                    <span class="serif-title text-3xl leading-none text-[#c0568f] w-9 flex-shrink-0">04</span>
                    <div>
                      <h4 class="text-[12px] font-bold uppercase tracking-wider text-[#1c1917]">Eyes Specialist</h4>
                      <p class="text-[11px] md:text-xs text-[#57534e] leading-snug mt-0.5">Infracigliare ed eyeliner.</p>
                    </div>
                  </div>
                  <div class="flex items-start gap-4">
                    <span class="serif-title text-3xl leading-none text-[#c0568f] w-9 flex-shrink-0">05</span>
                    <div>
                      <h4 class="text-[12px] font-bold uppercase tracking-wider text-[#1c1917]">Business</h4>
                      <p class="text-[11px] md:text-xs text-[#57534e] leading-snug mt-0.5">Brand, fotografia e carriera professionale.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div class="w-[44%] h-full relative overflow-hidden cut-slide2-swatch shadow-inner">
                <img src="img/ai_texture_cream.jpg" class="w-full h-full object-cover" alt="Texture cosmetica del percorso formativo">
                <div class="absolute bottom-6 left-6 pl-3 border-l-2 border-[#d8318a]">
                  <p class="header-meta text-[#171412] text-[9px] mb-1">CINQUE PILASTRI</p>
                  <p class="text-[11px] text-[#292524] leading-snug max-w-[180px]">Dalla biologia della pelle al brand personale.</p>
                </div>
              </div>
            </div>

            <div class="flex items-center space-x-3 z-20">
              <div class="w-10 h-[2px] bg-[#d8318a]"></div>
              <p class="header-meta text-[#78716c]">MASTER PMU PROFESSIONAL</p>
            </div>
          </div>`
  },

  {
    num: '06',
    cat: 'SLIDE 06 — APERTURA MODULO 1',
    title: 'Modulo 1: Foundation',
    desc: 'Apertura del primo modulo: anatomia, colorimetria, igiene e strumentazione.',
    thumb: 'img/sample_model_profile.jpg',
    refCrop: 'ref_crops/ref_slide_03.png',
    render: () => `<div class="w-full h-full bg-[#faf7f2] relative flex p-10 md:p-14 select-none overflow-hidden text-[#171412]">
            <div class="w-[54%] h-full flex flex-col justify-between pr-6 z-20">
              <div class="flex justify-between items-center"><p class="header-meta">MODULO 1 &bull; FOUNDATION</p><p class="header-meta"><strong class="text-[#1c1917] text-sm">06</strong></p></div>

              <div class="my-auto py-2">
                <svg width="64" height="20" viewBox="0 0 64 20" class="mb-4 overflow-visible" aria-hidden="true">
                  <path d="M2,15.5 C15,12.2 33,6.2 58,4.2 C61.2,4.0 62.2,6.2 59.5,8.2 C47,13.6 25,16.4 6,17.4 C2.5,17.6 0.6,16.2 2,15.5 Z" fill="#f48fb1" opacity="0.34" style="filter: blur(1.2px);"></path>
                  <path d="M5,14.8 C19,11.6 37,6.0 56.5,4.6 C59.4,4.4 60.2,6.5 57.6,8.0 C45,12.6 26,15.0 9,16.0 C5.6,16.2 3.8,15.3 5,14.8 Z" fill="#e5639c" opacity="0.52"></path>
                  <path d="M20,12.2 C33,9.2 46,6.0 56.2,5.3 C58.3,5.2 58.8,6.8 56.8,7.9 C47.5,11.0 34,12.8 22,13.4 C19.5,13.5 18.6,12.6 20,12.2 Z" fill="#c93678" opacity="0.72"></path>
                </svg>

                <h2 class="serif-title text-[#171412] mb-5 pb-1 leading-[0.94] tracking-tight" style="font-size: clamp(36px, 4.6cqw, 88px);">
                  Foundation<br><span class="pink-italic">le basi scientifiche</span>
                </h2>
                <p class="text-xs md:text-sm text-[#292524] max-w-md leading-[1.55] mb-5">
                  Anatomia, colorimetria, igiene e strumentazione: il linguaggio tecnico che precede ogni gesto.
                </p>
                <div class="flex flex-wrap gap-x-3 gap-y-1.5 max-w-lg text-[10px] md:text-[11px] uppercase tracking-wider text-[#d8318a] font-semibold">
                  <span>1.1 Introduzione al PMU</span>
                  <span class="text-[#a55572]">&bull;</span>
                  <span>1.2 Anatomia e fisiologia</span>
                  <span class="text-[#a55572]">&bull;</span>
                  <span>1.3 Colorimetria</span>
                  <span class="text-[#a55572]">&bull;</span>
                  <span>1.4 Sicurezza e igiene</span>
                  <span class="text-[#a55572]">&bull;</span>
                  <span>1.5 Strumentazione</span>
                </div>
              </div>

              <div class="flex items-center space-x-3">
                <div class="w-10 h-[2px] bg-[#d8318a]"></div>
                <p class="header-meta text-[#78716c]">FRIDUCHAS ACADEMY &bull; MASTER PMU</p>
              </div>
            </div>

            <div class="absolute right-0 top-0 bottom-0 w-[50%] overflow-hidden z-10 pointer-events-none"
                 style="-webkit-mask-image: linear-gradient(to right, transparent 0%, rgba(0,0,0,0.35) 10%, #000 28%); mask-image: linear-gradient(to right, transparent 0%, rgba(0,0,0,0.35) 10%, #000 28%);">
              <img src="img/sample_model_profile.jpg" class="w-full h-full object-cover object-right" alt="Ritratto editoriale per apertura Modulo 1 Foundation">
              <div class="absolute right-8 bottom-6 text-right">
                <p class="serif-title leading-none" style="font-size: clamp(44px, 6.5cqw, 112px); color: #d8318a; opacity: 0.92;">M1</p>
                <p class="header-meta text-[#171412] mt-1">FOUNDATION</p>
              </div>
            </div>
          </div>`
  },

  {
    num: '07',
    cat: 'SLIDE 07 — COS\'È IL PMU',
    title: 'Cos\'è il trucco semipermanente',
    desc: 'Definizione scientifica del PMU: pigmento nel derma papillare, finalità correttiva e progettuale.',
    thumb: 'img/slide03_clean_model.jpg',
    refCrop: 'ref_crops/ref_slide_03.png',
    render: () => `<div class="w-full h-full bg-[#faf7f2] relative flex select-none overflow-hidden text-[#171412]">
            <div class="w-[54%] h-full flex flex-col justify-between p-10 md:p-14 z-20">
              <div class="flex justify-between items-center">
                <p class="header-meta">DEFINIZIONE CLINICA</p>
                <p class="header-meta"><strong class="text-[#1c1917] text-sm">07</strong></p>
              </div>

              <div class="my-auto py-2">
                <h2 class="serif-title text-[#171412] mb-4 pb-1 leading-[0.96]" style="font-size: clamp(28px, 3.3cqw, 64px);">
                  Cos'è il<br><span class="pink-italic">trucco semipermanente</span>
                </h2>
                <p class="text-xs md:text-sm text-[#292524] leading-[1.5] mb-5">
                  Il PMU è una tecnica di dermopigmentazione che deposita pigmento nel derma papillare per correggere, definire e valorizzare i tratti del volto.
                </p>

                <div class="flex flex-col space-y-3">
                  <div class="flex items-start gap-3">
                    <span class="serif-title text-2xl leading-none text-[#c0568f] w-6 flex-shrink-0">01</span>
                    <div>
                      <h4 class="text-[11px] font-bold uppercase tracking-wider text-[#1c1917]">Non è un tatuaggio decorativo</h4>
                      <p class="text-[11px] text-[#57534e] leading-snug mt-0.5">Il pigmento resta nel derma papillare, a 0.08–0.15 mm.</p>
                    </div>
                  </div>
                  <div class="flex items-start gap-3">
                    <span class="serif-title text-2xl leading-none text-[#c0568f] w-6 flex-shrink-0">02</span>
                    <div>
                      <h4 class="text-[11px] font-bold uppercase tracking-wider text-[#1c1917]">Non è un filler</h4>
                      <p class="text-[11px] text-[#57534e] leading-snug mt-0.5">Non crea volume biologico: corregge colore, forma e definizione.</p>
                    </div>
                  </div>
                  <div class="flex items-start gap-3">
                    <span class="serif-title text-2xl leading-none text-[#c0568f] w-6 flex-shrink-0">03</span>
                    <div>
                      <h4 class="text-[11px] font-bold uppercase tracking-wider text-[#1c1917]">È un progetto sul volto</h4>
                      <p class="text-[11px] text-[#57534e] leading-snug mt-0.5">Analisi, disegno e consenso precedono il dermografo.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div class="flex items-center space-x-3">
                <div class="w-10 h-[2px] bg-[#d8318a]"></div>
                <p class="header-meta text-[#78716c]">MODULO 1 &bull; FOUNDATION</p>
              </div>
            </div>

            <div class="w-[46%] h-full relative overflow-hidden z-10 bg-[#faf7f2] cut-slide3-pink">
              <img src="img/slide03_clean_model.jpg" class="w-full h-full object-cover object-right" style="mix-blend-mode: multiply;" alt="Dettaglio beauty di labbra e profilo">
            </div>
          </div>`
  },

  {
    num: '08',
    cat: 'SLIDE 08 — PMU E TATUAGGIO',
    title: 'PMU e tatuaggio',
    desc: 'Stesso principio meccanico, obiettivi e profondità differenti: derma papillare contro derma reticolare.',
    thumb: 'img/anatomy_skin_3d_cube.png',
    refCrop: 'ref_crops/ref_slide_04.png',
    render: () => `<div class="w-full h-full bg-[#faf7f2] relative flex flex-col justify-between p-10 md:p-14 select-none overflow-hidden text-[#171412]">
            <div class="flex justify-between items-center z-20">
              <p class="header-meta">CONFRONTO TECNICO</p>
              <p class="header-meta">MODULO 1 &nbsp;|&nbsp; FOUNDATION &nbsp;&nbsp; <strong class="text-[#1c1917] text-sm">08</strong></p>
            </div>

            <div class="flex w-full flex-grow items-center my-auto z-10">
              <div class="w-[58%] pr-8">
                <h2 class="serif-title text-[#171412] mb-4 pb-1 leading-[0.96]" style="font-size: clamp(28px, 3.3cqw, 64px);">
                  PMU<br><span class="pink-italic">e tatuaggio</span>
                </h2>
                <p class="text-xs md:text-sm text-[#292524] leading-[1.5] mb-5">
                  Stesso principio meccanico, obiettivi e profondità differenti. La pelle non è una tela: è un organo vivente.
                </p>

                <div class="grid grid-cols-2 gap-6">
                  <div class="border-t-[3px] border-t-[#d8318a] pt-3">
                    <p class="header-meta text-[#d8318a] text-[10px] mb-2">PMU</p>
                    <p class="text-[11px] text-[#292524] leading-relaxed mb-2">Derma papillare (0.08–0.15 mm)</p>
                    <p class="text-[11px] text-[#292524] leading-relaxed mb-2">Obiettivo correttivo ed estetico</p>
                    <p class="text-[11px] text-[#292524] leading-relaxed mb-2">Pigmenti cosmetici</p>
                    <p class="text-[11px] text-[#292524] leading-relaxed">Durata 1–3 anni</p>
                  </div>
                  <div class="border-t-[3px] border-t-[#171412] pt-3">
                    <p class="header-meta text-[#171412] text-[10px] mb-2">TATUAGGIO</p>
                    <p class="text-[11px] text-[#57534e] leading-relaxed mb-2">Derma reticolare (0.40+ mm)</p>
                    <p class="text-[11px] text-[#57534e] leading-relaxed mb-2">Obiettivo decorativo</p>
                    <p class="text-[11px] text-[#57534e] leading-relaxed mb-2">Inchiostri</p>
                    <p class="text-[11px] text-[#57534e] leading-relaxed">Permanente</p>
                  </div>
                </div>
              </div>

              <div class="w-[42%] flex items-center justify-center">
                <img src="img/anatomy_skin_3d_cube.png" class="w-auto select-none pointer-events-none" style="height: clamp(220px, 22cqw, 340px); filter: drop-shadow(0 16px 28px rgba(0,0,0,0.10));" alt="Blocco cutaneo tridimensionale">
              </div>
            </div>

            <div class="flex items-center space-x-3 z-20">
              <div class="w-10 h-[2px] bg-[#d8318a]"></div>
              <p class="header-meta text-[#78716c]">PROFONDITÀ BIOLOGICA</p>
            </div>
          </div>`
  },

  {
    num: '09',
    cat: 'SLIDE 09 (REF 1 CANVA) — APERTURA',
    title: 'Anatomia della pelle',
    desc: 'Cormorant Garamond con corsivo magenta su «pelle», pennellata soft rose e livello modella 3D.',
    thumb: 'ref_crops/ref_slide_01.png',
    refCrop: 'ref_crops/ref_slide_01.png',
    render: () => `<div class="w-full h-full bg-[#faf7f2] relative flex p-10 md:p-14 select-none overflow-hidden text-[#171412]">
            <!-- Left Column (54%) -->
            <div class="w-[54%] h-full flex flex-col justify-between pr-4 z-20">
              <div>
                <p class="header-meta">ANATOMIA DELLA PELLE</p>
              </div>

              <div class="my-auto py-2">
                <!-- Soft pink brush-stroke accent SVG -->
                <svg width="64" height="20" viewBox="0 0 64 20" class="mb-4 overflow-visible" aria-hidden="true">
                  <path d="M2,15.5 C15,12.2 33,6.2 58,4.2 C61.2,4.0 62.2,6.2 59.5,8.2 C47,13.6 25,16.4 6,17.4 C2.5,17.6 0.6,16.2 2,15.5 Z" fill="#f48fb1" opacity="0.34" style="filter: blur(1.2px);"></path>
                  <path d="M5,14.8 C19,11.6 37,6.0 56.5,4.6 C59.4,4.4 60.2,6.5 57.6,8.0 C45,12.6 26,15.0 9,16.0 C5.6,16.2 3.8,15.3 5,14.8 Z" fill="#e5639c" opacity="0.52"></path>
                  <path d="M20,12.2 C33,9.2 46,6.0 56.2,5.3 C58.3,5.2 58.8,6.8 56.8,7.9 C47.5,11.0 34,12.8 22,13.4 C19.5,13.5 18.6,12.6 20,12.2 Z" fill="#c93678" opacity="0.72"></path>
                </svg>

                <h1 class="serif-title text-5xl md:text-6xl lg:text-[5.5rem] text-[#171412] leading-[0.94] tracking-tight mb-5">
                  Anatomia<br>della <span class="pink-italic">pelle</span>
                </h1>
                <p class="text-sm md:text-base text-[#292524] max-w-md font-normal leading-[1.45]">
                  Conoscere la struttura della pelle<br>è il <span style="color: #d8318a; font-weight: 600;">primo passo</span> per comprendere<br>come lavorare in modo sicuro,<br>consapevole e professionale.
                </p>
              </div>

              <div class="flex items-center space-x-4">
                <div class="w-10 h-[2px] bg-[#d8318a]"></div>
                <p class="header-meta text-[#78716c]">FRIDUCHAS ACADEMY</p>
              </div>
            </div>

            <!-- Right 3D Motion Graphics Floating Layer (Cutout Model with organic pink background and soft realistic shadow) -->
            <div class="absolute right-0 top-0 bottom-0 w-[50%] overflow-visible flex items-center justify-end z-10 pointer-events-none">
              <img src="img/slide01_model_layer.png" 
                   class="h-full w-full object-cover object-right"
                   style="filter: drop-shadow(-28px 16px 45px rgba(0, 0, 0, 0.22)) drop-shadow(-12px 6px 20px rgba(216, 49, 138, 0.25));" 
                   alt="Motion Graphics 3D Cutout Beauty Model">
            </div>
          </div>`
  },

  {
    num: '10',
    cat: 'SLIDE 10 (REF 2 CANVA) — AGENDA',
    title: 'Cosa vedremo in questo capitolo',
    desc: 'Lista numerata con sfumatura fucsia editoriale e texture crema cosmetica a taglio obliquo.',
    thumb: 'ref_crops/ref_slide_02.png',
    refCrop: 'ref_crops/ref_slide_02.png',
    render: () => `<div class="w-full h-full bg-[#faf7f2] relative flex flex-col justify-between p-10 md:p-14 select-none overflow-hidden text-[#171412]">
            <div class="flex justify-between items-center z-20">
              <p class="header-meta">ANATOMIA DELLA PELLE</p>
              <p class="header-meta">MODULO 1 &nbsp;|&nbsp; FOUNDATION &nbsp;&nbsp; <strong class="text-[#1c1917] text-sm">10</strong></p>
            </div>

            <div class="flex w-full flex-grow items-stretch my-auto z-10">
              <div class="w-[56%] flex flex-col justify-between pr-6 my-auto py-2">
                <div>
                  <h2 class="serif-title text-4xl md:text-5xl lg:text-[4.2rem] text-[#171412] mb-6 leading-[0.96]">
                    Cosa vedremo<br>in questo <span class="pink-italic">capitolo</span>
                  </h2>

                  <div class="flex flex-col space-y-3.5">
                    <div class="flex items-center space-x-5">
                      <span class="text-xl md:text-2xl font-semibold text-[#c0568f] min-w-[36px]">01</span>
                      <span class="text-base md:text-lg font-medium text-[#1c1917]">La struttura della pelle</span>
                    </div>
                    <div class="flex items-center space-x-5">
                      <span class="text-xl md:text-2xl font-semibold text-[#c0568f] min-w-[36px]">02</span>
                      <span class="text-base md:text-lg font-medium text-[#1c1917]">Gli strati cutanei</span>
                    </div>
                    <div class="flex items-center space-x-5">
                      <span class="text-xl md:text-2xl font-semibold text-[#c0568f] min-w-[36px]">03</span>
                      <span class="text-base md:text-lg font-medium text-[#1c1917]">Le funzioni della pelle</span>
                    </div>
                    <div class="flex items-center space-x-5">
                      <span class="text-xl md:text-2xl font-semibold text-[#c0568f] min-w-[36px]">04</span>
                      <span class="text-base md:text-lg font-medium text-[#1c1917]">Le cellule principali</span>
                    </div>
                    <div class="flex items-center space-x-5">
                      <span class="text-xl md:text-2xl font-semibold text-[#c0568f] min-w-[36px]">05</span>
                      <span class="text-base md:text-lg font-medium text-[#1c1917]">Gli annessi cutanei</span>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Right Diagonal Velvet Swatch Texture -->
              <div class="w-[44%] h-full relative overflow-hidden cut-slide2-swatch shadow-inner">
                <img src="img/ai_texture_cream.jpg" class="w-full h-full object-cover" alt="Cosmetic cream texture">
              </div>
            </div>

            <div class="flex items-center space-x-3">
              <div class="w-10 h-[2px] bg-[#d8318a]"></div>
              <p class="header-meta text-[#78716c]">ANATOMIA DELLA PELLE</p>
            </div>
          </div>`
  },

  {
    num: '11',
    cat: 'SLIDE 11 (REF 3 CANVA) — ORGANO COMPLESSO',
    title: 'La pelle: un organo complesso',
    desc: 'Composizione asimmetrica con 4 icone scientifiche in badge fucsia e ritaglio diagonale della modella.',
    thumb: 'ref_crops/ref_slide_03.png',
    refCrop: 'ref_crops/ref_slide_03.png',
    render: () => `<div class="w-full h-full bg-[#faf7f2] relative flex p-10 md:p-14 select-none overflow-hidden text-[#171412]">
            <!-- Left Column (54%) -->
            <div class="w-[54%] h-full flex flex-col justify-center pr-4 z-20">
              <h2 class="serif-title text-4xl md:text-5xl lg:text-[4.5rem] text-[#171412] leading-[0.96] mb-4">
                <span style="font-style: italic;">La pelle:</span><br>
                <span class="pink-roman">un organo<br>complesso</span>
              </h2>

              <p class="text-xs md:text-sm text-[#292524] mb-5 max-w-md leading-[1.45]">
                La pelle è l'organo più esteso del nostro corpo, costituisce una barriera protettiva contro gli agenti esterni, chimici e fisici, e l'invasione dei patogeni. È inoltre coinvolta in molte funzioni importanti, tra cui:
              </p>

              <!-- 4 Feature Items with FontAwesome Badges -->
              <div class="flex flex-col space-y-2.5 max-w-sm">
                <div class="flex items-center space-x-3.5">
                  <div class="w-8 h-8 rounded-full bg-[#d8318a] text-white flex items-center justify-center flex-shrink-0 text-xs shadow-sm">
                    <i class="fa-solid fa-shield-halved"></i>
                  </div>
                  <p class="text-xs md:text-sm font-medium text-[#1c1917]">Protegge dagli agenti esterni</p>
                </div>

                <div class="flex items-center space-x-3.5">
                  <div class="w-8 h-8 rounded-full bg-[#d8318a] text-white flex items-center justify-center flex-shrink-0 text-xs shadow-sm">
                    <i class="fa-solid fa-temperature-half"></i>
                  </div>
                  <p class="text-xs md:text-sm font-medium text-[#1c1917]">Regola la temperatura corporea</p>
                </div>

                <div class="flex items-center space-x-3.5">
                  <div class="w-8 h-8 rounded-full bg-[#d8318a] text-white flex items-center justify-center flex-shrink-0 text-xs shadow-sm">
                    <i class="fa-solid fa-hand-dots"></i>
                  </div>
                  <p class="text-xs md:text-sm font-medium text-[#1c1917]">Permette la percezione sensoriale</p>
                </div>

                <div class="flex items-center space-x-3.5">
                  <div class="w-8 h-8 rounded-full bg-[#d8318a] text-white flex items-center justify-center flex-shrink-0 text-xs shadow-sm">
                    <i class="fa-solid fa-scale-balanced"></i>
                  </div>
                  <p class="text-xs md:text-sm font-medium text-[#1c1917]">Partecipa all’omeostasi</p>
                </div>
              </div>
            </div>

            <!-- Right 3D Motion Graphics Floating Layer (Clean Model with Diagonal Pink Plane) -->
            <div class="absolute right-0 top-0 bottom-0 w-[54%] overflow-visible flex items-center justify-end z-10 pointer-events-none">
              <img src="img/slide03_model_layer.png" 
                   class="h-full w-full object-cover object-right"
                   style="filter: drop-shadow(-24px 14px 40px rgba(0, 0, 0, 0.18)) drop-shadow(-10px 6px 18px rgba(216, 49, 138, 0.22));" 
                   alt="Motion Graphics 3D Model Shoulder Layer">
            </div>
          </div>`
  },

  {
    num: '12',
    cat: 'SLIDE 12 (REF 4 CANVA) — ANATOMIA 3D',
    title: 'Gli strati della pelle',
    desc: 'Illustrazione 3D medica del blocco cutaneo perfettamente proporzionata, senza sbordature, con staffe rosa allineate.',
    thumb: 'ref_crops/ref_slide_04.png',
    refCrop: 'ref_crops/ref_slide_04.png',
    render: () => `<div class="w-full h-full bg-[#faf7f2] relative flex flex-col justify-between p-8 md:p-12 select-none overflow-hidden text-[#171412]">
            <!-- Header matching reference -->
            <div class="flex justify-between items-center z-20">
              <p class="header-meta">ANATOMIA DELLA PELLE</p>
              <p class="header-meta">MODULO 1 &nbsp;|&nbsp; FOUNDATION &nbsp;&nbsp; <strong class="text-[#1c1917] text-sm">12</strong></p>
            </div>

            <!-- Main Content Area: Zero Overflow, perfectly proportioned -->
            <div class="flex w-full items-center justify-between gap-8 my-auto z-10">
              <!-- Left Column (42%) -->
              <div class="w-[42%] flex flex-col gap-3">
                <h1 class="serif-title text-4xl md:text-5xl lg:text-[4.2rem] text-[#171412] leading-[0.94] tracking-tight">
                  Gli strati<br><span class="pink-italic">della pelle</span>
                </h1>
                <p class="text-xs md:text-sm text-[#292524] max-w-sm leading-[1.45] font-normal">
                  La pelle è formata da <strong style="color: #d8318a; font-weight: 600;">tre strati</strong> principali, ognuno con funzioni specifiche e fondamentali.
                </p>

                <div class="flex flex-col space-y-3 mt-1">
                  <div class="flex items-center space-x-3.5">
                    <div class="w-8 h-8 rounded-full bg-[#d8318a] text-white flex items-center justify-center flex-shrink-0 text-xs shadow-sm">
                      <i class="fa-solid fa-layer-group"></i>
                    </div>
                    <div>
                      <p class="text-sm md:text-base font-bold text-[#1c1917] leading-none">Epidermide</p>
                      <p class="text-xs text-[#57534e] mt-0.5">(strato più superficiale)</p>
                    </div>
                  </div>

                  <div class="flex items-center space-x-3.5">
                    <div class="w-8 h-8 rounded-full bg-[#d8318a] text-white flex items-center justify-center flex-shrink-0 text-xs shadow-sm">
                      <i class="fa-solid fa-water"></i>
                    </div>
                    <div>
                      <p class="text-sm md:text-base font-bold text-[#1c1917] leading-none">Derma</p>
                      <p class="text-xs text-[#57534e] mt-0.5">(strato intermedio — target PMU)</p>
                    </div>
                  </div>

                  <div class="flex items-center space-x-3.5">
                    <div class="w-8 h-8 rounded-full bg-[#d8318a] text-white flex items-center justify-center flex-shrink-0 text-xs shadow-sm">
                      <i class="fa-solid fa-braille"></i>
                    </div>
                    <div>
                      <p class="text-sm md:text-base font-bold text-[#1c1917] leading-none">Ipoderma</p>
                      <p class="text-xs text-[#57534e] mt-0.5">(tessuto sottocutaneo)</p>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Center/Right: Perfectly Sized 3D Skin Cutaway with 100% Mathematically Aligned Brackets (58%) -->
              <div class="w-[58%] flex items-center justify-center">
                <div class="relative flex items-center" style="height: 310px;">
                  <!-- 3D Skin Cube (Constrained to 310px height, clean breathing room) -->
                  <img src="img/anatomy_skin_3d_cube.png" 
                       class="h-full w-auto select-none pointer-events-none" 
                       style="filter: drop-shadow(0 16px 28px rgba(0,0,0,0.10));"
                       alt="3D Skin Cutaway Pro">

                  <!-- Exact Layer-Aligned Brackets Container matching the 310px height -->
                  <div class="relative h-full flex flex-col justify-start ml-3 select-none" style="width: 140px;">
                    <!-- Hair Spacer (16.6%) -->
                    <div style="height: 16.6%;"></div>

                    <!-- Epidermide Bracket (16.1%) -->
                    <div style="height: 16.1%;" class="flex items-center space-x-2.5">
                      <svg width="10" height="100%" viewBox="0 0 10 100" preserveAspectRatio="none" fill="none" class="h-full w-2.5 flex-shrink-0">
                        <path d="M1 2 H8 V98 H1" stroke="#d8318a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
                      </svg>
                      <span class="font-bold text-sm tracking-tight text-[#1c1917]">Epidermide</span>
                    </div>

                    <!-- Derma Bracket (33.7%) -->
                    <div style="height: 33.7%;" class="flex items-center space-x-2.5">
                      <svg width="10" height="100%" viewBox="0 0 10 100" preserveAspectRatio="none" fill="none" class="h-full w-2.5 flex-shrink-0">
                        <path d="M1 2 H8 V98 H1" stroke="#d8318a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
                      </svg>
                      <span class="font-bold text-sm tracking-tight text-[#1c1917]">Derma</span>
                    </div>

                    <!-- Ipoderma Bracket (17.6%) -->
                    <div style="height: 17.6%;" class="flex items-center space-x-2.5">
                      <svg width="10" height="100%" viewBox="0 0 10 100" preserveAspectRatio="none" fill="none" class="h-full w-2.5 flex-shrink-0">
                        <path d="M1 2 H8 V98 H1" stroke="#d8318a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
                      </svg>
                      <span class="font-bold text-sm tracking-tight text-[#1c1917]">Ipoderma</span>
                    </div>

                    <!-- Bottom Spacer (16.0%) -->
                    <div style="height: 16.0%;"></div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Bottom Line and Category -->
            <div class="flex items-center space-x-3">
              <div class="w-10 h-[2px] bg-[#d8318a]"></div>
              <p class="header-meta text-[#78716c]">ANATOMIA DELLA PELLE</p>
            </div>
          </div>`
  },

  {
    num: '13',
    cat: 'SLIDE 13 (REF 5 CANVA) — STATEMENT BLUSH',
    title: '«La pelle non è solo ciò che vediamo, ma tutto ciò che fa per noi.»',
    desc: 'Fondo rosa blush (#F1B5CB), testo editoriale gigante con accento antique rose (#a55572) e macro originale della modella.',
    thumb: 'ref_crops/ref_slide_05.png',
    refCrop: 'ref_crops/ref_slide_05.png',
    render: () => `<div class="w-full h-full relative flex p-0 select-none overflow-hidden text-[#0b090a]" style="background-color: #F1B5CB;">
            <!-- Top Right Slide Number matching reference -->
            <div class="absolute top-7 right-10 text-xs md:text-sm font-bold tracking-wider text-[#3d2b27] z-30">
              13
            </div>

            <div class="flex w-full h-full items-stretch">
              <!-- Left Column (48%) — Giant Magazine Editorial Typography -->
              <div class="w-[48%] p-10 md:p-14 flex flex-col justify-between z-20">
                <div></div>

                <div class="my-auto py-2">
                  <h2 style="line-height:1.15" class="serif-title text-3xl md:text-4xl lg:text-[3.25rem] text-[#0b090a] font-normal leading-[1.12] tracking-tight mb-5">
                    La pelle non è solo<br>ciò che vediamo,
                  </h2>

                  <h1 class="serif-title text-6xl md:text-7xl lg:text-[5.4rem] leading-[1.0] text-[#a55572] font-normal tracking-tight" style="font-style: italic;">
                    ma tutto<br>ciò che<br>fa per noi.
                  </h1>
                </div>

                <!-- Bottom Line and Tag -->
                <div class="flex items-center space-x-3 mt-4">
                  <div style="width: 44px; height: 2px; background: #a55572;"></div>
                  <p class="header-meta text-[#3d2b27] text-[10px] md:text-[11px] tracking-[0.22em] font-semibold uppercase">
                    ANATOMIA DELLA PELLE
                  </p>
                </div>
              </div>

              <!-- Right Column (54%) with Seamless Feathered Macro Face -->
              <div class="absolute right-0 top-0 bottom-0 w-[54%] h-full overflow-hidden flex z-10 pointer-events-none"
                   style="-webkit-mask-image: linear-gradient(to right, transparent 0%, rgba(0,0,0,0.6) 8%, #000 20%); mask-image: linear-gradient(to right, transparent 0%, rgba(0,0,0,0.6) 8%, #000 20%);">
                <img src="img/slide05_macro_model.jpg" 
                     alt="Dettaglio macro occhio e pelle con lentiggini" 
                     class="w-full h-full object-cover object-right">
              </div>
            </div>
          </div>`
  },

  {
    num: '14',
    cat: 'SLIDE 14 (REF 6 CANVA) — CELLULE PRINCIPALI',
    title: 'Le cellule principali',
    desc: '4 micrografie reali ad alta risoluzione con cornici circolari rosa (#f48fb1) e tipografia Cormorant.',
    thumb: 'ref_crops/ref_slide_06.png',
    refCrop: 'ref_crops/ref_slide_06.png',
    render: () => `<div class="w-full h-full bg-[#faf7f2] relative flex flex-col justify-between p-8 md:p-12 select-none overflow-hidden text-[#171412]">
            <!-- Header -->
            <div class="flex justify-between items-start z-20">
              <div>
                <h2 class="serif-title text-4xl md:text-5xl lg:text-[4.2rem] text-[#171412] mb-2 leading-[0.96]">
                  Le cellule<br><span class="pink-italic">principali</span>
                </h2>
                <p class="text-xs md:text-sm text-[#292524] max-w-lg leading-[1.45]">
                  Le cellule di tipo diverso, ognuna con un ruolo specifico che garantisce il corretto funzionamento della pelle.
                </p>
              </div>
              <p class="header-meta">MODULO 1 &nbsp;|&nbsp; FOUNDATION &nbsp;&nbsp; <strong class="text-[#1c1917] text-sm">14</strong></p>
            </div>

            <!-- 4 Microscope Circles: High-Res Real Cutouts from Reference Image -->
            <div class="grid grid-cols-4 gap-4 my-auto pt-2 w-full items-center">
              <!-- Cell 1: Cheratinociti -->
              <div class="flex flex-col items-center text-center">
                <div class="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden p-0.5 bg-white border-2 border-[#f48fb1]/60 shadow-[0_8px_20px_rgba(216,49,138,0.12)] mb-3 flex items-center justify-center">
                  <img src="img/cell_keratinocyte_pro.png" class="w-full h-full object-cover" alt="Cheratinociti">
                </div>
                <h3 class="text-sm md:text-base font-bold text-[#1c1917] mb-0.5">Cheratinociti</h3>
                <p class="text-[11px] md:text-xs text-[#57534e]">I cheratinociti formano lo strato</p>
              </div>

              <!-- Cell 2: Melanociti -->
              <div class="flex flex-col items-center text-center">
                <div class="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden p-0.5 bg-white border-2 border-[#f48fb1]/60 shadow-[0_8px_20px_rgba(216,49,138,0.12)] mb-3 flex items-center justify-center">
                  <img src="img/cell_melanocyte_pro.png" class="w-full h-full object-cover" alt="Melanociti">
                </div>
                <h3 class="text-sm md:text-base font-bold text-[#1c1917] mb-0.5">Melanociti</h3>
                <p class="text-[11px] md:text-xs text-[#57534e]">Sintetizzano la melanina</p>
              </div>

              <!-- Cell 3: Fibroblasti -->
              <div class="flex flex-col items-center text-center">
                <div class="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden p-0.5 bg-white border-2 border-[#f48fb1]/60 shadow-[0_8px_20px_rgba(216,49,138,0.12)] mb-3 flex items-center justify-center">
                  <img src="img/cell_fibroblast_pro.png" class="w-full h-full object-cover" alt="Fibroblasti">
                </div>
                <h3 class="text-sm md:text-base font-bold text-[#1c1917] mb-0.5">Fibroblasti</h3>
                <p class="text-[11px] md:text-xs text-[#57534e]">Produzione di collagene ed elastina</p>
              </div>

              <!-- Cell 4: Cellule di Langerhans (with elegant divider before it) -->
              <div class="flex flex-col items-center text-center relative">
                <!-- Hairline vertical divider on the left of cell 4 as in reference -->
                <div class="hidden md:block absolute -left-2 top-4 bottom-4 w-[1px] bg-[#e7e5e4]"></div>
                <div class="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden p-0.5 bg-white border-2 border-[#f48fb1]/60 shadow-[0_8px_20px_rgba(216,49,138,0.12)] mb-3 flex items-center justify-center">
                  <img src="img/cell_langerhans_pro.png" class="w-full h-full object-cover" alt="Cellule di Langerhans">
                </div>
                <h3 class="text-sm md:text-base font-bold text-[#1c1917] mb-0.5">Cellule di Langerhans</h3>
                <p class="text-[11px] md:text-xs text-[#57534e]">Difesa immunitaria cutanea</p>
              </div>
            </div>

            <!-- Bottom Line and Category -->
            <div class="flex items-center space-x-3">
              <div class="w-10 h-[2px] bg-[#d8318a]"></div>
              <p class="header-meta text-[#78716c]">ANATOMIA DELLA PELLE</p>
            </div>
          </div>`
  },

  {
    num: '15',
    cat: 'SLIDE 15 (REF 7 CANVA) — ANNESSI CUTANEI',
    title: 'Gli annessi cutanei',
    desc: '4 elementi con icone SVG e macro occhio ad alta risoluzione originale Canva con taglio diagonale.',
    thumb: 'ref_crops/ref_slide_07.png',
    refCrop: 'ref_crops/ref_slide_07.png',
    render: () => `<div class="w-full h-full bg-[#faf7f2] relative flex flex-col justify-between p-10 md:p-14 select-none overflow-hidden text-[#171412]">
            <!-- Sfondo ad alta definizione con macro occhio e taglio diagonale originale -->
            <img src="img/slide07_macro_eye.jpg" class="absolute inset-0 w-full h-full object-cover pointer-events-none select-none z-0" style="object-position: right bottom;" alt="Macro occhio e annessi cutanei">

            <div class="flex justify-between items-center z-20">
              <p class="header-meta">ANATOMIA DELLA PELLE</p>
              <p class="header-meta">MODULO 1 &nbsp;|&nbsp; FOUNDATION &nbsp;&nbsp; <strong class="text-[#1c1917] text-sm">15</strong></p>
            </div>

            <div class="flex w-full flex-grow items-center my-auto z-10">
              <div class="w-[58%] max-w-xl flex flex-col justify-center pr-6 py-2">
                <h2 class="serif-title text-4xl md:text-5xl lg:text-[4.2rem] text-[#171412] mb-3 leading-[0.96]">
                  Gli annessi <span class="pink-italic">cutanei</span>
                </h2>
                <p class="text-xs md:text-sm text-[#292524] mb-6 max-w-md leading-[1.45]">
                  Gli annessi cutanei sono strutture connesse alla pelle e che partecipano alla sua funzione, contribuendo alla...
                </p>

                <!-- 4 Items with SVG Icons -->
                <div class="flex flex-col space-y-3.5 max-w-sm">
                  <div class="flex items-center space-x-3.5">
                    <div class="w-8 h-8 rounded-full bg-[#d8318a] text-white flex items-center justify-center flex-shrink-0 text-xs shadow-sm">
                      <i class="fa-solid fa-feather"></i>
                    </div>
                    <div>
                      <h4 class="text-sm font-bold text-[#1c1917]">Peli</h4>
                      <p class="text-xs text-[#57534e]">Proteggono da insulti termici</p>
                    </div>
                  </div>

                  <div class="flex items-center space-x-3.5">
                    <div class="w-8 h-8 rounded-full bg-[#d8318a] text-white flex items-center justify-center flex-shrink-0 text-xs shadow-sm">
                      <i class="fa-solid fa-hand-sparkles"></i>
                    </div>
                    <div>
                      <h4 class="text-sm font-bold text-[#1c1917]">Unghie</h4>
                      <p class="text-xs text-[#57534e]">Proteggono da traumi</p>
                    </div>
                  </div>

                  <div class="flex items-center space-x-3.5">
                    <div class="w-8 h-8 rounded-full bg-[#d8318a] text-white flex items-center justify-center flex-shrink-0 text-xs shadow-sm">
                      <i class="fa-solid fa-droplet"></i>
                    </div>
                    <div>
                      <h4 class="text-sm font-bold text-[#1c1917]">Ghiandole sebacee</h4>
                      <p class="text-xs text-[#57534e]">Lubrificano ed isolano</p>
                    </div>
                  </div>

                  <div class="flex items-center space-x-3.5">
                    <div class="w-8 h-8 rounded-full bg-[#d8318a] text-white flex items-center justify-center flex-shrink-0 text-xs shadow-sm">
                      <i class="fa-solid fa-temperature-arrow-down"></i>
                    </div>
                    <div>
                      <h4 class="text-sm font-bold text-[#1c1917]">Ghiandole sudoripare</h4>
                      <p class="text-xs text-[#57534e]">Regolano il microclima cutaneo</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="flex items-center space-x-3 z-20">
              <div class="w-10 h-[2px] bg-[#d8318a]"></div>
              <p class="header-meta text-[#78716c]">ANATOMIA DELLA PELLE</p>
            </div>
          </div>`
  },

  {
    num: '16',
    cat: 'SLIDE 16 (REF 8 CANVA) — LE FUNZIONI DELLA PELLE',
    title: 'Le funzioni della pelle',
    desc: 'Diagramma a 4 petali concentrici di Venn in trasparenza rosa con citazione in corsivo magenta.',
    thumb: 'ref_crops/ref_slide_08.png',
    refCrop: 'ref_crops/ref_slide_08.png',
    render: () => `<div class="w-full h-full bg-[#faf7f2] relative flex flex-col justify-between p-10 md:p-14 select-none overflow-hidden text-[#171412]">
            <div class="flex justify-between items-center z-20">
              <p class="header-meta">ANATOMIA DELLA PELLE</p>
              <p class="header-meta">MODULO 1 &nbsp;|&nbsp; FOUNDATION &nbsp;&nbsp; <strong class="text-[#1c1917] text-sm">16</strong></p>
            </div>

            <div class="flex w-full flex-grow items-center justify-between gap-10 my-auto z-10">
              <div class="w-[52%] flex flex-col justify-center">
                <h2 class="serif-title text-4xl md:text-5xl lg:text-[4.2rem] text-[#171412] mb-4 leading-[0.96]">
                  Le funzioni<br><span class="pink-italic">della pelle</span>
                </h2>
                <p class="text-xs md:text-sm text-[#292524] mb-5 max-w-md leading-[1.45]">
                  La pelle è un organo complesso che lavora instancabilmente per proteggerci, regolare la temperatura e permettere la percezione sensoriale.
                </p>
                <p class="serif-title text-xl md:text-2xl text-[#d8318a] italic">
                  Conoscila, amala<br>e proteggila sempre.
                </p>
              </div>

              <!-- Right 4-petal Venn Diagram -->
              <div class="w-[48%] flex items-center justify-center relative">
                <div class="relative w-64 h-64 md:w-80 md:h-80">
                  <div class="absolute top-0 left-1/2 -translate-x-1/2 w-36 h-36 md:w-44 md:h-44 rounded-full bg-[#fbcfe8]/50 border border-[#f48fb1]/60 flex items-center justify-center text-[10px] md:text-xs font-semibold text-[#1c1917] text-center p-2">Protezione</div>
                  <div class="absolute bottom-0 left-1/2 -translate-x-1/2 w-36 h-36 md:w-44 md:h-44 rounded-full bg-[#fbcfe8]/50 border border-[#f48fb1]/60 flex items-center justify-center text-[10px] md:text-xs font-semibold text-[#1c1917] text-center p-2">Sensorialità</div>
                  <div class="absolute left-0 top-1/2 -translate-y-1/2 w-36 h-36 md:w-44 md:h-44 rounded-full bg-[#fbcfe8]/50 border border-[#f48fb1]/60 flex items-center justify-center text-[10px] md:text-xs font-semibold text-[#1c1917] text-center p-2">Termoregolazione</div>
                  <div class="absolute right-0 top-1/2 -translate-y-1/2 w-36 h-36 md:w-44 md:h-44 rounded-full bg-[#fbcfe8]/50 border border-[#f48fb1]/60 flex items-center justify-center text-[10px] md:text-xs font-semibold text-[#1c1917] text-center p-2">Omeostasi</div>
                </div>
              </div>
            </div>

            <div class="flex items-center space-x-3">
              <div class="w-10 h-[2px] bg-[#d8318a]"></div>
              <p class="header-meta text-[#78716c]">ANATOMIA DELLA PELLE</p>
            </div>
          </div>`
  },

  {
    num: '17',
    cat: 'SLIDE 17 (REF 9 CANVA) — STATEMENT OBSIDIAN (1:1 CORRETTA)',
    title: '«La pelle è il nostro primo contatto con il mondo.»',
    desc: 'Sfondo nero puro con modella a tutto schermo fino al bordo destro, testo grande editoriale senza toccare il viso.',
    thumb: 'ref_crops/ref_slide_09.png',
    refCrop: 'ref_crops/ref_slide_09.png',
    render: () => `
          <div class="w-full h-full bg-[#000000] relative flex flex-col justify-between p-[3.5cqw] select-none overflow-hidden text-white">
            <!-- Full-bleed Model Photo: Anchored to 100% right edge, zero black gap -->
            <div class="absolute inset-0 w-full h-full z-0 pointer-events-none select-none overflow-hidden">
              <img src="img/slide09_model.jpg" 
                   alt="Profilo donna pelle luminosa su sfondo nero" 
                   class="w-full h-full object-cover object-right">
            </div>

            <!-- Top Header matching reference e4341e30 -->
            <div class="flex justify-between items-center z-20 w-full px-1">
              <p class="header-meta text-[#a89f97] text-[1.1cqw] tracking-[0.20em]">FRIDUCHAS ACADEMY</p>
              <p class="header-meta text-white font-bold text-[1.2cqw] tracking-wider">17</p>
            </div>

            <!-- Main Title Area: Calibrated Grand Editorial -->
            <div class="my-auto z-20 py-1 pl-2 max-w-[560px]">
              <h1 class="serif-title text-white font-normal select-none" 
                  style="font-style: normal; font-size: 4.85rem; line-height: 0.93; letter-spacing: -0.02em;">
                La pelle<br>
                è il nostro<br>
                primo contatto<br>
                con il <span style="color: #a55572; font-style: italic;">mondo.</span>
              </h1>
            </div>

            <!-- Bottom Accent Bar and Category matching reference -->
            <div class="flex flex-col space-y-[0.6cqw] z-20 pl-1">
              <div style="width: 3.5cqw; height: 2px; background: #a55572;"></div>
              <p class="header-meta text-[#a89f97] text-[1.0cqw] tracking-[0.22em] uppercase">ANATOMIA DELLA PELLE</p>
            </div>
          </div>
        `
  },

  {
    num: '18',
    cat: 'SLIDE 18 — PROFONDITÀ CLINICA',
    title: 'La profondità ideale del pigmento',
    desc: 'Target biologico nel derma papillare (0.08–0.15 mm). Confronto clinico tra impianto epidermico, target PMU e derma profondo.',
    thumb: 'img/anatomy_skin_3d_cube.png',
    refCrop: 'ref_crops/ref_slide_04.png',
    render: () => `<div class="w-full h-full bg-[#faf7f2] relative flex flex-col justify-between p-10 md:p-14 select-none overflow-hidden text-[#171412]">
            <div class="flex justify-between items-center z-20">
              <p class="header-meta">ANATOMIA DELLA PELLE</p>
              <p class="header-meta">MODULO 1 &nbsp;|&nbsp; FOUNDATION &nbsp;&nbsp; <strong class="text-[#1c1917] text-sm">18</strong></p>
            </div>

            <div class="flex w-full flex-grow items-stretch my-auto z-10">
              <!-- Left Column (54%) -->
              <div class="w-[54%] flex flex-col justify-center pr-6 my-auto py-2">
                <h2 class="serif-title text-4xl md:text-5xl lg:text-[4.2rem] text-[#171412] mb-3 leading-[0.96]">
                  La profondità<br><span class="pink-italic">ideale</span>
                </h2>
                <p class="text-xs md:text-sm text-[#292524] mb-6 max-w-md leading-[1.45]">
                  La stabilità del colore dipende dalla profondità d'impianto. Il derma papillare è l'unico distretto cutaneo che garantisce longevità senza viraggi.
                </p>

                <!-- 3 Editorial Feature Rows with solid Magenta Circle Badges -->
                <div class="flex flex-col space-y-4 max-w-md">
                  <div class="flex items-center space-x-3.5">
                    <div class="w-8 h-8 rounded-full bg-[#f48fb1] text-white flex items-center justify-center flex-shrink-0 text-xs shadow-sm">
                      <i class="fa-solid fa-arrow-up"></i>
                    </div>
                    <div>
                      <h4 class="text-sm font-bold text-[#1c1917]">Superficiale &bull; Epidermide (&lt; 0.05 mm)</h4>
                      <p class="text-xs text-[#57534e]">Espulsione rapida col turnover cellulare (scomparsa in 28gg)</p>
                    </div>
                  </div>

                  <div class="flex items-center space-x-3.5">
                    <div class="w-8 h-8 rounded-full bg-[#d8318a] text-white flex items-center justify-center flex-shrink-0 text-xs shadow-sm">
                      <i class="fa-solid fa-bullseye"></i>
                    </div>
                    <div>
                      <h4 class="text-sm font-bold text-[#1c1917]">Target PMU &bull; Derma Papillare (0.08 – 0.15 mm)</h4>
                      <p class="text-xs text-[#57534e]">Stabilità cromatica, pixel trasparente e degradazione graduale</p>
                    </div>
                  </div>

                  <div class="flex items-center space-x-3.5">
                    <div class="w-8 h-8 rounded-full bg-[#171412] text-white flex items-center justify-center flex-shrink-0 text-xs shadow-sm">
                      <i class="fa-solid fa-triangle-exclamation"></i>
                    </div>
                    <div>
                      <h4 class="text-sm font-bold text-[#1c1917]">Profondo &bull; Ipoderma / Reticolare (&gt; 0.40 mm)</h4>
                      <p class="text-xs text-[#57534e]">Viraggio a grigio/blu (Effetto Tyndall) e allargamento irreversibile</p>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Right Column (46%) with Organic Cutout and 3D Cube -->
              <div class="w-[46%] h-full relative overflow-hidden cut-slide3-pink shadow-2xl flex items-center justify-center bg-[#fdf2f8]">
                <img src="img/slide03_clean_model.jpg" class="w-full h-full object-cover object-top scale-105" alt="Modella profilo beauty">
              </div>
            </div>

            <div class="flex items-center space-x-3 z-20">
              <div class="w-10 h-[2px] bg-[#d8318a]"></div>
              <p class="header-meta text-[#78716c]">ANATOMIA DELLA PELLE</p>
            </div>
          </div>`
  },

  {
    num: '19',
    cat: 'SLIDE 19 — CICLO DI GUARIGIONE',
    title: 'Il ciclo di guarigione della pelle',
    desc: '4 dischi temporali con cornice rosa (#f48fb1): Ossidazione, Desquamazione, Ghost Phase e Stabilizzazione a 28 giorni.',
    thumb: 'img/diagram_healing_cycle.png',
    refCrop: 'ref_crops/ref_slide_06.png',
    render: () => `<div class="w-full h-full bg-[#faf7f2] relative flex flex-col justify-between p-8 md:p-12 select-none overflow-hidden text-[#171412]">
            <!-- Header -->
            <div class="flex justify-between items-start z-20">
              <div>
                <h2 class="serif-title text-4xl md:text-5xl lg:text-[4.2rem] text-[#171412] mb-2 leading-[0.96]">
                  Il ciclo di<br><span class="pink-italic">guarigione</span>
                </h2>
                <p class="text-xs md:text-sm text-[#292524] max-w-lg leading-[1.45]">
                  La rigenerazione epidermica dura 28 giorni. Conoscere le 4 tappe biologiche elimina ansie e guida la corretta cura domiciliare.
                </p>
              </div>
              <div class="flex flex-col items-end">
                <p class="header-meta">FISIOLOGIA DELLA PELLE</p>
                <p class="header-meta">MODULO 1 &nbsp;|&nbsp; FOUNDATION &nbsp;&nbsp; <strong class="text-[#1c1917] text-sm">19</strong></p>
              </div>
            </div>

            <!-- 4 Circular Stage Discs identical to Slide 06 aesthetic -->
            <div class="grid grid-cols-4 gap-6 w-full my-auto z-10 px-2">
              <!-- Disc 1 -->
              <div class="flex flex-col items-center text-center">
                <div class="w-32 h-32 md:w-36 md:h-36 rounded-full border-[3px] border-[#f48fb1] p-1.5 shadow-md bg-white flex flex-col items-center justify-center relative overflow-hidden group">
                  <span class="text-3xl font-normal serif-title text-[#d8318a]">01</span>
                  <span class="text-[10px] uppercase font-bold tracking-widest text-[#78716c] mt-0.5">Giorni 1–3</span>
                </div>
                <h4 class="serif-title text-lg md:text-xl text-[#171412] mt-3">Ossidazione</h4>
                <p class="text-[11px] md:text-xs text-[#57534e] max-w-[170px] leading-snug mt-1">Colore scuro e intenso, lieve edema fisiologico.</p>
              </div>

              <!-- Disc 2 -->
              <div class="flex flex-col items-center text-center">
                <div class="w-32 h-32 md:w-36 md:h-36 rounded-full border-[3px] border-[#f48fb1] p-1.5 shadow-md bg-white flex flex-col items-center justify-center relative overflow-hidden group">
                  <span class="text-3xl font-normal serif-title text-[#d8318a]">02</span>
                  <span class="text-[10px] uppercase font-bold tracking-widest text-[#78716c] mt-0.5">Giorni 4–7</span>
                </div>
                <h4 class="serif-title text-lg md:text-xl text-[#171412] mt-3">Desquamazione</h4>
                <p class="text-[11px] md:text-xs text-[#57534e] max-w-[170px] leading-snug mt-1">Distacco spontaneo delle pellicine: divieto di strappo.</p>
              </div>

              <!-- Disc 3 -->
              <div class="flex flex-col items-center text-center">
                <div class="w-32 h-32 md:w-36 md:h-36 rounded-full border-[3px] border-[#f48fb1] p-1.5 shadow-md bg-white flex flex-col items-center justify-center relative overflow-hidden group">
                  <span class="text-3xl font-normal serif-title text-[#d8318a]">03</span>
                  <span class="text-[10px] uppercase font-bold tracking-widest text-[#78716c] mt-0.5">Giorni 8–14</span>
                </div>
                <h4 class="serif-title text-lg md:text-xl text-[#171412] mt-3">Ghost Phase</h4>
                <p class="text-[11px] md:text-xs text-[#57534e] max-w-[170px] leading-snug mt-1">Il nuovo strato corneo opacizza: il colore sembra sparito.</p>
              </div>

              <!-- Disc 4 -->
              <div class="flex flex-col items-center text-center">
                <div class="w-32 h-32 md:w-36 md:h-36 rounded-full border-[3px] border-[#d8318a] p-1.5 shadow-md bg-[#fdf2f8] flex flex-col items-center justify-center relative overflow-hidden group">
                  <span class="text-3xl font-normal serif-title text-[#d8318a]">04</span>
                  <span class="text-[10px] uppercase font-bold tracking-widest text-[#d8318a] mt-0.5">Giorno 28</span>
                </div>
                <h4 class="serif-title text-lg md:text-xl text-[#171412] mt-3">Stabilizzazione</h4>
                <p class="text-[11px] md:text-xs text-[#57534e] max-w-[170px] leading-snug mt-1">Riemersione del tono reale: momento per il ritocco.</p>
              </div>
            </div>

            <!-- Footer -->
            <div class="flex items-center space-x-3 z-20">
              <div class="w-10 h-[2px] bg-[#d8318a]"></div>
              <p class="header-meta text-[#78716c]">FISIOLOGIA DELLA PELLE</p>
            </div>
          </div>`
  },

  {
    num: '20',
    cat: 'SLIDE 20 — TIPOLOGIE CUTANEE',
    title: 'Tipologie cutanee e tecnica',
    desc: '4 colonne editoriali pulite con numeri Playfair Display e raccomandazione tecnica d\'elezione.',
    thumb: 'img/texture_swatch.jpg',
    refCrop: 'ref_crops/ref_slide_02.png',
    render: () => `<div class="w-full h-full bg-[#faf7f2] relative flex flex-col justify-between p-10 md:p-14 select-none overflow-hidden text-[#171412]">
            <div class="flex justify-between items-center z-20">
              <p class="header-meta">DIAGNOSI CLINICA</p>
              <p class="header-meta">MODULO 1 &nbsp;|&nbsp; FOUNDATION &nbsp;&nbsp; <strong class="text-[#1c1917] text-sm">20</strong></p>
            </div>

            <div class="flex w-full flex-grow items-stretch my-auto z-10">
              <!-- Left Column: 56% -->
              <div class="w-[56%] flex flex-col justify-center pr-6 my-auto py-2">
                <h2 class="serif-title text-4xl md:text-5xl lg:text-[4.2rem] text-[#171412] mb-5 leading-[0.96]">
                  Tipologia di pelle<br><span class="pink-italic">e tecnica d'elezione</span>
                </h2>

                <!-- 4 Rows with Large Editorial Numerals (As in Slide 02) -->
                <div class="flex flex-col space-y-3.5">
                  <div class="flex items-start space-x-4">
                    <span class="text-xl md:text-2xl font-semibold text-[#c0568f] min-w-[32px]">01</span>
                    <div>
                      <h4 class="text-sm font-bold text-[#1c1917]">Pelle Normale / Mista</h4>
                      <p class="text-xs text-[#57534e]">Ideale per ogni tecnica: pelo a pelo (Hair Stroke), Powder e Combo.</p>
                    </div>
                  </div>

                  <div class="flex items-start space-x-4">
                    <span class="text-xl md:text-2xl font-semibold text-[#c0568f] min-w-[32px]">02</span>
                    <div>
                      <h4 class="text-sm font-bold text-[#1c1917]">Pelle Grassa con Pori Dilatati</h4>
                      <p class="text-xs text-[#57534e]">Il sebo allarga il pelo: <strong>scelta d'elezione Powder Brows (Pixel)</strong>.</p>
                    </div>
                  </div>

                  <div class="flex items-start space-x-4">
                    <span class="text-xl md:text-2xl font-semibold text-[#c0568f] min-w-[32px]">03</span>
                    <div>
                      <h4 class="text-sm font-bold text-[#1c1917]">Pelle Sottile e Sensibile</h4>
                      <p class="text-xs text-[#57534e]">Capillari reattivi: richiede aghi nano 0.25 mm e pressione piuma.</p>
                    </div>
                  </div>

                  <div class="flex items-start space-x-4">
                    <span class="text-xl md:text-2xl font-semibold text-[#c0568f] min-w-[32px]">04</span>
                    <div>
                      <h4 class="text-sm font-bold text-[#1c1917]">Pelle Matura e Atrofica</h4>
                      <p class="text-xs text-[#57534e]">Minore elasticità: vietati passaggi ripetuti; optare per sfumatura soft.</p>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Right Column (44%) Swatch Cutout -->
              <div class="w-[44%] h-full relative overflow-hidden cut-slide2-swatch shadow-inner">
                <img src="img/texture_swatch.jpg" class="w-full h-full object-cover object-center scale-105" alt="Texture pelle e siero">
              </div>
            </div>

            <div class="flex items-center space-x-3 z-20">
              <div class="w-10 h-[2px] bg-[#d8318a]"></div>
              <p class="header-meta text-[#78716c]">DIAGNOSI CLINICA</p>
            </div>
          </div>`
  },

  {
    num: '21',
    cat: 'SLIDE 21 — FITZPATRICK SCALE',
    title: 'I fototipi di Fitzpatrick',
    desc: 'Classificazione dermatologica della melanina (I–VI) con modella beauty e campioni colore incarnato.',
    thumb: 'img/ai_cover_model.jpg',
    refCrop: 'ref_crops/ref_slide_01.png',
    render: () => `<div class="w-full h-full bg-[#faf7f2] relative flex flex-col justify-between p-10 md:p-14 select-none overflow-hidden text-[#171412]">
            <div class="flex justify-between items-center z-20">
              <p class="header-meta">ANALISI DELLA PELLE</p>
              <p class="header-meta">MODULO 1 &nbsp;|&nbsp; FOUNDATION &nbsp;&nbsp; <strong class="text-[#1c1917] text-sm">21</strong></p>
            </div>

            <div class="flex w-full flex-grow items-stretch my-auto z-10">
              <!-- Left Column (54%) -->
              <div class="w-[54%] flex flex-col justify-center pr-6 my-auto py-2">
                <h2 class="serif-title text-4xl md:text-5xl lg:text-[4.2rem] text-[#171412] mb-3 leading-[0.96]">
                  I fototipi di<br><span class="pink-italic">Fitzpatrick</span>
                </h2>
                <p class="text-xs md:text-sm text-[#292524] mb-5 max-w-md leading-[1.45]">
                  La concentrazione di feomelanina ed eumelanina determina la tolleranza solare e agisce come filtro ottico sul pigmento guarito.
                </p>

                <!-- 6 Minimalist Tone Chips -->
                <div class="grid grid-cols-2 gap-x-4 gap-y-3 max-w-md">
                  <div class="flex items-center space-x-3">
                    <span class="w-7 h-7 rounded-full bg-[#fde8e8] border border-[#fca5a5] flex items-center justify-center text-[10px] font-bold text-[#991b1b]">I</span>
                    <div>
                      <h5 class="text-xs font-bold text-[#1c1917]">Celtico</h5>
                      <p class="text-[10px] text-[#57534e]">Efelidi, zero abbronzatura. Usare toni caldi.</p>
                    </div>
                  </div>

                  <div class="flex items-center space-x-3">
                    <span class="w-7 h-7 rounded-full bg-[#fef3c7] border border-[#fde68a] flex items-center justify-center text-[10px] font-bold text-[#92400e]">II</span>
                    <div>
                      <h5 class="text-xs font-bold text-[#1c1917]">Nordico</h5>
                      <p class="text-[10px] text-[#57534e]">Capelli chiari, occhi chiari. Base neutro-calda.</p>
                    </div>
                  </div>

                  <div class="flex items-center space-x-3">
                    <span class="w-7 h-7 rounded-full bg-[#fed7aa] border border-[#fdba74] flex items-center justify-center text-[10px] font-bold text-[#9a3412]">III</span>
                    <div>
                      <h5 class="text-xs font-bold text-[#1c1917]">Mediterraneo</h5>
                      <p class="text-[10px] text-[#57534e]">Carnagione media, massima versatilità.</p>
                    </div>
                  </div>

                  <div class="flex items-center space-x-3">
                    <span class="w-7 h-7 rounded-full bg-[#e0e7ff] border border-[#a5b4fc] flex items-center justify-center text-[10px] font-bold text-[#3730a3]">IV</span>
                    <div>
                      <h5 class="text-xs font-bold text-[#1c1917]">Olivastro</h5>
                      <p class="text-[10px] text-[#57534e]">Sottotono freddo: aggiungere correttivo caldo.</p>
                    </div>
                  </div>

                  <div class="flex items-center space-x-3">
                    <span class="w-7 h-7 rounded-full bg-[#d7b49e] border border-[#b08968] flex items-center justify-center text-[10px] font-bold text-[#43281c]">V</span>
                    <div>
                      <h5 class="text-xs font-bold text-[#1c1917]">Mediorientale</h5>
                      <p class="text-[10px] text-[#57534e]">Pelle scura: rischio viraggio a cenere.</p>
                    </div>
                  </div>

                  <div class="flex items-center space-x-3">
                    <span class="w-7 h-7 rounded-full bg-[#3d2b24] border border-[#211510] flex items-center justify-center text-[10px] font-bold text-white">VI</span>
                    <div>
                      <h5 class="text-xs font-bold text-[#1c1917]">Ebano</h5>
                      <p class="text-[10px] text-[#57534e]">Attenzione a iperpigmentazione e traumi.</p>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Right Column (46%) Model Cutout -->
              <div class="w-[46%] h-full relative overflow-hidden cut-slide1-pink shadow-2xl">
                <img src="img/slide01_model_layer.png" class="w-full h-full object-cover object-top" alt="Modella Fototipi">
              </div>
            </div>

            <div class="flex items-center space-x-3 z-20">
              <div class="w-10 h-[2px] bg-[#d8318a]"></div>
              <p class="header-meta text-[#78716c]">ANALISI DELLA PELLE</p>
            </div>
          </div>`
  },

  {
    num: '22',
    cat: 'SLIDE 22 — OPENER COLORIMETRIA',
    title: 'Colorimetria e Pigmentologia',
    desc: 'Apertura ufficiale del Capitolo 1.3: la scienza chimica del colore applicata alla biologia cutanea.',
    thumb: 'img/cover_model.jpg',
    refCrop: 'ref_crops/ref_slide_01.png',
    render: () => `<div class="w-full h-full bg-[#faf7f2] relative flex p-10 md:p-14 select-none overflow-hidden text-[#171412]">
            <!-- Left Column (54%) -->
            <div class="w-[54%] h-full flex flex-col justify-between pr-4 z-20">
              <div>
                <p class="header-meta">CAPITOLO 1.3 &bull; FONDAMENTI</p>
              </div>

              <div class="my-auto py-2">
                <svg width="64" height="20" viewBox="0 0 64 20" class="mb-4 overflow-visible" aria-hidden="true">
                  <path d="M2,15.5 C15,12.2 33,6.2 58,4.2 C61.2,4.0 62.2,6.2 59.5,8.2 C47,13.6 25,16.4 6,17.4 C2.5,17.6 0.6,16.2 2,15.5 Z" fill="#f48fb1" opacity="0.34" style="filter: blur(1.2px);"></path>
                  <path d="M5,14.8 C19,11.6 37,6.0 56.5,4.6 C59.4,4.4 60.2,6.5 57.6,8.0 C45,12.6 26,15.0 9,16.0 C5.6,16.2 3.8,15.3 5,14.8 Z" fill="#e5639c" opacity="0.52"></path>
                  <path d="M20,12.2 C33,9.2 46,6.0 56.2,5.3 C58.3,5.2 58.8,6.8 56.8,7.9 C47.5,11.0 34,12.8 22,13.4 C19.5,13.5 18.6,12.6 20,12.2 Z" fill="#c93678" opacity="0.72"></path>
                </svg>

                <h1 class="serif-title text-5xl md:text-6xl lg:text-[5.5rem] text-[#171412] leading-[0.94] tracking-tight mb-5">
                  Colorimetria<br><span class="pink-italic">e pigmentologia</span>
                </h1>

                <p class="text-xs md:text-sm text-[#292524] max-w-md leading-[1.5] mb-4">
                  Il colore non si sceglie ad occhio. Il risultato guarito è la fusione algebrica tra la chimica del pigmento e la luce filtrata dal sottotono biologico della pelle.
                </p>

                <div class="flex items-center space-x-3 text-xs text-[#d8318a] font-semibold tracking-wide uppercase">
                  <span>Itten</span> &bull; <span>Sottotono</span> &bull; <span>Neutralizzazione</span>
                </div>
              </div>

              <div class="flex items-center space-x-3">
                <div class="w-10 h-[2px] bg-[#d8318a]"></div>
                <p class="header-meta text-[#78716c]">MODULO 1 &bull; FOUNDATION</p>
              </div>
            </div>

            <!-- Right Column (46%) Model Layer -->
            <div class="w-[46%] h-full relative overflow-hidden cut-slide1-pink shadow-2xl">
              <img src="img/slide01_model_layer.png" class="w-full h-full object-cover object-top" alt="Modella Colorimetria">
            </div>
          </div>`
  },

  {
    num: '23',
    cat: 'SLIDE 23 — CERCHIO DI ITTEN',
    title: 'Il cerchio cromatico di Itten',
    desc: 'La ruota cromatica dei primari, secondari e la legge dei complementari neutralizzanti.',
    thumb: 'img/diagram_color_wheel.png',
    refCrop: 'ref_crops/ref_slide_08.png',
    render: () => `<div class="w-full h-full bg-[#faf7f2] relative flex flex-col justify-between p-10 md:p-14 select-none overflow-hidden text-[#171412]">
            <div class="flex justify-between items-center z-20">
              <p class="header-meta">COLORIMETRIA APPLICATA</p>
              <p class="header-meta">MODULO 1 &nbsp;|&nbsp; FOUNDATION &nbsp;&nbsp; <strong class="text-[#1c1917] text-sm">23</strong></p>
            </div>

            <div class="flex w-full flex-grow items-stretch my-auto z-10">
              <!-- Left Column: 54% -->
              <div class="w-[54%] flex flex-col justify-center pr-6 my-auto py-2">
                <h2 class="serif-title text-4xl md:text-5xl lg:text-[4.2rem] text-[#171412] mb-3 leading-[0.96]">
                  Il cerchio di <span class="pink-italic">Itten</span>
                </h2>
                <p class="text-xs md:text-sm text-[#292524] mb-5 max-w-md leading-[1.45]">
                  La base di ogni miscela: i colori opposti sono complementari. Quando entrano in contatto nel tessuto cutaneo, si annullano e bilanciano reciprocamente.
                </p>

                <!-- 3 Editorial Rows with Badges -->
                <div class="flex flex-col space-y-3.5 max-w-md">
                  <div class="flex items-center space-x-3.5">
                    <div class="w-8 h-8 rounded-full bg-[#d8318a] text-white flex items-center justify-center flex-shrink-0 text-xs shadow-sm">
                      <i class="fa-solid fa-palette"></i>
                    </div>
                    <div>
                      <h4 class="text-sm font-bold text-[#1c1917]">Colori Primari: Giallo &bull; Rosso &bull; Blu</h4>
                      <p class="text-xs text-[#57534e]">Colori puri base. Il blu ha la molecola più stabile e fredda.</p>
                    </div>
                  </div>

                  <div class="flex items-center space-x-3.5">
                    <div class="w-8 h-8 rounded-full bg-[#d8318a] text-white flex items-center justify-center flex-shrink-0 text-xs shadow-sm">
                      <i class="fa-solid fa-shapes"></i>
                    </div>
                    <div>
                      <h4 class="text-sm font-bold text-[#1c1917]">Colori Secondari: Arancio &bull; Verde &bull; Viola</h4>
                      <p class="text-xs text-[#57534e]">Nati dall'unione dei primari: i veri correttivi per i viraggi.</p>
                    </div>
                  </div>

                  <div class="flex items-center space-x-3.5">
                    <div class="w-8 h-8 rounded-full bg-[#d8318a] text-white flex items-center justify-center flex-shrink-0 text-xs shadow-sm">
                      <i class="fa-solid fa-arrows-rotate"></i>
                    </div>
                    <div>
                      <h4 class="text-sm font-bold text-[#1c1917]">La Legge dei Complementari (Neutralizzazione)</h4>
                      <p class="text-xs text-[#57534e]">L'arancio annulla il grigio; l'oliva corregge il rosso.</p>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Right Column (46%) Floating Color Wheel -->
              <div class="w-[46%] h-full flex items-center justify-center relative">
                <div class="w-72 h-72 md:w-80 md:h-80 relative flex items-center justify-center">
                  <img src="img/diagram_color_wheel.png" class="w-full h-full object-contain drop-shadow-xl" alt="Ruota cromatica Itten">
                </div>
              </div>
            </div>

            <div class="flex items-center space-x-3 z-20">
              <div class="w-10 h-[2px] bg-[#d8318a]"></div>
              <p class="header-meta text-[#78716c]">COLORIMETRIA SCIENTIFICA</p>
            </div>
          </div>`
  },

  {
    num: '24',
    cat: 'SLIDE 24 — STATEMENT BLUSH',
    title: '«Il fototipo è in superficie, il sottotono decide il colore.»',
    desc: 'Layout editoriale su fondo blush (#F1B5CB) con macro occhio e formula aurea in corsivo magenta.',
    thumb: 'img/slide05_macro_model.jpg',
    refCrop: 'ref_crops/ref_slide_05.png',
    render: () => `<div class="w-full h-full relative select-none overflow-hidden flex flex-col justify-between p-10 md:p-14" style="background-color: #F1B5CB;">
            <!-- Header matching slide 5 -->
            <div class="flex justify-between items-center z-20">
              <p class="header-meta text-[#171412]/75">FILOSOFIA DEL COLORE</p>
              <p class="header-meta text-[#171412]/75">MODULO 1 &nbsp;|&nbsp; FOUNDATION &nbsp;&nbsp; <strong class="text-[#1c1917] text-sm">24</strong></p>
            </div>

            <!-- Main Content Area with Model Right and Quote Left -->
            <div class="flex w-full flex-grow items-center z-10">
              <!-- Left Column: Giant Editorial Serif Statement -->
              <div class="w-[58%] flex flex-col justify-center pr-6 py-2">
                <h1 class="serif-title text-[#171412] leading-[0.94] tracking-tight mb-5" style="font-size: clamp(34px, 4.4cqw, 62px);">
                  «Il fototipo vive<br>
                  in superficie.<br>
                  Il sottotono è la luce<br>
                  che <span style="color: #a55572; font-style: italic;">decide il colore.»</span>
                </h1>

                <!-- Subtext Formula in Editorial Style -->
                <p class="text-sm md:text-base text-[#171412]/85 max-w-md leading-relaxed font-normal">
                  La formula aurea della guarigione:<br>
                  <strong class="text-[#171412]">Pigmento Scelto + Sottotono Biologico = Risultato a 28 Giorni</strong>.
                </p>
              </div>

              <!-- Right Column: High-Res Macro Model Bleed -->
              <div class="w-[42%] h-full relative flex items-center justify-end">
                <div class="w-full h-[90%] rounded-2xl overflow-hidden shadow-2xl relative">
                  <img src="img/slide05_macro_model.jpg" class="w-full h-full object-cover object-center" alt="Dettaglio sguardo e sottotono">
                </div>
              </div>
            </div>

            <!-- Footer matching reference -->
            <div class="flex items-center space-x-3 z-20">
              <div class="w-10 h-[2px] bg-[#d8318a]"></div>
              <p class="header-meta text-[#171412]/75">FORMULA AUREA CROMATICA</p>
            </div>
          </div>`
  },

  {
    num: '25',
    cat: 'SLIDE 25 — VIRAGGI E NEUTRALIZZAZIONE',
    title: 'Viraggi e neutralizzazione',
    desc: '3 casi di correzione cromatica con campioni colore e neutralizzatori complementari.',
    thumb: 'img/ai_texture_cream.jpg',
    refCrop: 'ref_crops/ref_slide_06.png',
    render: () => `<div class="w-full h-full bg-[#faf7f2] relative flex flex-col justify-between p-10 md:p-14 select-none overflow-hidden text-[#171412]">
            <div class="flex justify-between items-center z-20">
              <p class="header-meta">CORREZIONE CROMATICA</p>
              <p class="header-meta">MODULO 1 &nbsp;|&nbsp; FOUNDATION &nbsp;&nbsp; <strong class="text-[#1c1917] text-sm">25</strong></p>
            </div>

            <div class="flex w-full flex-grow flex-col justify-center my-auto z-10 py-1">
              <div class="mb-5 max-w-xl">
                <h2 class="serif-title text-4xl md:text-5xl lg:text-[4.2rem] text-[#171412] mb-2 leading-[0.96]">
                  Viraggi e<br><span class="pink-italic">neutralizzazione</span>
                </h2>
                <p class="text-xs md:text-sm text-[#292524] leading-[1.45]">
                  Neutralizzare non significa coprire con uno strato scuro, ma applicare il complementare esatto per assorbire la lunghezza d'onda indesiderata.
                </p>
              </div>

              <!-- 3 Case Rows with Pure Color Transitions -->
              <div class="grid grid-cols-3 gap-6 w-full max-w-5xl">
                <!-- Case 1 -->
                <div class="flex flex-col space-y-2">
                  <div class="flex items-center space-x-3 mb-1">
                    <span class="w-6 h-6 rounded-full bg-[#64748b] shadow"></span>
                    <i class="fa-solid fa-arrow-right text-xs text-[#d8318a]"></i>
                    <span class="w-6 h-6 rounded-full bg-[#ea580c] shadow"></span>
                  </div>
                  <h4 class="text-sm font-bold text-[#1c1917]">Sopracciglia Grigie / Blu</h4>
                  <p class="text-xs text-[#57534e]">Causa: impianto troppo profondo o base fredda.</p>
                  <p class="text-xs font-semibold text-[#d8318a]">Neutralizzatore: Arancio Caldo / Zucca</p>
                </div>

                <!-- Case 2 -->
                <div class="flex flex-col space-y-2">
                  <div class="flex items-center space-x-3 mb-1">
                    <span class="w-6 h-6 rounded-full bg-[#ef4444] shadow"></span>
                    <i class="fa-solid fa-arrow-right text-xs text-[#d8318a]"></i>
                    <span class="w-6 h-6 rounded-full bg-[#65a30d] shadow"></span>
                  </div>
                  <h4 class="text-sm font-bold text-[#1c1917]">Sopracciglia Rosse / Salmone</h4>
                  <p class="text-xs text-[#57534e]">Causa: degradazione rapida del nero organico.</p>
                  <p class="text-xs font-semibold text-[#d8318a]">Neutralizzatore: Verde Oliva Desaturato</p>
                </div>

                <!-- Case 3 -->
                <div class="flex flex-col space-y-2">
                  <div class="flex items-center space-x-3 mb-1">
                    <span class="w-6 h-6 rounded-full bg-[#701a75] shadow"></span>
                    <i class="fa-solid fa-arrow-right text-xs text-[#d8318a]"></i>
                    <span class="w-6 h-6 rounded-full bg-[#f97316] shadow"></span>
                  </div>
                  <h4 class="text-sm font-bold text-[#1c1917]">Labbra Violacee / Fredde</h4>
                  <p class="text-xs text-[#57534e]">Causa: melanina fredda intensa della mucosa.</p>
                  <p class="text-xs font-semibold text-[#d8318a]">Neutralizzatore: Arancio Mandarino puro</p>
                </div>
              </div>
            </div>

            <div class="flex items-center space-x-3 z-20">
              <div class="w-10 h-[2px] bg-[#d8318a]"></div>
              <p class="header-meta text-[#78716c]">PROTOCOLLO DI NEUTRALIZZAZIONE</p>
            </div>
          </div>`
  },

  {
    num: '26',
    cat: 'SLIDE 26 — CONTAMINAZIONE CROCIATA',
    title: 'Contaminazione crociata',
    desc: 'I tre vettori di trasmissione nel setting PMU e il protocollo di prevenzione con barriere monouso e DPI.',
    thumb: 'img/slide05_macro_model.jpg',
    refCrop: 'ref_crops/ref_slide_02.png',
    render: () => `<div class="w-full h-full bg-[#faf7f2] relative flex flex-col justify-between p-10 md:p-14 select-none overflow-hidden text-[#171412]">
            <div class="flex justify-between items-center z-20">
              <p class="header-meta">IGIENE E SICUREZZA CLINICA</p>
              <p class="header-meta">MODULO 1 &nbsp;|&nbsp; FOUNDATION &nbsp;&nbsp; <strong class="text-[#1c1917] text-sm">26</strong></p>
            </div>

            <div class="flex w-full flex-grow items-stretch my-auto z-10">
              <!-- Left Column (54%) -->
              <div class="w-[54%] flex flex-col justify-center pr-6 py-1">
                <svg width="64" height="20" viewBox="0 0 64 20" class="mb-4 overflow-visible" aria-hidden="true">
                  <path d="M2,15.5 C15,12.2 33,6.2 58,4.2 C61.2,4.0 62.2,6.2 59.5,8.2 C47,13.6 25,16.4 6,17.4 C2.5,17.6 0.6,16.2 2,15.5 Z" fill="#f48fb1" opacity="0.34" style="filter: blur(1.2px);"></path>
                  <path d="M5,14.8 C19,11.6 37,6.0 56.5,4.6 C59.4,4.4 60.2,6.5 57.6,8.0 C45,12.6 26,15.0 9,16.0 C5.6,16.2 3.8,15.3 5,14.8 Z" fill="#e5639c" opacity="0.52"></path>
                  <path d="M20,12.2 C33,9.2 46,6.0 56.2,5.3 C58.3,5.2 58.8,6.8 56.8,7.9 C47.5,11.0 34,12.8 22,13.4 C19.5,13.5 18.6,12.6 20,12.2 Z" fill="#c93678" opacity="0.72"></path>
                </svg>

                <h2 class="serif-title text-[#171412] mb-4 pb-1 leading-[0.96]" style="font-size: clamp(24px, 3.25cqw, 62px);">
                  Contaminazione<br><span class="pink-italic">crociata</span>
                </h2>

                <p class="text-xs md:text-sm text-[#292524] max-w-md leading-[1.5] mb-5">
                  Ogni contatto non protetto trasferisce microrganismi da una superficie all'altra. Nel PMU la catena si interrompe prima del gesto, non dopo.
                </p>

                <div class="flex flex-col max-w-md">
                  <div class="flex items-start gap-4 py-2.5 border-t border-[#eadfd8]">
                    <span class="serif-title text-3xl leading-none text-[#c0568f] w-9 flex-shrink-0">01</span>
                    <div>
                      <h4 class="text-[12px] font-bold uppercase tracking-wider text-[#1c1917]">Mani e guanti</h4>
                      <p class="text-[11px] md:text-xs text-[#57534e] leading-snug mt-0.5">Igiene idroalcolica prima e dopo ogni cliente. Guanti monouso cambiati a ogni passaggio critico, mai riutilizzati.</p>
                    </div>
                  </div>

                  <div class="flex items-start gap-4 py-2.5 border-t border-[#eadfd8]">
                    <span class="serif-title text-3xl leading-none text-[#c0568f] w-9 flex-shrink-0">02</span>
                    <div>
                      <h4 class="text-[12px] font-bold uppercase tracking-wider text-[#1c1917]">Superfici e barriere</h4>
                      <p class="text-[11px] md:text-xs text-[#57534e] leading-snug mt-0.5">Pellicola monouso su lettino, lampada e manipolo; telo assorbente sterile sotto la zona di lavoro.</p>
                    </div>
                  </div>

                  <div class="flex items-start gap-4 py-2.5 border-t border-b border-[#eadfd8]">
                    <span class="serif-title text-3xl leading-none text-[#c0568f] w-9 flex-shrink-0">03</span>
                    <div>
                      <h4 class="text-[12px] font-bold uppercase tracking-wider text-[#1c1917]">Oggetti personali</h4>
                      <p class="text-[11px] md:text-xs text-[#57534e] leading-snug mt-0.5">Il cellulare è il vettore più sottovalutato: vietato in area sterile o protetto da pellicola dedicata.</p>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Right Column (46%) Clinical Macro with Diagonal Cut -->
              <div class="w-[46%] h-full relative overflow-hidden cut-slide7-eye shadow-2xl">
                <img src="img/slide05_macro_model.jpg" class="w-full h-full object-cover object-center" alt="Dettaglio clinico dell'area perioculare">
                <div class="absolute bottom-6 left-6 max-w-[205px] pl-3 border-l-2 border-[#d8318a]">
                  <p class="header-meta text-[#171412] text-[9px] mb-1">CATENA DI CONTAGIO</p>
                  <p class="text-[11px] text-[#292524] leading-snug"><strong class="text-[#d8318a]">3 veicoli</strong> riconosciuti: mani, superfici e oggetti personali.</p>
                </div>
              </div>
            </div>

            <div class="flex items-center space-x-3 z-20">
              <div class="w-10 h-[2px] bg-[#d8318a]"></div>
              <p class="header-meta text-[#78716c]">PREVENZIONE DEI VETTORI</p>
            </div>
          </div>`
  },

  {
    num: '27',
    cat: 'SLIDE 27 — POSTAZIONE STERILE',
    title: 'La postazione sterile',
    desc: 'Protocollo in quattro fasi: sanificazione, barriere monouso, DPI e smaltimento in contenitori dedicati.',
    thumb: 'img/ai_texture_cream.jpg',
    refCrop: 'ref_crops/ref_slide_02.png',
    render: () => `<div class="w-full h-full relative select-none overflow-hidden flex flex-col justify-between p-10 md:p-14" style="background-color: #F1B5CB;">
            <div class="flex justify-between items-center z-20">
              <p class="header-meta text-[#171412]/75">PROTOCOLLO OPERATIVO</p>
              <p class="header-meta text-[#171412]/75">MODULO 1 &nbsp;|&nbsp; FOUNDATION &nbsp;&nbsp; <strong class="text-[#1c1917] text-sm">27</strong></p>
            </div>

            <div class="flex w-full flex-grow flex-col justify-center z-10 py-2">
              <div class="flex items-end justify-between mb-6 gap-8">
                <div class="max-w-2xl">
                  <h2 class="serif-title text-[#171412] leading-[0.96] pb-1 mb-3" style="font-size: clamp(24px, 3.25cqw, 62px);">
                    La postazione<br><span class="pink-italic">sterile</span>
                  </h2>
                  <p class="text-xs md:text-sm text-[#3f2a2e] max-w-xl leading-[1.5]">
                    Il campo di lavoro si costruisce in quattro fasi sequenziali. Ogni barriera protegge la cliente e la professionista: la contaminazione si previene prima che il dermografo entri in azione.
                  </p>
                </div>
                <div class="hidden md:flex flex-col items-end flex-shrink-0">
                  <div class="w-12 h-12 rounded-full bg-[#d8318a] text-white flex items-center justify-center shadow-md">
                    <i class="fa-solid fa-shield-virus text-lg"></i>
                  </div>
                  <p class="header-meta text-[#3f2a2e] mt-2 text-[9px]">RISCHIO CONTROLLATO</p>
                </div>
              </div>

              <!-- Four Sequential Phases -->
              <div class="grid grid-cols-4 gap-0 border-t-2 border-[#171412]/15 pt-5">
                <div class="pr-4">
                  <span class="serif-title text-4xl text-[#a55572] leading-none">01</span>
                  <h3 class="text-[12px] font-bold uppercase tracking-wider text-[#171412] mt-2 mb-1">Sanificazione</h3>
                  <p class="text-[11px] md:text-xs text-[#3f2a2e] leading-snug">Detersione e disinfezione della superficie con prodotto conforme; asciugatura completa prima delle barriere.</p>
                </div>
                <div class="px-4 border-l border-[#171412]/15">
                  <span class="serif-title text-4xl text-[#a55572] leading-none">02</span>
                  <h3 class="text-[12px] font-bold uppercase tracking-wider text-[#171412] mt-2 mb-1">Barriere monouso</h3>
                  <p class="text-[11px] md:text-xs text-[#3f2a2e] leading-snug">Pellicola su lettino, lampada e manipolo; copricuscinetto e telo assorbente sterile nella zona operativa.</p>
                </div>
                <div class="px-4 border-l border-[#171412]/15">
                  <span class="serif-title text-4xl text-[#a55572] leading-none">03</span>
                  <h3 class="text-[12px] font-bold uppercase tracking-wider text-[#171412] mt-2 mb-1">DPI completi</h3>
                  <p class="text-[11px] md:text-xs text-[#3f2a2e] leading-snug">Guanti in nitrile, mascherina chirurgica e camice dedicato. Occhiali protettivi per labbra e zona perioculare.</p>
                </div>
                <div class="pl-4 border-l border-[#171412]/15">
                  <span class="serif-title text-4xl text-[#a55572] leading-none">04</span>
                  <h3 class="text-[12px] font-bold uppercase tracking-wider text-[#171412] mt-2 mb-1">Smaltimento</h3>
                  <p class="text-[11px] md:text-xs text-[#3f2a2e] leading-snug">Cartucce e aghi in contenitore rigido per taglienti; guanti e materiali contaminati nei sacchi dedicati.</p>
                </div>
              </div>
            </div>

            <div class="flex items-center space-x-3 z-20">
              <div class="w-10 h-[2px] bg-[#d8318a]"></div>
              <p class="header-meta text-[#171412]/75">MODULO 1 &bull; FOUNDATION</p>
            </div>
          </div>`
  },

  {
    num: '28',
    cat: 'SLIDE 28 — STERILIZZAZIONE E DISINFEZIONE',
    title: 'Sterilizzazione e disinfezione',
    desc: 'Differenze cliniche tra autoclave e disinfezione di alto livello; gestione corretta degli aghi monouso.',
    thumb: 'img/diagram_needles.png',
    refCrop: 'ref_crops/ref_slide_04.png',
    render: () => `<div class="w-full h-full bg-[#faf7f2] relative flex flex-col justify-between p-10 md:p-14 select-none overflow-hidden text-[#171412]">
            <div class="flex justify-between items-center z-20">
              <p class="header-meta">PROTOCOLLI DI STERILITÀ</p>
              <p class="header-meta">MODULO 1 &nbsp;|&nbsp; FOUNDATION &nbsp;&nbsp; <strong class="text-[#1c1917] text-sm">28</strong></p>
            </div>

            <div class="flex w-full flex-grow items-center my-auto z-10">
              <!-- Left Editorial Column (38%) -->
              <div class="w-[38%] pr-8">
                <h2 class="serif-title text-[#171412] leading-[0.96] pb-1 mb-4" style="font-size: clamp(24px, 3.15cqw, 61px);">
                  Sterilizzazione<br><span class="pink-italic">e disinfezione</span>
                </h2>
                <p class="text-xs md:text-sm text-[#292524] leading-[1.5] mb-5">
                  Non sono sinonimi. La sterilizzazione elimina ogni forma microbica, comprese le spore; la disinfezione di alto livello riduce la carica senza garanzia di sterilità.
                </p>
                <div class="flex items-start gap-3 border-t border-[#e7e5e4] pt-3">
                  <div class="w-8 h-8 rounded-full bg-[#d8318a] text-white flex items-center justify-center flex-shrink-0 text-xs shadow-sm">
                    <i class="fa-solid fa-syringe"></i>
                  </div>
                  <p class="text-[11px] text-[#57534e] leading-snug">
                    <strong class="text-[#171412]">Aghi sempre monouso:</strong> la cartuccia si apre davanti alla cliente e si smaltisce al termine della seduta.
                  </p>
                </div>
              </div>

              <!-- Right Comparative Columns (62%) -->
              <div class="w-[62%] grid grid-cols-2 gap-5">
                <div class="border-t-[3px] border-t-[#d8318a] pt-4">
                  <div class="flex items-center gap-2 mb-2">
                    <div class="w-8 h-8 rounded-full bg-[#d8318a] text-white flex items-center justify-center flex-shrink-0 text-xs shadow-sm">
                      <i class="fa-solid fa-fire-flame-curved"></i>
                    </div>
                    <p class="header-meta text-[#171412] text-[10px]">STERILIZZAZIONE</p>
                  </div>
                  <h3 class="serif-title text-2xl md:text-3xl text-[#171412] mb-2">Autoclave</h3>
                  <p class="text-[11px] md:text-xs text-[#57534e] leading-relaxed mb-3">
                    Vapore saturo sotto pressione: 121 °C per 15–20 minuti oppure 134 °C per 3–4 minuti. Distrugge batteri, virus, funghi e spore.
                  </p>
                  <div class="space-y-1.5">
                    <p class="text-[11px] text-[#292524] flex items-start gap-2"><i class="fa-solid fa-check text-[#d8318a] mt-0.5 text-[9px]"></i> Strumenti riutilizzabili in acciaio</p>
                    <p class="text-[11px] text-[#292524] flex items-start gap-2"><i class="fa-solid fa-check text-[#d8318a] mt-0.5 text-[9px]"></i> Ciclo tracciato con indicatore chimico</p>
                    <p class="text-[11px] text-[#292524] flex items-start gap-2"><i class="fa-solid fa-check text-[#d8318a] mt-0.5 text-[9px]"></i> Conservazione in busta sigillata</p>
                  </div>
                </div>

                <div class="border-t-[3px] border-t-[#171412] pt-4">
                  <div class="flex items-center gap-2 mb-2">
                    <div class="w-8 h-8 rounded-full bg-[#171412] text-white flex items-center justify-center flex-shrink-0 text-xs shadow-sm">
                      <i class="fa-solid fa-spray-can-sparkles"></i>
                    </div>
                    <p class="header-meta text-[#171412] text-[10px]">DISINFEZIONE</p>
                  </div>
                  <h3 class="serif-title text-2xl md:text-3xl text-[#171412] mb-2">Alto livello</h3>
                  <p class="text-[11px] md:text-xs text-[#57534e] leading-relaxed mb-3">
                    Azione chimica su superfici e strumenti non critici. Riduce la carica microbica ma non garantisce l'eliminazione delle spore.
                  </p>
                  <div class="space-y-1.5">
                    <p class="text-[11px] text-[#292524] flex items-start gap-2"><i class="fa-solid fa-check text-[#171412] mt-0.5 text-[9px]"></i> Superfici, lettino e lampada</p>
                    <p class="text-[11px] text-[#292524] flex items-start gap-2"><i class="fa-solid fa-check text-[#171412] mt-0.5 text-[9px]"></i> Rispetto dei tempi di contatto</p>
                    <p class="text-[11px] text-[#292524] flex items-start gap-2"><i class="fa-solid fa-check text-[#171412] mt-0.5 text-[9px]"></i> Mai sostituto dell'autoclave</p>
                  </div>
                </div>
              </div>
            </div>

            <div class="flex items-center space-x-3 z-20">
              <div class="w-10 h-[2px] bg-[#d8318a]"></div>
              <p class="header-meta text-[#78716c]">GERARCHIA DELLA STERILITÀ</p>
            </div>
          </div>`
  },

  {
    num: '29',
    cat: 'SLIDE 29 — CONTROINDICAZIONI E CONSENSO',
    title: 'Controindicazioni e consenso informato',
    desc: 'Distinzione clinica tra controindicazioni assolute e relative; valore medico-legale dell\'anamnesi e del consenso.',
    thumb: 'img/slide09_model.jpg',
    refCrop: 'ref_crops/ref_slide_09.png',
    render: () => `<div class="w-full h-full bg-[#261c21] relative flex flex-col justify-between p-10 md:p-14 select-none overflow-hidden text-white" style="background-image: radial-gradient(circle at 18% 26%, rgba(216, 49, 138, 0.12) 0%, transparent 55%);">
            <div class="flex justify-between items-center z-20 relative">
              <p class="header-meta text-white/75" style="letter-spacing: 0.16em;">LIMITI CLINICI E TUTELA LEGALE</p>
              <p class="header-meta text-white/75" style="letter-spacing: 0.16em;">MODULO 1 &nbsp;|&nbsp; FOUNDATION &nbsp;&nbsp; <strong class="text-white text-sm">29</strong></p>
            </div>

            <div class="flex w-full flex-grow items-center z-10 my-auto">
              <!-- Left Statement Column (40%) -->
              <div class="w-[40%] pr-10">
                <div class="w-12 h-12 rounded-full bg-[#d8318a] text-white flex items-center justify-center mb-5 shadow-lg">
                  <i class="fa-solid fa-triangle-exclamation text-lg"></i>
                </div>
                <h1 class="serif-title text-white leading-[0.95] pb-1 mb-4" style="font-size: clamp(24px, 2.9cqw, 56px);">
                  Controindicazioni<br>
                  <span style="color: #a55572; font-style: italic;">e consenso</span><br>
                  informato.
                </h1>
                <p class="text-xs md:text-sm text-white/80 leading-[1.55] max-w-sm">
                  Saper dire di no è parte del protocollo. Un'anamnesi incompleta espone la cliente a rischio biologico e la professionista a responsabilità professionale.
                </p>
              </div>

              <!-- Right Clinical Two-Column List (60%) -->
              <div class="w-[60%] grid grid-cols-2 gap-8 pl-8 border-l border-white/15">
                <div>
                  <p class="header-meta text-white/60 text-[10px] mb-3">ASSOLUTE</p>
                  <div class="space-y-3.5">
                    <div class="flex items-start gap-3">
                      <span class="serif-title text-2xl text-[#d8318a] leading-none flex-shrink-0 w-6">01</span>
                      <div>
                        <h4 class="text-[12px] font-bold text-white uppercase tracking-wider">Infezioni attive</h4>
                        <p class="text-[11px] text-white/70 leading-snug mt-0.5">Herpes in fase attiva, dermatiti, micosi e ferite aperte nella zona da trattare.</p>
                      </div>
                    </div>
                    <div class="flex items-start gap-3">
                      <span class="serif-title text-2xl text-[#d8318a] leading-none flex-shrink-0 w-6">02</span>
                      <div>
                        <h4 class="text-[12px] font-bold text-white uppercase tracking-wider">Allergie accertate</h4>
                        <p class="text-[11px] text-white/70 leading-snug mt-0.5">Reazioni note a pigmenti, anestetici topici o materiali della cartuccia.</p>
                      </div>
                    </div>
                    <div class="flex items-start gap-3">
                      <span class="serif-title text-2xl text-[#d8318a] leading-none flex-shrink-0 w-6">03</span>
                      <div>
                        <h4 class="text-[12px] font-bold text-white uppercase tracking-wider">Coagulopatia grave</h4>
                        <p class="text-[11px] text-white/70 leading-snug mt-0.5">Disturbi della coagulazione non compensati: rischio emorragico e cicatriziale.</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <p class="header-meta text-white/60 text-[10px] mb-3">RELATIVE</p>
                  <div class="space-y-3.5">
                    <div class="flex items-start gap-3">
                      <span class="serif-title text-2xl text-[#a55572] leading-none flex-shrink-0 w-6">01</span>
                      <div>
                        <h4 class="text-[12px] font-bold text-white uppercase tracking-wider">Gravidanza e allattamento</h4>
                        <p class="text-[11px] text-white/70 leading-snug mt-0.5">Rinviare per prudenza, salvo parere medico favorevole.</p>
                      </div>
                    </div>
                    <div class="flex items-start gap-3">
                      <span class="serif-title text-2xl text-[#a55572] leading-none flex-shrink-0 w-6">02</span>
                      <div>
                        <h4 class="text-[12px] font-bold text-white uppercase tracking-wider">Terapie farmacologiche</h4>
                        <p class="text-[11px] text-white/70 leading-snug mt-0.5">Anticoagulanti, isotretinoina e cortisonici modificano la risposta cutanea.</p>
                      </div>
                    </div>
                    <div class="flex items-start gap-3">
                      <span class="serif-title text-2xl text-[#a55572] leading-none flex-shrink-0 w-6">03</span>
                      <div>
                        <h4 class="text-[12px] font-bold text-white uppercase tracking-wider">Predisposizione ai cheloidi</h4>
                        <p class="text-[11px] text-white/70 leading-snug mt-0.5">Valutazione caso per caso, con test e consenso specifico.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="flex items-center justify-between z-20 relative">
              <div class="flex items-center space-x-3">
                <div class="w-10 h-[2px] bg-[#d8318a]"></div>
                <p class="header-meta text-white/70" style="letter-spacing: 0.16em;">CONSENSO SCRITTO PRIMA DI OGNI SEDUTA</p>
              </div>
              <p class="header-meta text-white/50" style="letter-spacing: 0.16em;">FRIDUCHAS ACADEMY &bull; MASTER PMU</p>
            </div>
          </div>`
  },

  {
    num: '30',
    cat: 'SLIDE 30 — OPENER STRUMENTAZIONE',
    title: 'Strumentazione e Aghi',
    desc: 'Apertura del Capitolo 1.5: la meccanica del dermografo, corsa (stroke) e fisica della penetrazione.',
    thumb: 'img/sample_model_profile.jpg',
    refCrop: 'ref_crops/ref_slide_01.png',
    render: () => `<div class="w-full h-full bg-[#faf7f2] relative flex p-10 md:p-14 select-none overflow-hidden text-[#171412]">
            <!-- Left Column (54%) -->
            <div class="w-[54%] h-full flex flex-col justify-between pr-4 z-20">
              <div>
                <p class="header-meta">CAPITOLO 1.5 &bull; MECCANICA DI PRECISIONE</p>
              </div>

              <div class="my-auto py-2">
                <svg width="64" height="20" viewBox="0 0 64 20" class="mb-4 overflow-visible" aria-hidden="true">
                  <path d="M2,15.5 C15,12.2 33,6.2 58,4.2 C61.2,4.0 62.2,6.2 59.5,8.2 C47,13.6 25,16.4 6,17.4 C2.5,17.6 0.6,16.2 2,15.5 Z" fill="#f48fb1" opacity="0.34" style="filter: blur(1.2px);"></path>
                  <path d="M5,14.8 C19,11.6 37,6.0 56.5,4.6 C59.4,4.4 60.2,6.5 57.6,8.0 C45,12.6 26,15.0 9,16.0 C5.6,16.2 3.8,15.3 5,14.8 Z" fill="#e5639c" opacity="0.52"></path>
                  <path d="M20,12.2 C33,9.2 46,6.0 56.2,5.3 C58.3,5.2 58.8,6.8 56.8,7.9 C47.5,11.0 34,12.8 22,13.4 C19.5,13.5 18.6,12.6 20,12.2 Z" fill="#c93678" opacity="0.72"></path>
                </svg>

                <h1 class="serif-title text-5xl md:text-6xl lg:text-[5.5rem] text-[#171412] leading-[0.94] tracking-tight mb-5">
                  Strumentazione<br><span class="pink-italic">ed aghi</span>
                </h1>

                <p class="text-xs md:text-sm text-[#292524] max-w-md leading-[1.5] mb-4">
                  La mano è la sensibilità dell'artista; il dermografo è il condotto di precisione della scienza. Corsa, frequenza e calibro trasformano il tocco in perfezione.
                </p>

                <div class="flex items-center space-x-3 text-xs text-[#d8318a] font-semibold tracking-wide uppercase">
                  <span>Dermografi</span> &bull; <span>Stroke</span> &bull; <span>Configurazioni RL / RS</span>
                </div>
              </div>

              <div class="flex items-center space-x-3">
                <div class="w-10 h-[2px] bg-[#d8318a]"></div>
                <p class="header-meta text-[#78716c]">MODULO 1 &bull; FOUNDATION</p>
              </div>
            </div>

            <!-- Right Column (46%) Model Layer -->
            <div class="w-[46%] h-full relative overflow-hidden cut-slide3-pink shadow-2xl">
              <img src="img/slide03_model_layer.png" class="w-full h-full object-cover object-top" alt="Strumentazione Dermografo">
            </div>
          </div>`
  },

  {
    num: '31',
    cat: 'SLIDE 31 — CONFIGURAZIONE AGHI',
    title: 'Configurazione degli aghi',
    desc: 'Round Liner per linee e pelo singolo vs Round Shader per sfumature e campiture vellutate.',
    thumb: 'img/diagram_needles.png',
    refCrop: 'ref_crops/ref_slide_07.png',
    render: () => `<div class="w-full h-full bg-[#faf7f2] relative flex flex-col justify-between p-6 md:p-8 lg:p-10 select-none overflow-hidden text-[#171412]">
            <!-- Header Meta -->
            <div class="flex justify-between items-center z-20">
              <p class="header-meta">STRUMENTAZIONE DI PRECISIONE</p>
              <p class="header-meta">MODULO 1 &nbsp;|&nbsp; FOUNDATION &nbsp;&nbsp; <strong class="text-[#1c1917] text-sm">31</strong></p>
            </div>

            <!-- Main Content Area: Perfectly proportioned to 16:9 canvas -->
            <div class="flex w-full flex-grow items-center my-auto z-10 gap-6 lg:gap-8">
              <!-- Left Column: Editorial Intro and Technical Parameters (32%) -->
              <div class="w-[32%] flex flex-col justify-center pr-1">
                <h2 class="serif-title text-3xl md:text-4xl lg:text-[2.85rem] text-[#171412] mb-2 leading-[0.96]">
                  Configurazione<br>degli <span class="pink-italic">aghi</span>
                </h2>
                <p class="text-[11px] md:text-xs text-[#292524] mb-5 leading-[1.48]">
                  La cartuccia PMU modula la dispersione del pigmento nel derma papillare. Diametro, conicit&agrave; e geometria governano nitidezza del pixel e campitura.
                </p>

                <!-- Technical Parameters Editorial List -->
                <div class="flex flex-col space-y-3.5">
                  <div class="flex items-start space-x-3">
                    <div class="w-7 h-7 rounded-full bg-[#171412] text-white flex items-center justify-center flex-shrink-0 text-xs shadow-sm mt-0.5">
                      <i class="fa-solid fa-gauge"></i>
                    </div>
                    <div>
                      <h4 class="text-[11px] font-bold text-[#1c1917] uppercase tracking-wider">Calibri di Riferimento</h4>
                      <p class="text-[11px] text-[#57534e] mt-0.5 leading-snug">
                        <strong class="text-[#171412]">0.18–0.22 mm:</strong> Nano pelo ultra-sottile<br>
                        <strong class="text-[#171412]">0.25 mm:</strong> Jolly universale sfumature<br>
                        <strong class="text-[#171412]">0.30–0.35 mm:</strong> Lip blush e campitura
                      </p>
                    </div>
                  </div>

                  <div class="flex items-start space-x-3">
                    <div class="w-7 h-7 rounded-full bg-[#d8318a] text-white flex items-center justify-center flex-shrink-0 text-xs shadow-sm mt-0.5">
                      <i class="fa-solid fa-shield-halved"></i>
                    </div>
                    <div>
                      <h4 class="text-[11px] font-bold text-[#1c1917] uppercase tracking-wider">Membrana di Sicurezza</h4>
                      <p class="text-[11px] text-[#57534e] mt-0.5 leading-snug">
                        Isolamento ermetico: previene il reflusso di fluidi biologici nel motore.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Right Column: Needle Configurations Cards (68%) -->
              <div class="w-[68%] flex flex-col justify-center">
                <!-- 3 Needle Cards Grid -->
                <div class="grid grid-cols-3 gap-3.5 w-full">
                  <!-- Card 1: Round Liner (RL) -->
                  <div class="bg-white rounded-xl p-4 border-t-[3px] border-t-[#d8318a] border border-[#e7e5e4] shadow-md flex flex-col justify-between">
                    <div>
                      <div class="flex items-center justify-between mb-1.5">
                        <span class="px-2 py-0.5 rounded bg-[#d8318a]/10 text-[#d8318a] text-[9px] font-bold tracking-wider uppercase">ROUND LINER</span>
                        <span class="text-[10px] font-extrabold text-[#d8318a]">1RL / 3RL</span>
                      </div>
                      <h3 class="serif-title text-lg md:text-xl text-[#171412] font-semibold">Singolo Ago</h3>
                      <p class="text-[10px] text-[#78716c] mb-2.5">Punte saldate convergenti</p>

                      <!-- Needle Illustration SVG -->
                      <div class="h-28 w-full bg-[#faf7f2] rounded-lg flex items-center justify-center py-1.5 mb-2.5 border border-[#eee8df]">
                        <svg viewBox="0 0 80 120" class="h-24 w-auto">
                          <defs>
                            <linearGradient id="metal1RL" x1="0%" y1="0%" x2="100%" y2="0%">
                              <stop offset="0%" stop-color="#64748b"/>
                              <stop offset="30%" stop-color="#f1f5f9"/>
                              <stop offset="60%" stop-color="#cbd5e1"/>
                              <stop offset="100%" stop-color="#475569"/>
                            </linearGradient>
                          </defs>
                          <!-- Main shaft -->
                          <rect x="33" y="6" width="14" height="64" rx="1.5" fill="url(#metal1RL)"/>
                          <!-- Taper -->
                          <polygon points="33,70 47,70 40,105" fill="url(#metal1RL)"/>
                          <!-- Tip line highlight -->
                          <line x1="40" y1="70" x2="40" y2="105" stroke="#ffffff" stroke-width="0.7" opacity="0.6"/>
                          <!-- Ink dot at tip -->
                          <circle cx="40" cy="107" r="2.8" fill="#d8318a"/>
                          <!-- Pixel dot -->
                          <circle cx="40" cy="114" r="1.3" fill="#d8318a" opacity="0.8"/>
                        </svg>
                      </div>

                      <div class="space-y-0.5">
                        <p class="text-[11px] font-bold text-[#171412] mb-0.5">Linea Ultra-Definita</p>
                        <p class="text-[10px] text-[#57534e] leading-tight">• Pelo a pelo iperrealistico</p>
                        <p class="text-[10px] text-[#57534e] leading-tight">• Pixel nitidi e controllati</p>
                        <p class="text-[10px] text-[#57534e] leading-tight">• Contorno e infracigliare</p>
                      </div>
                    </div>

                    <div class="mt-3 pt-2 border-t border-[#f1ede6] text-[9.5px] text-[#78716c] flex justify-between items-center">
                      <span>Calibro ideale:</span>
                      <strong class="text-[#d8318a] text-[10px] font-bold">0.18 – 0.25 mm</strong>
                    </div>
                  </div>

                  <!-- Card 2: Round Shader (RS) -->
                  <div class="bg-white rounded-xl p-4 border-t-[3px] border-t-[#d8318a] border border-[#e7e5e4] shadow-md flex flex-col justify-between">
                    <div>
                      <div class="flex items-center justify-between mb-1.5">
                        <span class="px-2 py-0.5 rounded bg-[#d8318a]/10 text-[#d8318a] text-[9px] font-bold tracking-wider uppercase">ROUND SHADER</span>
                        <span class="text-[10px] font-extrabold text-[#d8318a]">3RS / 5RS</span>
                      </div>
                      <h3 class="serif-title text-lg md:text-xl text-[#171412] font-semibold">Fascio Aperto</h3>
                      <p class="text-[10px] text-[#78716c] mb-2.5">Punte parallele distanziate</p>

                      <!-- Needle Illustration SVG -->
                      <div class="h-28 w-full bg-[#faf7f2] rounded-lg flex items-center justify-center py-1.5 mb-2.5 border border-[#eee8df]">
                        <svg viewBox="0 0 80 120" class="h-24 w-auto">
                          <defs>
                            <linearGradient id="metal3RS" x1="0%" y1="0%" x2="100%" y2="0%">
                              <stop offset="0%" stop-color="#64748b"/>
                              <stop offset="30%" stop-color="#f1f5f9"/>
                              <stop offset="60%" stop-color="#cbd5e1"/>
                              <stop offset="100%" stop-color="#475569"/>
                            </linearGradient>
                          </defs>
                          <!-- Needle 1 -->
                          <rect x="22" y="6" width="9" height="64" rx="1" fill="url(#metal3RS)"/>
                          <polygon points="22,70 31,70 25.5,103" fill="url(#metal3RS)"/>
                          <!-- Needle 2 -->
                          <rect x="36" y="6" width="9" height="64" rx="1" fill="url(#metal3RS)"/>
                          <polygon points="36,70 45,70 40.5,106" fill="url(#metal3RS)"/>
                          <!-- Needle 3 -->
                          <rect x="50" y="6" width="9" height="64" rx="1" fill="url(#metal3RS)"/>
                          <polygon points="50,70 59,70 55.5,103" fill="url(#metal3RS)"/>
                          <!-- Soft powder dots -->
                          <circle cx="25.5" cy="110" r="1.6" fill="#d8318a" opacity="0.6"/>
                          <circle cx="40.5" cy="113" r="1.8" fill="#d8318a" opacity="0.8"/>
                          <circle cx="55.5" cy="110" r="1.6" fill="#d8318a" opacity="0.6"/>
                        </svg>
                      </div>

                      <div class="space-y-0.5">
                        <p class="text-[11px] font-bold text-[#171412] mb-0.5">Sfumatura Morbida</p>
                        <p class="text-[10px] text-[#57534e] leading-tight">• Powder ed effetto ombré</p>
                        <p class="text-[10px] text-[#57534e] leading-tight">• Riempimento labbra vellutato</p>
                        <p class="text-[10px] text-[#57534e] leading-tight">• Minore densit&agrave; di trauma</p>
                      </div>
                    </div>

                    <div class="mt-3 pt-2 border-t border-[#f1ede6] text-[9.5px] text-[#78716c] flex justify-between items-center">
                      <span>Calibro ideale:</span>
                      <strong class="text-[#d8318a] text-[10px] font-bold">0.25 – 0.30 mm</strong>
                    </div>
                  </div>

                  <!-- Card 3: Curved Magnum (CM) -->
                  <div class="bg-white rounded-xl p-4 border-t-[3px] border-t-[#d8318a] border border-[#e7e5e4] shadow-md flex flex-col justify-between">
                    <div>
                      <div class="flex items-center justify-between mb-1.5">
                        <span class="px-2 py-0.5 rounded bg-[#d8318a]/10 text-[#d8318a] text-[9px] font-bold tracking-wider uppercase">MAGNUM / CURVED</span>
                        <span class="text-[10px] font-extrabold text-[#d8318a]">Curved Mag</span>
                      </div>
                      <h3 class="serif-title text-lg md:text-xl text-[#171412] font-semibold">Fila Curva</h3>
                      <p class="text-[10px] text-[#78716c] mb-2.5">Disposizione ad arco anatomico</p>

                      <!-- Needle Illustration SVG -->
                      <div class="h-28 w-full bg-[#faf7f2] rounded-lg flex items-center justify-center py-1.5 mb-2.5 border border-[#eee8df]">
                        <svg viewBox="0 0 95 120" class="h-24 w-auto">
                          <defs>
                            <linearGradient id="metalMag" x1="0%" y1="0%" x2="100%" y2="0%">
                              <stop offset="0%" stop-color="#64748b"/>
                              <stop offset="30%" stop-color="#f1f5f9"/>
                              <stop offset="60%" stop-color="#cbd5e1"/>
                              <stop offset="100%" stop-color="#475569"/>
                            </linearGradient>
                          </defs>
                          <!-- 6 needles curved -->
                          <rect x="12" y="6" width="7.5" height="64" fill="url(#metalMag)"/>
                          <polygon points="12,70 19.5,70 15.7,100" fill="url(#metalMag)"/>

                          <rect x="24" y="6" width="7.5" height="64" fill="url(#metalMag)"/>
                          <polygon points="24,70 31.5,70 27.7,103" fill="url(#metalMag)"/>

                          <rect x="36" y="6" width="7.5" height="64" fill="url(#metalMag)"/>
                          <polygon points="36,70 43.5,70 39.7,106" fill="url(#metalMag)"/>

                          <rect x="48" y="6" width="7.5" height="64" fill="url(#metalMag)"/>
                          <polygon points="48,70 55.5,70 51.7,106" fill="url(#metalMag)"/>

                          <rect x="60" y="6" width="7.5" height="64" fill="url(#metalMag)"/>
                          <polygon points="60,70 67.5,70 63.7,103" fill="url(#metalMag)"/>

                          <rect x="72" y="6" width="7.5" height="64" fill="url(#metalMag)"/>
                          <polygon points="72,70 79.5,70 75.7,100" fill="url(#metalMag)"/>

                          <!-- Broad soft blush dots -->
                          <circle cx="15.7" cy="106" r="1.3" fill="#d8318a" opacity="0.5"/>
                          <circle cx="27.7" cy="109" r="1.5" fill="#d8318a" opacity="0.6"/>
                          <circle cx="39.7" cy="112" r="1.7" fill="#d8318a" opacity="0.7"/>
                          <circle cx="51.7" cy="112" r="1.7" fill="#d8318a" opacity="0.7"/>
                          <circle cx="63.7" cy="109" r="1.5" fill="#d8318a" opacity="0.6"/>
                          <circle cx="75.7" cy="106" r="1.3" fill="#d8318a" opacity="0.5"/>
                        </svg>
                      </div>

                      <div class="space-y-0.5">
                        <p class="text-[11px] font-bold text-[#171412] mb-0.5">Saturazione Rapida</p>
                        <p class="text-[10px] text-[#57534e] leading-tight">• Grandi campiture labbra</p>
                        <p class="text-[10px] text-[#57534e] leading-tight">• Meno passaggi = minor trauma</p>
                        <p class="text-[10px] text-[#57534e] leading-tight">• Sfumatura di bordo naturale</p>
                      </div>
                    </div>

                    <div class="mt-3 pt-2 border-t border-[#f1ede6] text-[9.5px] text-[#78716c] flex justify-between items-center">
                      <span>Calibro ideale:</span>
                      <strong class="text-[#d8318a] text-[10px] font-bold">0.30 – 0.35 mm</strong>
                    </div>
                  </div>
                </div>

                <!-- Bottom Technical Banner -->
                <div class="mt-3 w-full bg-white rounded-lg p-2.5 px-3.5 border border-[#e7e5e4] shadow-sm flex items-center space-x-3">
                  <div class="w-6 h-6 rounded-full bg-[#d8318a] text-white flex items-center justify-center flex-shrink-0 text-[10px] shadow-sm">
                    <i class="fa-solid fa-microscope"></i>
                  </div>
                  <p class="text-[10px] md:text-[11px] text-[#44403c] leading-snug">
                    <strong class="text-[#171412]">Conicit&agrave; Long Taper (5–7 mm):</strong> la rastremazione allungata riduce la superficie frontale d'impatto, consentendo un rilascio pigmentario fluido a minima resistenza elastica cutanea.
                  </p>
                </div>
              </div>
            </div>

            <!-- Footer Meta -->
            <div class="flex items-center space-x-3 z-20">
              <div class="w-10 h-[2px] bg-[#d8318a]"></div>
              <p class="header-meta text-[#78716c]">TECNOLOGIA DELLE CARTUCCE</p>
            </div>
          </div>`
  },

  {
    num: '32',
    cat: 'SLIDE 32 — STATEMENT OBSIDIAN',
    title: '«Velocità, Pressione e Tensione a tre vie.»',
    desc: 'Sfondo nero puro (#000000) con modella in penombra a filo bordo destro e titolo editoriale Playfair Display.',
    thumb: 'img/slide09_model.jpg',
    refCrop: 'ref_crops/ref_slide_09.png',
    render: () => `<div class="w-full h-full bg-[#261c21] relative flex flex-col justify-between p-10 md:p-14 select-none overflow-hidden text-white" style="background-image: radial-gradient(circle at 18% 26%, rgba(216, 49, 138, 0.12) 0%, transparent 55%);">
            <img src="img/slide09_model.jpg" class="absolute inset-0 w-full h-full object-cover object-right pointer-events-none select-none z-0" alt="Modella Statement">

            <div class="flex justify-between items-center z-20 relative">
              <p class="header-meta text-white/80" style="letter-spacing: 0.16em;">REGOLA AUREA &bull; FONDAMENTI</p>
              <p class="header-meta text-white/80" style="letter-spacing: 0.16em;">MODULO 1 &nbsp;|&nbsp; FOUNDATION &nbsp;&nbsp; <strong class="text-white text-sm">32</strong></p>
            </div>

            <div class="my-auto z-20 py-1 pl-2 w-[47%] max-w-[47%]">
              <h1 class="serif-title text-white font-normal select-none" style="font-size: clamp(24px, 4.15cqw, 76px); line-height: 0.96; letter-spacing: -0.02em;">
                Velocità, Pressione<br>
                e Tensione a tre vie.<br>
                La precisione è<br>
                <span style="color: #c9688d; font-style: italic;">rispetto biologico.</span>
              </h1>
            </div>

            <div class="flex items-center space-x-3 z-20 relative">
              <div class="w-10 h-[2px] bg-[#d8318a]"></div>
              <p class="header-meta text-white/80" style="letter-spacing: 0.16em;">FRIDUCHAS ACADEMY &bull; MASTER PMU</p>
            </div>
          </div>`
  },

  {
    num: '33',
    cat: 'SLIDE 33 — OPENER BROWS SPECIALIST',
    title: 'Brows Specialist',
    desc: 'Apertura del Modulo 2: visagismo, proporzioni del volto, Golden Ratio e Brow Mapping.',
    thumb: 'img/sample_model_profile.jpg',
    refCrop: 'ref_crops/ref_slide_03.png',
    render: () => `<div class="w-full h-full bg-[#faf7f2] relative flex p-10 md:p-14 select-none overflow-hidden text-[#171412]">
            <div class="w-[54%] h-full flex flex-col justify-between pr-6 z-20">
              <p class="header-meta">MODULO 2 &bull; VISAGISMO E DESIGN</p>

              <div class="my-auto py-2">
                <svg width="64" height="20" viewBox="0 0 64 20" class="mb-4 overflow-visible" aria-hidden="true">
                  <path d="M2,15.5 C15,12.2 33,6.2 58,4.2 C61.2,4.0 62.2,6.2 59.5,8.2 C47,13.6 25,16.4 6,17.4 C2.5,17.6 0.6,16.2 2,15.5 Z" fill="#f48fb1" opacity="0.34" style="filter: blur(1.2px);"></path>
                  <path d="M5,14.8 C19,11.6 37,6.0 56.5,4.6 C59.4,4.4 60.2,6.5 57.6,8.0 C45,12.6 26,15.0 9,16.0 C5.6,16.2 3.8,15.3 5,14.8 Z" fill="#e5639c" opacity="0.52"></path>
                  <path d="M20,12.2 C33,9.2 46,6.0 56.2,5.3 C58.3,5.2 58.8,6.8 56.8,7.9 C47.5,11.0 34,12.8 22,13.4 C19.5,13.5 18.6,12.6 20,12.2 Z" fill="#c93678" opacity="0.72"></path>
                </svg>

                <h1 class="serif-title text-[#171412] mb-5 pb-1 leading-[0.94] tracking-tight" style="font-size: clamp(36px, 4.6cqw, 88px);">
                  Brows<br><span class="pink-italic">Specialist</span>
                </h1>
                <p class="text-xs md:text-sm text-[#292524] max-w-md leading-[1.55] mb-5">
                  La sopracciglia non si disegna: si progetta. Studio della morfologia del volto, sezione aurea e mappatura dei punti guida per un risultato che rispetta l'identità di ogni cliente.
                </p>
                <div class="flex items-center flex-wrap gap-x-3 gap-y-1 text-[10px] md:text-xs text-[#d8318a] font-semibold tracking-wider uppercase">
                  <span>Visagismo</span><span class="text-[#a55572]">&bull;</span>
                  <span>Golden Ratio</span><span class="text-[#a55572]">&bull;</span>
                  <span>Brow Mapping</span><span class="text-[#a55572]">&bull;</span>
                  <span>Pelo realistico</span>
                </div>
              </div>

              <div class="flex items-center space-x-3">
                <div class="w-10 h-[2px] bg-[#d8318a]"></div>
                <p class="header-meta text-[#78716c]">FRIDUCHAS ACADEMY</p>
              </div>
            </div>

            <!-- Full-bleed profile, feathered into ivory -->
            <div class="absolute right-0 top-0 bottom-0 w-[50%] overflow-hidden z-10 pointer-events-none"
                 style="-webkit-mask-image: linear-gradient(to right, transparent 0%, rgba(0,0,0,0.35) 10%, #000 28%); mask-image: linear-gradient(to right, transparent 0%, rgba(0,0,0,0.35) 10%, #000 28%);">
              <img src="img/sample_model_profile.jpg" class="w-full h-full object-cover object-right" alt="Profilo beauty per lo studio del visagismo">
              <div class="absolute right-8 bottom-6 text-right">
                <p class="serif-title leading-none" style="font-size: clamp(44px, 6.5cqw, 112px); color: #d8318a; opacity: 0.92;">02</p>
                <p class="header-meta text-[#171412] mt-1">BROWS SPECIALIST</p>
              </div>
            </div>
          </div>`
  },

  {
    num: '34',
    cat: 'SLIDE 34 — PROPORZIONI DEL VOLTO',
    title: 'Le proporzioni del volto',
    desc: 'Griglia di visagismo su volto a sangue: tre terzi orizzontali e cinque quinte verticali.',
    thumb: 'img/ai_macro_eye.jpg',
    refCrop: 'ref_crops/ref_slide_03.png',
    render: () => `<div class="w-full h-full bg-[#faf7f2] relative flex select-none overflow-hidden text-[#171412]">
            <!-- Left full-bleed face with diagonal cut and visagism grid -->
            <div class="w-[58%] h-full relative overflow-hidden z-10" style="clip-path: polygon(0 0, 100% 0, 88% 100%, 0 100%);">
              <img src="img/cover_model.jpg" class="absolute inset-0 w-full h-full object-cover" style="object-position: 50% 30%; filter: grayscale(1) contrast(1.05) brightness(1.02);" alt="Volto reale per lo studio delle proporzioni">
              <div class="absolute inset-0 pointer-events-none" style="background-image: linear-gradient(to right, rgba(255,255,255,0.38) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.32) 1px, transparent 1px); background-size: 20% 100%, 100% 33.333%;"></div>
              <div class="absolute top-0 bottom-0 left-1/2 w-px bg-[#d8318a]/55 pointer-events-none"></div>
              <div class="absolute bottom-6 left-6 flex items-center gap-3 z-20">
                <div class="w-8 h-8 rounded-full bg-[#d8318a] text-white flex items-center justify-center flex-shrink-0 text-xs shadow-sm">
                  <i class="fa-solid fa-ruler-combined"></i>
                </div>
                <p class="header-meta text-white" style="text-shadow: 0 1px 8px rgba(0,0,0,0.35);">CANONE 1/3 &bull; 1/5</p>
              </div>
            </div>

            <!-- Right text panel -->
            <div class="w-[42%] h-full flex flex-col justify-between p-10 md:p-14 z-20 bg-[#faf7f2]">
              <div class="flex justify-between items-center">
                <p class="header-meta">VISAGISMO E MORFOLOGIA</p>
                <p class="header-meta"><strong class="text-[#1c1917] text-sm">34</strong></p>
              </div>

              <div class="my-auto py-2">
                <h2 class="serif-title text-[#171412] mb-4 pb-1 leading-[0.96]" style="font-size: clamp(26px, 3.1cqw, 60px);">
                  Le proporzioni<br><span class="pink-italic">del volto</span>
                </h2>
                <p class="text-[11px] md:text-xs text-[#292524] leading-[1.5] mb-5">
                  Tre terzi orizzontali e cinque quinte verticali: i canoni del visagismo guidano ogni scelta progettuale, dalla testa della sopracciglia alla coda.
                </p>

                <div class="flex flex-col space-y-3.5">
                  <div class="flex items-start gap-3">
                    <span class="serif-title text-2xl leading-none text-[#c0568f] w-6 flex-shrink-0">01</span>
                    <div>
                      <h4 class="text-[11px] font-bold uppercase tracking-wider text-[#1c1917]">Terzi orizzontali</h4>
                      <p class="text-[11px] text-[#57534e] leading-snug mt-0.5">Attacco dei capelli, glabella e base del naso dividono il volto in tre fasce armoniche.</p>
                    </div>
                  </div>
                  <div class="flex items-start gap-3">
                    <span class="serif-title text-2xl leading-none text-[#c0568f] w-6 flex-shrink-0">02</span>
                    <div>
                      <h4 class="text-[11px] font-bold uppercase tracking-wider text-[#1c1917]">Quinte verticali</h4>
                      <p class="text-[11px] text-[#57534e] leading-snug mt-0.5">Cinque colonne di uguale larghezza definiscono la posizione di occhi, naso e bocca.</p>
                    </div>
                  </div>
                  <div class="flex items-start gap-3">
                    <span class="serif-title text-2xl leading-none text-[#c0568f] w-6 flex-shrink-0">03</span>
                    <div>
                      <h4 class="text-[11px] font-bold uppercase tracking-wider text-[#1c1917]">Asimmetria fisiologica</h4>
                      <p class="text-[11px] text-[#57534e] leading-snug mt-0.5">Nessun volto è identico a se stesso: il design asseconda la natura, non la forza.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div class="flex items-center space-x-3">
                <div class="w-10 h-[2px] bg-[#d8318a]"></div>
                <p class="header-meta text-[#78716c]">CANONI DEL VISAGISMO</p>
              </div>
            </div>
          </div>`
  },

  {
    num: '35',
    cat: 'SLIDE 35 — GOLDEN RATIO',
    title: 'La sezione aurea',
    desc: 'I tre punti guida della sopracciglia (Testa, Arco, Coda) con proporzione 2/3 e 1/3.',
    thumb: 'img/diagram_brow_golden_ratio.png',
    refCrop: 'ref_crops/ref_slide_04.png',
    render: () => `<div class="w-full h-full relative select-none overflow-hidden flex flex-col justify-between p-10 md:p-14" style="background-color: #F1B5CB;">
            <div class="flex justify-between items-center z-20">
              <p class="header-meta text-[#171412]/75">GOLDEN RATIO DEL BROWS</p>
              <p class="header-meta text-[#171412]/75">MODULO 2 &nbsp;|&nbsp; BROWS &nbsp;&nbsp; <strong class="text-[#1c1917] text-sm">35</strong></p>
            </div>

            <div class="flex w-full flex-grow items-center my-auto z-10">
              <!-- Left editorial column -->
              <div class="w-[42%] pr-8">
                <svg width="64" height="20" viewBox="0 0 64 20" class="mb-4 overflow-visible" aria-hidden="true">
                  <path d="M2,15.5 C15,12.2 33,6.2 58,4.2 C61.2,4.0 62.2,6.2 59.5,8.2 C47,13.6 25,16.4 6,17.4 C2.5,17.6 0.6,16.2 2,15.5 Z" fill="#f48fb1" opacity="0.34" style="filter: blur(1.2px);"></path>
                  <path d="M5,14.8 C19,11.6 37,6.0 56.5,4.6 C59.4,4.4 60.2,6.5 57.6,8.0 C45,12.6 26,15.0 9,16.0 C5.6,16.2 3.8,15.3 5,14.8 Z" fill="#e5639c" opacity="0.52"></path>
                  <path d="M20,12.2 C33,9.2 46,6.0 56.2,5.3 C58.3,5.2 58.8,6.8 56.8,7.9 C47.5,11.0 34,12.8 22,13.4 C19.5,13.5 18.6,12.6 20,12.2 Z" fill="#c93678" opacity="0.72"></path>
                </svg>

                <h2 class="serif-title text-[#171412] mb-4 pb-1 leading-[0.96]" style="font-size: clamp(28px, 3.4cqw, 66px);">
                  La sezione<br><span class="pink-italic">aurea</span>
                </h2>
                <p class="text-[11px] md:text-xs text-[#3f2a2e] leading-[1.5] mb-5">
                  Tre punti guida trasformano il disegno in progetto: due terzi di corpo e un terzo di coda per un arco che rispetta l'anatomia dello sguardo.
                </p>

                <div class="flex flex-col space-y-3">
                  <div class="flex items-start gap-3">
                    <span class="serif-title text-2xl leading-none text-[#a55572] w-6 flex-shrink-0">01</span>
                    <div>
                      <h4 class="text-[11px] font-bold uppercase tracking-wider text-[#171412]">Testa</h4>
                      <p class="text-[11px] text-[#3f2a2e] leading-snug mt-0.5">Asse della pinna nasale.</p>
                    </div>
                  </div>
                  <div class="flex items-start gap-3">
                    <span class="serif-title text-2xl leading-none text-[#a55572] w-6 flex-shrink-0">02</span>
                    <div>
                      <h4 class="text-[11px] font-bold uppercase tracking-wider text-[#171412]">Arco</h4>
                      <p class="text-[11px] text-[#3f2a2e] leading-snug mt-0.5">Canto esterno dell'iride.</p>
                    </div>
                  </div>
                  <div class="flex items-start gap-3">
                    <span class="serif-title text-2xl leading-none text-[#a55572] w-6 flex-shrink-0">03</span>
                    <div>
                      <h4 class="text-[11px] font-bold uppercase tracking-wider text-[#171412]">Coda</h4>
                      <p class="text-[11px] text-[#3f2a2e] leading-snug mt-0.5">Asse naso-canto occhio.</p>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Right vector diagram -->
              <div class="w-[58%] relative flex items-center justify-center">
                <svg viewBox="0 0 560 360" class="w-full h-auto relative z-10" style="max-height: 78%; filter: drop-shadow(0 10px 24px rgba(23,20,18,0.10));">
                  <defs>
                    <linearGradient id="browGrad27" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stop-color="#d8318a" stop-opacity="0.14"/>
                      <stop offset="55%" stop-color="#d8318a" stop-opacity="0.42"/>
                      <stop offset="100%" stop-color="#d8318a" stop-opacity="0.12"/>
                    </linearGradient>
                  </defs>

                  <line x1="30" y1="296" x2="530" y2="296" stroke="#171412" stroke-opacity="0.5" stroke-width="1.5"/>
                  <line x1="70" y1="66" x2="70" y2="330" stroke="#171412" stroke-opacity="0.45" stroke-width="1.2" stroke-dasharray="6 6"/>
                  <line x1="320" y1="66" x2="320" y2="330" stroke="#171412" stroke-opacity="0.45" stroke-width="1.2" stroke-dasharray="6 6"/>
                  <line x1="500" y1="66" x2="500" y2="330" stroke="#171412" stroke-opacity="0.45" stroke-width="1.2" stroke-dasharray="6 6"/>

                  <path d="M70 250 C150 150 250 120 330 142 C410 164 470 200 500 242 C430 216 360 208 290 214 C210 222 130 238 70 250 Z" fill="url(#browGrad27)" stroke="#d8318a" stroke-width="2.5" stroke-linejoin="round"/>

                  <circle cx="70" cy="250" r="6" fill="#171412"/>
                  <circle cx="320" cy="148" r="6" fill="#d8318a"/>
                  <circle cx="500" cy="242" r="6" fill="#171412"/>

                  <text x="70" y="52" text-anchor="middle" font-family="Playfair Display, serif" font-size="22" fill="#171412">A</text>
                  <text x="320" y="52" text-anchor="middle" font-family="Playfair Display, serif" font-size="22" fill="#171412">B</text>
                  <text x="500" y="52" text-anchor="middle" font-family="Playfair Display, serif" font-size="22" fill="#171412">C</text>

                  <text x="195" y="285" text-anchor="middle" font-family="Playfair Display, serif" font-style="italic" font-size="13" fill="#171412" opacity="0.7">Corpo 2/3</text>
                  <text x="410" y="285" text-anchor="middle" font-family="Playfair Display, serif" font-style="italic" font-size="13" fill="#171412" opacity="0.7">Coda 1/3</text>

                  <text x="70" y="326" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="10" font-weight="600" letter-spacing="1.4" fill="#171412">TESTA</text>
                  <text x="320" y="326" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="10" font-weight="600" letter-spacing="1.4" fill="#171412">ARCO</text>
                  <text x="500" y="326" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="10" font-weight="600" letter-spacing="1.4" fill="#171412">CODA</text>
                </svg>
              </div>
            </div>

            <div class="flex items-center space-x-3 z-20">
              <div class="w-10 h-[2px] bg-[#d8318a]"></div>
              <p class="header-meta text-[#171412]/75">PROGETTO DELLO SGUARDO</p>
            </div>
          </div>`
  },

  {
    num: '36',
    cat: 'SLIDE 36 — BROW MAPPING',
    title: 'Brow Mapping',
    desc: 'Il protocollo di mappatura in quattro passaggi: preparazione, punti guida, verifica e approvazione.',
    thumb: 'img/slide01_model_layer.png',
    refCrop: 'ref_crops/ref_slide_01.png',
    render: () => `<div class="w-full h-full bg-[#faf7f2] relative flex select-none overflow-hidden text-[#171412]">
            <!-- Left model crop with crisp diagonal edge -->
            <div class="w-[52%] h-full relative overflow-hidden z-10 pointer-events-none bg-[#faf7f2]" style="clip-path: polygon(0 0, 100% 0, 88% 100%, 0 100%);">
              <img src="img/slide01_model_layer.png" class="w-full h-full object-cover object-right" style="mix-blend-mode: multiply;" alt="Volto beauty per la mappatura delle sopracciglia">
            </div>

            <!-- Right text column -->
            <div class="w-[48%] h-full flex flex-col justify-between p-10 md:p-14 z-20">
              <div class="flex justify-between items-center">
                <p class="header-meta">PROTOCOLLO DI PROGETTAZIONE</p>
                <p class="header-meta"><strong class="text-[#1c1917] text-sm">36</strong></p>
              </div>

              <div class="my-auto py-2">
                <h2 class="serif-title text-[#171412] mb-4 pb-1 leading-[0.96]" style="font-size: clamp(28px, 3.1cqw, 60px);">
                  Brow Mapping<br><span class="pink-italic">in quattro passaggi</span>
                </h2>
                <p class="text-[11px] md:text-xs text-[#292524] leading-[1.5] mb-5">
                  Il progetto si costruisce sulla pelle, non sul foglio: quattro passaggi per tradurre le misure in un disegno approvato prima della prima passata.
                </p>

                <div class="flex flex-col space-y-3">
                  <div class="flex items-start gap-3">
                    <span class="serif-title text-2xl leading-none text-[#c0568f] w-6 flex-shrink-0">01</span>
                    <div>
                      <h4 class="text-[11px] font-bold uppercase tracking-wider text-[#1c1917]">Preparazione</h4>
                      <p class="text-[11px] text-[#57534e] leading-snug mt-0.5">Pulizia della zona e disegno preparatorio con matita dermografica.</p>
                    </div>
                  </div>
                  <div class="flex items-start gap-3">
                    <span class="serif-title text-2xl leading-none text-[#c0568f] w-6 flex-shrink-0">02</span>
                    <div>
                      <h4 class="text-[11px] font-bold uppercase tracking-wider text-[#1c1917]">Punti guida</h4>
                      <p class="text-[11px] text-[#57534e] leading-snug mt-0.5">Testa, arco e coda tracciati con filo entintado e calibro.</p>
                    </div>
                  </div>
                  <div class="flex items-start gap-3">
                    <span class="serif-title text-2xl leading-none text-[#c0568f] w-6 flex-shrink-0">03</span>
                    <div>
                      <h4 class="text-[11px] font-bold uppercase tracking-wider text-[#1c1917]">Verifica</h4>
                      <p class="text-[11px] text-[#57534e] leading-snug mt-0.5">Simmetria a riposo, nel sorriso e con gli occhi aperti.</p>
                    </div>
                  </div>
                  <div class="flex items-start gap-3">
                    <span class="serif-title text-2xl leading-none text-[#c0568f] w-6 flex-shrink-0">04</span>
                    <div>
                      <h4 class="text-[11px] font-bold uppercase tracking-wider text-[#1c1917]">Approvazione</h4>
                      <p class="text-[11px] text-[#57534e] leading-snug mt-0.5">Foto del progetto e consenso scritto prima di iniziare.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div class="flex items-center space-x-3">
                <div class="w-10 h-[2px] bg-[#d8318a]"></div>
                <p class="header-meta text-[#78716c]">MODULO 2 &bull; BROWS SPECIALIST</p>
              </div>
            </div>
          </div>`
  },

  {
    num: '37',
    cat: 'SLIDE 37 — PANORAMICA TECNICHE',
    title: 'Le tecniche delle sopracciglia',
    desc: 'Pelo realistico, Powder e Combo: tre risposte tecniche a pelle, fototipo e aspettativa.',
    thumb: 'img/slide05_macro_model.jpg',
    refCrop: 'ref_crops/ref_slide_02.png',
    render: () => `<div class="w-full h-full bg-[#faf7f2] relative flex flex-col justify-between p-10 md:p-14 select-none overflow-hidden text-[#171412]">
            <div class="flex justify-between items-center z-20">
              <p class="header-meta">TECNICHE DI SOPRACCIGLIA</p>
              <p class="header-meta">MODULO 2 &nbsp;|&nbsp; BROWS &nbsp;&nbsp; <strong class="text-[#1c1917] text-sm">37</strong></p>
            </div>

            <div class="flex w-full flex-grow items-stretch my-auto z-10">
              <div class="w-[56%] flex flex-col justify-center pr-8 py-2">
                <h2 class="serif-title text-[#171412] mb-4 pb-1 leading-[0.96]" style="font-size: clamp(28px, 3.3cqw, 64px);">
                  Le tecniche<br><span class="pink-italic">delle sopracciglia</span>
                </h2>
                <p class="text-xs md:text-sm text-[#292524] max-w-md leading-[1.5] mb-6">
                  Pelo realistico, Powder e Combo non sono varianti estetiche: sono risposte tecniche a pelle, fototipo e aspettativa della cliente.
                </p>

                <div class="flex flex-col space-y-4 max-w-md">
                  <div class="flex items-start gap-4">
                    <span class="serif-title text-3xl leading-none text-[#c0568f] w-9 flex-shrink-0">01</span>
                    <div>
                      <h4 class="text-[12px] font-bold uppercase tracking-wider text-[#1c1917]">Pelo realistico</h4>
                      <p class="text-[11px] md:text-xs text-[#57534e] leading-snug mt-0.5">Tratti fini e direzionati che imitano il pelo naturale. Ideale su pelli normali e secche.</p>
                    </div>
                  </div>
                  <div class="flex items-start gap-4">
                    <span class="serif-title text-3xl leading-none text-[#c0568f] w-9 flex-shrink-0">02</span>
                    <div>
                      <h4 class="text-[12px] font-bold uppercase tracking-wider text-[#1c1917]">Powder Brows</h4>
                      <p class="text-[11px] md:text-xs text-[#57534e] leading-snug mt-0.5">Sfumatura pixel a gradiente. Ideale su pelli grasse, mature e correzioni di vecchi lavori.</p>
                    </div>
                  </div>
                  <div class="flex items-start gap-4">
                    <span class="serif-title text-3xl leading-none text-[#c0568f] w-9 flex-shrink-0">03</span>
                    <div>
                      <h4 class="text-[12px] font-bold uppercase tracking-wider text-[#1c1917]">Combo Brows</h4>
                      <p class="text-[11px] md:text-xs text-[#57534e] leading-snug mt-0.5">Pelo nella testa e sfumatura nel corpo. Massimo realismo e pienezza tridimensionale.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div class="w-[44%] h-full relative overflow-hidden cut-slide2-swatch shadow-inner">
                <img src="img/slide05_macro_model.jpg" class="w-full h-full object-cover object-center" alt="Macro dell'occhio e della sopracciglia">
                <div class="absolute bottom-6 left-6 pl-3 border-l-2 border-[#d8318a]">
                  <p class="header-meta text-[#171412] text-[9px] mb-1">TRE LINGUAGGI</p>
                  <p class="text-[11px] text-[#292524] leading-snug max-w-[180px]">Un solo volto, tre grammatiche di segno.</p>
                </div>
              </div>
            </div>

            <div class="flex items-center space-x-3 z-20">
              <div class="w-10 h-[2px] bg-[#d8318a]"></div>
              <p class="header-meta text-[#78716c]">SCELTA DELLA TECNICA</p>
            </div>
          </div>`
  },

  {
    num: '38',
    cat: 'SLIDE 38 — PELO REALISTICO',
    title: 'Pelo realistico con dermografo',
    desc: 'Direzione, spessore e densità del tratto per un pelo credibile e stabile nel tempo.',
    thumb: 'img/sample_model_profile.jpg',
    refCrop: 'ref_crops/ref_slide_03.png',
    render: () => `<div class="w-full h-full bg-[#faf7f2] relative flex select-none overflow-hidden text-[#171412]">
            <div class="w-[50%] h-full relative overflow-hidden z-10 bg-[#faf7f2] cut-slide3-pink">
              <img src="img/sample_model_profile.jpg" class="w-full h-full object-cover object-right" alt="Profilo beauty con sopracciglia naturali">
            </div>

            <div class="w-[50%] h-full flex flex-col justify-between p-10 md:p-14 z-20">
              <div class="flex justify-between items-center">
                <p class="header-meta">TECNICA DEL PELO</p>
                <p class="header-meta"><strong class="text-[#1c1917] text-sm">38</strong></p>
              </div>

              <div class="my-auto py-2">
                <h2 class="serif-title text-[#171412] mb-4 pb-1 leading-[0.96]" style="font-size: clamp(28px, 3.3cqw, 64px);">
                  Pelo realistico<br><span class="pink-italic">con dermografo</span>
                </h2>
                <p class="text-xs md:text-sm text-[#292524] leading-[1.5] mb-5">
                  Il tratto non si ripete: si orienta. Ogni passaggio segue la direzione fisiologica del pelo, con spessore e densità calibrati sulla zona.
                </p>

                <div class="flex flex-col space-y-3">
                  <div class="flex items-start gap-3">
                    <span class="serif-title text-2xl leading-none text-[#c0568f] w-6 flex-shrink-0">01</span>
                    <div>
                      <h4 class="text-[11px] font-bold uppercase tracking-wider text-[#1c1917]">Direzione</h4>
                      <p class="text-[11px] text-[#57534e] leading-snug mt-0.5">Testa verso l'alto, corpo in diagonale, coda verso il basso.</p>
                    </div>
                  </div>
                  <div class="flex items-start gap-3">
                    <span class="serif-title text-2xl leading-none text-[#c0568f] w-6 flex-shrink-0">02</span>
                    <div>
                      <h4 class="text-[11px] font-bold uppercase tracking-wider text-[#1c1917]">Spessore</h4>
                      <p class="text-[11px] text-[#57534e] leading-snug mt-0.5">Tratto sottile e rastremato, mai uniforme come una linea grafica.</p>
                    </div>
                  </div>
                  <div class="flex items-start gap-3">
                    <span class="serif-title text-2xl leading-none text-[#c0568f] w-6 flex-shrink-0">03</span>
                    <div>
                      <h4 class="text-[11px] font-bold uppercase tracking-wider text-[#1c1917]">Densità</h4>
                      <p class="text-[11px] text-[#57534e] leading-snug mt-0.5">Costruzione per strati: prima il disegno, poi il volume.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div class="flex items-center space-x-3">
                <div class="w-10 h-[2px] bg-[#d8318a]"></div>
                <p class="header-meta text-[#78716c]">MODULO 2 &bull; BROWS SPECIALIST</p>
              </div>
            </div>
          </div>`
  },

  {
    num: '39',
    cat: 'SLIDE 39 — POWDER BROWS',
    title: 'Powder Brows',
    desc: 'Il gradiente di intensità dalla testa alla coda e la risposta tecnica alle pelli grasse.',
    thumb: 'img/ai_texture_cream.jpg',
    refCrop: 'ref_crops/ref_slide_02.png',
    render: () => `<div class="w-full h-full relative select-none overflow-hidden flex flex-col justify-between p-10 md:p-14" style="background-color: #F1B5CB;">
            <div class="flex justify-between items-center z-20">
              <p class="header-meta text-[#171412]/75">TECNICA POWDER</p>
              <p class="header-meta text-[#171412]/75">MODULO 2 &nbsp;|&nbsp; BROWS &nbsp;&nbsp; <strong class="text-[#1c1917] text-sm">39</strong></p>
            </div>

            <div class="flex w-full flex-grow items-center my-auto z-10">
              <div class="w-[58%] pr-8">
                <h2 class="serif-title text-[#171412] mb-4 pb-1 leading-[0.96]" style="font-size: clamp(28px, 3.3cqw, 64px);">
                  Powder Brows<br><span class="pink-italic">la sfumatura</span>
                </h2>
                <p class="text-xs md:text-sm text-[#3f2a2e] leading-[1.5] mb-5">
                  Il pixel costruisce un gradiente: trasparente nella testa, pieno nel corpo, leggero nella coda. Nessuna linea netta, solo volume.
                </p>

                <div class="flex flex-col space-y-3">
                  <div class="flex items-start gap-3">
                    <span class="serif-title text-2xl leading-none text-[#a55572] w-6 flex-shrink-0">01</span>
                    <div>
                      <h4 class="text-[11px] font-bold uppercase tracking-wider text-[#171412]">Pixel</h4>
                      <p class="text-[11px] text-[#3f2a2e] leading-snug mt-0.5">Punteggio uniforme che crea l'effetto polvere.</p>
                    </div>
                  </div>
                  <div class="flex items-start gap-3">
                    <span class="serif-title text-2xl leading-none text-[#a55572] w-6 flex-shrink-0">02</span>
                    <div>
                      <h4 class="text-[11px] font-bold uppercase tracking-wider text-[#171412]">Gradiente</h4>
                      <p class="text-[11px] text-[#3f2a2e] leading-snug mt-0.5">Intensità progressiva dalla testa alla coda.</p>
                    </div>
                  </div>
                  <div class="flex items-start gap-3">
                    <span class="serif-title text-2xl leading-none text-[#a55572] w-6 flex-shrink-0">03</span>
                    <div>
                      <h4 class="text-[11px] font-bold uppercase tracking-wider text-[#171412]">Pelli grasse</h4>
                      <p class="text-[11px] text-[#3f2a2e] leading-snug mt-0.5">Il pixel resiste alla produzione sebacea meglio del pelo.</p>
                    </div>
                  </div>
                </div>

                <div class="mt-5 max-w-md">
                  <div class="h-1.5 w-full" style="background: linear-gradient(to right, rgba(216,49,138,0.10), #d8318a);"></div>
                  <div class="flex justify-between mt-1.5 text-[9px] uppercase tracking-wider text-[#3f2a2e] font-semibold">
                    <span>Testa 20%</span>
                    <span>Corpo 60%</span>
                    <span>Coda 100%</span>
                  </div>
                </div>
              </div>

              <div class="w-[42%] h-full relative overflow-hidden cut-slide2-swatch shadow-inner">
                <img src="img/ai_texture_cream.jpg" class="w-full h-full object-cover" alt="Texture cremosa per la sfumatura powder">
                <div class="absolute bottom-6 left-6 pl-3 border-l-2 border-[#d8318a]">
                  <p class="header-meta text-[#171412] text-[9px] mb-1">EFFETTO POLVERE</p>
                  <p class="text-[11px] text-[#292524] leading-snug max-w-[180px]">Pigmento distribuito in pixel uniformi, senza contorni rigidi.</p>
                </div>
              </div>
            </div>

            <div class="flex items-center space-x-3 z-20">
              <div class="w-10 h-[2px] bg-[#d8318a]"></div>
              <p class="header-meta text-[#171412]/75">GRADIENTE DI INTENSITÀ</p>
            </div>
          </div>`
  },

  {
    num: '40',
    cat: 'SLIDE 40 — COMBO BROWS',
    title: 'Combo Brows',
    desc: 'L\'unione di precisione realistica e pienezza tridimensionale: pelo nella testa e nel dorso, sfumatura nel cuore e nella coda.',
    thumb: 'img/slide05_macro_model.jpg',
    refCrop: 'ref_crops/ref_slide_05.png',
    render: () => `<div class="w-full h-full bg-[#faf7f2] relative flex select-none overflow-hidden text-[#171412]">
            <div class="w-[56%] h-full flex flex-col justify-between p-10 md:p-14 z-20">
              <div class="flex justify-between items-center">
                <p class="header-meta">TECNICA COMBINATA</p>
                <p class="header-meta">MODULO 2 &nbsp;|&nbsp; BROWS &nbsp;&nbsp; <strong class="text-[#1c1917] text-sm">40</strong></p>
              </div>

              <div class="my-auto py-2 max-w-xl">
                <svg width="64" height="20" viewBox="0 0 64 20" class="mb-4 overflow-visible" aria-hidden="true">
                  <path d="M2,15.5 C15,12.2 33,6.2 58,4.2 C61.2,4.0 62.2,6.2 59.5,8.2 C47,13.6 25,16.4 6,17.4 C2.5,17.6 0.6,16.2 2,15.5 Z" fill="#f48fb1" opacity="0.34" style="filter: blur(1.2px);"></path>
                  <path d="M5,14.8 C19,11.6 37,6.0 56.5,4.6 C59.4,4.4 60.2,6.5 57.6,8.0 C45,12.6 26,15.0 9,16.0 C5.6,16.2 3.8,15.3 5,14.8 Z" fill="#e5639c" opacity="0.52"></path>
                  <path d="M20,12.2 C33,9.2 46,6.0 56.2,5.3 C58.3,5.2 58.8,6.8 56.8,7.9 C47.5,11.0 34,12.8 22,13.4 C19.5,13.5 18.6,12.6 20,12.2 Z" fill="#c93678" opacity="0.72"></path>
                </svg>

                <h2 class="serif-title text-[#171412] mb-4 pb-1 leading-[0.96]" style="font-size: clamp(32px, 4.1cqw, 78px);">
                  Combo<br><span class="pink-italic">Brows</span>
                </h2>
                <p class="text-[11px] md:text-xs text-[#292524] leading-[1.55] mb-6">
                  Due linguaggi, un solo progetto: il pelo realistico costruisce direzione e profondità; la sfumatura powder riempie i vuoti e uniforma il corpo. La combo non somma le tecniche, le fa dialogare.
                </p>

                <div class="flex flex-col space-y-3.5">
                  <div class="flex items-start gap-3 border-t border-[#e7ded6] pt-3">
                    <span class="serif-title text-2xl leading-none text-[#c0568f] w-6 flex-shrink-0">01</span>
                    <div>
                      <h4 class="text-[11px] font-bold uppercase tracking-wider text-[#1c1917]">Testa e dorso</h4>
                      <p class="text-[11px] text-[#57534e] leading-snug mt-0.5">Pelo realistico: direzione naturale, apertura dello sguardo e massima definizione.</p>
                    </div>
                  </div>
                  <div class="flex items-start gap-3 border-t border-[#e7ded6] pt-3">
                    <span class="serif-title text-2xl leading-none text-[#c0568f] w-6 flex-shrink-0">02</span>
                    <div>
                      <h4 class="text-[11px] font-bold uppercase tracking-wider text-[#1c1917]">Cuore e coda</h4>
                      <p class="text-[11px] text-[#57534e] leading-snug mt-0.5">Sfumatura powder: densità graduale, senza contorni netti.</p>
                    </div>
                  </div>
                  <div class="flex items-start gap-3 border-t border-[#e7ded6] pt-3">
                    <span class="serif-title text-2xl leading-none text-[#c0568f] w-6 flex-shrink-0">03</span>
                    <div>
                      <h4 class="text-[11px] font-bold uppercase tracking-wider text-[#1c1917]">Pelli miste o mature</h4>
                      <p class="text-[11px] text-[#57534e] leading-snug mt-0.5">La combo compensa pori, cicatrici e vecchi pigmenti con un risultato tridimensionale.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div class="flex items-center space-x-3">
                <div class="w-10 h-[2px] bg-[#d8318a]"></div>
                <p class="header-meta text-[#78716c]">DUE TECNICHE, UN SOLO LINGUAGGIO</p>
              </div>
            </div>

            <div class="absolute right-0 top-0 bottom-0 w-[48%] overflow-hidden z-10 pointer-events-none"
                 style="clip-path: polygon(14% 0, 100% 0, 100% 100%, 0 100%);">
              <img src="img/slide05_macro_model.jpg" class="w-full h-full object-cover" style="object-position: 58% 32%;" alt="Macro di sopracciglia e sguardo per la tecnica combo">
              <div class="absolute inset-0" style="background: linear-gradient(to right, #faf7f2 0%, rgba(250,247,242,0.34) 16%, rgba(250,247,242,0) 46%);"></div>
            </div>
          </div>`
  },

  {
    num: '41',
    cat: 'SLIDE 41 — MAPPATURA COMBO',
    title: 'La mappa della combo',
    desc: 'Zone a pelo e zone a sfumatura: testa e dorso richiedono direzione, cuore e coda richiedono densità.',
    thumb: 'img/slide07_macro_eye.jpg',
    refCrop: 'ref_crops/ref_slide_04.png',
    render: () => `<div class="w-full h-full bg-[#F1B5CB] relative flex flex-col justify-between p-10 md:p-14 select-none overflow-hidden text-[#171412]">
            <div class="flex justify-between items-center z-20">
              <p class="header-meta text-[#171412]/75">MAPPATURA COMBO</p>
              <p class="header-meta text-[#171412]/75">MODULO 2 &nbsp;|&nbsp; BROWS &nbsp;&nbsp; <strong class="text-[#1c1917] text-sm">41</strong></p>
            </div>

            <div class="flex w-full flex-grow items-center my-auto z-10">
              <div class="w-[40%] h-full flex flex-col justify-center pr-8">
                <svg width="64" height="20" viewBox="0 0 64 20" class="mb-4 overflow-visible" aria-hidden="true">
                  <path d="M2,15.5 C15,12.2 33,6.2 58,4.2 C61.2,4.0 62.2,6.2 59.5,8.2 C47,13.6 25,16.4 6,17.4 C2.5,17.6 0.6,16.2 2,15.5 Z" fill="#f48fb1" opacity="0.34" style="filter: blur(1.2px);"></path>
                  <path d="M5,14.8 C19,11.6 37,6.0 56.5,4.6 C59.4,4.4 60.2,6.5 57.6,8.0 C45,12.6 26,15.0 9,16.0 C5.6,16.2 3.8,15.3 5,14.8 Z" fill="#e5639c" opacity="0.52"></path>
                  <path d="M20,12.2 C33,9.2 46,6.0 56.2,5.3 C58.3,5.2 58.8,6.8 56.8,7.9 C47.5,11.0 34,12.8 22,13.4 C19.5,13.5 18.6,12.6 20,12.2 Z" fill="#c93678" opacity="0.72"></path>
                </svg>

                <h2 class="serif-title text-[#171412] mb-4 pb-1 leading-[0.96]" style="font-size: clamp(28px, 3.4cqw, 66px);">
                  La mappa<br><span class="pink-italic">della combo</span>
                </h2>
                <p class="text-[11px] md:text-xs text-[#3f2a2e] leading-[1.55] mb-5">
                  La combo si progetta per zone: il pelo non copre tutta l'arcata e la sfumatura non invade la testa. Ogni passaggio ha un compito preciso.
                </p>

                <div class="flex flex-col space-y-3.5">
                  <div class="flex items-start gap-3">
                    <span class="serif-title text-2xl leading-none text-[#a55572] w-6 flex-shrink-0">01</span>
                    <div>
                      <h4 class="text-[11px] font-bold uppercase tracking-wider text-[#171412]">Testa</h4>
                      <p class="text-[11px] text-[#3f2a2e] leading-snug mt-0.5">Pelo corto e direzionato: apre lo sguardo, non lo appesantisce.</p>
                    </div>
                  </div>
                  <div class="flex items-start gap-3">
                    <span class="serif-title text-2xl leading-none text-[#a55572] w-6 flex-shrink-0">02</span>
                    <div>
                      <h4 class="text-[11px] font-bold uppercase tracking-wider text-[#171412]">Corpo</h4>
                      <p class="text-[11px] text-[#3f2a2e] leading-snug mt-0.5">Pelo e powder si alternano per costruire volume controllato.</p>
                    </div>
                  </div>
                  <div class="flex items-start gap-3">
                    <span class="serif-title text-2xl leading-none text-[#a55572] w-6 flex-shrink-0">03</span>
                    <div>
                      <h4 class="text-[11px] font-bold uppercase tracking-wider text-[#171412]">Coda</h4>
                      <p class="text-[11px] text-[#3f2a2e] leading-snug mt-0.5">Sfumatura progressiva: chiude l'arcata senza linee nette.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div class="w-[60%] h-full flex items-center justify-center pl-2">
                <svg viewBox="0 0 660 380" class="w-full h-auto relative z-10" style="max-height: 84%; filter: drop-shadow(0 10px 24px rgba(23,20,18,0.12));">
                  <defs>
                    <linearGradient id="comboGrad34" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stop-color="#d8318a" stop-opacity="0.10"/>
                      <stop offset="48%" stop-color="#d8318a" stop-opacity="0.40"/>
                      <stop offset="100%" stop-color="#d8318a" stop-opacity="0.78"/>
                    </linearGradient>
                    <pattern id="hair34" width="13" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(16)">
                      <line x1="0" y1="20" x2="0" y2="2" stroke="#4a1f2d" stroke-width="1.4" opacity="0.65"/>
                      <line x1="6" y1="20" x2="6" y2="5" stroke="#4a1f2d" stroke-width="1.0" opacity="0.45"/>
                    </pattern>
                    <clipPath id="browClip34">
                      <path d="M60 250 C150 150 260 118 360 142 C460 166 540 208 594 252 C500 222 420 214 340 222 C250 232 150 242 60 260 Z"/>
                    </clipPath>
                  </defs>

                  <line x1="42" y1="296" x2="620" y2="296" stroke="#171412" stroke-opacity="0.35" stroke-width="1.2"/>
                  <path d="M60 250 C150 150 260 118 360 142 C460 166 540 208 594 252 C500 222 420 214 340 222 C250 232 150 242 60 260 Z" fill="#fbe9ef" stroke="#a55572" stroke-width="1.4" opacity="0.9"/>

                  <g clip-path="url(#browClip34)">
                    <rect x="58" y="110" width="340" height="190" fill="url(#hair34)" opacity="0.9"/>
                    <rect x="390" y="110" width="220" height="190" fill="url(#comboGrad34)"/>
                  </g>

                  <path d="M60 250 C150 150 260 118 360 142 C460 166 540 208 594 252 C500 222 420 214 340 222 C250 232 150 242 60 260 Z" fill="none" stroke="#d8318a" stroke-width="2.2"/>

                  <line x1="150" y1="96" x2="150" y2="322" stroke="#171412" stroke-opacity="0.38" stroke-width="1.2" stroke-dasharray="5 5"/>
                  <line x1="430" y1="96" x2="430" y2="322" stroke="#171412" stroke-opacity="0.38" stroke-width="1.2" stroke-dasharray="5 5"/>

                  <text x="255" y="86" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="600" letter-spacing="1.6" fill="#171412">ZONA PELO</text>
                  <text x="515" y="86" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="600" letter-spacing="1.6" fill="#171412">ZONA POWDER</text>

                  <text x="105" y="344" text-anchor="middle" font-family="Playfair Display, serif" font-style="italic" font-size="15" fill="#171412">Testa</text>
                  <text x="300" y="344" text-anchor="middle" font-family="Playfair Display, serif" font-style="italic" font-size="15" fill="#171412">Corpo</text>
                  <text x="520" y="344" text-anchor="middle" font-family="Playfair Display, serif" font-style="italic" font-size="15" fill="#171412">Coda</text>

                  <circle cx="60" cy="250" r="5" fill="#171412"/>
                  <circle cx="330" cy="148" r="5" fill="#d8318a"/>
                  <circle cx="594" cy="252" r="5" fill="#171412"/>
                </svg>
              </div>
            </div>

            <div class="flex items-center space-x-3 z-20">
              <div class="w-10 h-[2px] bg-[#d8318a]"></div>
              <p class="header-meta text-[#171412]/75">PROGETTARE PRIMA DI PIGMENTARE</p>
            </div>
          </div>`
  },

  {
    num: '42',
    cat: 'SLIDE 42 — TABELLA DECISIONALE',
    title: 'Quale tecnica scegliere',
    desc: 'Tabella decisionale per pelle, fototipo e aspettativa: pelo, powder o combo.',
    thumb: 'img/ai_cover_model.jpg',
    refCrop: 'ref_crops/ref_slide_03.png',
    render: () => `<div class="w-full h-full bg-[#faf7f2] relative flex select-none overflow-hidden text-[#171412]">
            <div class="absolute right-0 top-0 bottom-0 w-[44%] bg-[#f5c8da] z-0 pointer-events-none cut-slide1-pink"></div>
            <div class="absolute right-0 top-0 bottom-0 w-[41%] overflow-hidden z-10 pointer-events-none cut-slide1-photo">
              <img src="img/ai_cover_model.jpg" class="w-full h-full object-cover" style="object-position: 50% 22%; filter: brightness(1.02) contrast(1.02) saturate(0.96);" alt="Ritratto beauty per scelta della tecnica">
            </div>

            <div class="w-[62%] h-full flex flex-col justify-between p-10 md:p-14 z-20 relative">
              <div class="flex justify-between items-center">
                <p class="header-meta">TABELLA DECISIONALE</p>
                <p class="header-meta"><strong class="text-[#1c1917] text-sm">42</strong></p>
              </div>

              <div class="my-auto py-2 max-w-2xl">
                <h2 class="serif-title text-[#171412] mb-4 pb-1 leading-[0.96]" style="font-size: clamp(28px, 3.1cqw, 60px);">
                  Quale tecnica<br><span class="pink-italic">scegliere</span>
                </h2>
                <p class="text-xs md:text-sm text-[#292524] leading-[1.55] mb-6 max-w-lg">
                  La scelta non è estetica: dipende da pelle, pori, età e aspettativa. La tecnica segue la biologia, non il contrario.
                </p>

                <div class="flex flex-col space-y-4">
                  <div class="flex items-start gap-4">
                    <span class="serif-title text-3xl leading-none text-[#d8318a] w-9 flex-shrink-0">01</span>
                    <div>
                      <h4 class="text-[12px] font-bold uppercase tracking-wider text-[#1c1917]">Pelle normale o secca</h4>
                      <p class="text-[11px] md:text-xs text-[#57534e] leading-snug mt-0.5">Pelo realistico: massima definizione del tratto e direzione naturale.</p>
                    </div>
                  </div>
                  <div class="flex items-start gap-4">
                    <span class="serif-title text-3xl leading-none text-[#d8318a] w-9 flex-shrink-0">02</span>
                    <div>
                      <h4 class="text-[12px] font-bold uppercase tracking-wider text-[#1c1917]">Pelle grassa o pori dilatati</h4>
                      <p class="text-[11px] md:text-xs text-[#57534e] leading-snug mt-0.5">Powder Brows: il pixel resiste alla produzione sebacea e satura senza traumi.</p>
                    </div>
                  </div>
                  <div class="flex items-start gap-4">
                    <span class="serif-title text-3xl leading-none text-[#d8318a] w-9 flex-shrink-0">03</span>
                    <div>
                      <h4 class="text-[12px] font-bold uppercase tracking-wider text-[#1c1917]">Pelle matura o correzioni</h4>
                      <p class="text-[11px] md:text-xs text-[#57534e] leading-snug mt-0.5">Combo Brows: pienezza tridimensionale e direzione del pelo nello stesso progetto.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div class="flex items-center space-x-3">
                <div class="w-10 h-[2px] bg-[#d8318a]"></div>
                <p class="header-meta text-[#78716c]">LA TECNICA SEGUE LA PELLE</p>
              </div>
            </div>
          </div>`
  },

  {
    num: '43',
    cat: 'SLIDE 43 — ERRORI TECNICI',
    title: 'Gli errori che si vedono',
    desc: 'Linee nette, iper-saturazione e viraggi a grigio: i tre errori tecnici che invecchiano una sopracciglia.',
    thumb: 'img/slide09_model.jpg',
    refCrop: 'ref_crops/ref_slide_09.png',
    render: () => `<div class="w-full h-full bg-[#261c21] relative flex select-none overflow-hidden text-white" style="background-image: radial-gradient(circle at 20% 30%, rgba(216, 49, 138, 0.11) 0%, transparent 55%);">
            <div class="absolute right-0 top-0 bottom-0 w-[48%] overflow-hidden z-0" style="clip-path: polygon(16% 0, 100% 0, 100% 100%, 0 100%);">
              <img src="img/slide09_model.jpg" class="w-full h-full object-cover object-right" style="filter: brightness(1.06) contrast(1.02);" alt="Ritratto per gli errori tecnici">
              <div class="absolute inset-0" style="background: linear-gradient(to right, #261c21 0%, rgba(38,28,33,0.42) 24%, rgba(38,28,33,0) 58%);"></div>
            </div>

            <div class="w-[64%] h-full flex flex-col justify-between p-10 md:p-14 z-20 relative">
              <div class="flex justify-between items-center">
                <p class="header-meta text-white/75" style="letter-spacing: 0.16em;">ERRORI TECNICI</p>
                <p class="header-meta text-white/75" style="letter-spacing: 0.16em;">MODULO 2 &nbsp;|&nbsp; BROWS &nbsp;&nbsp; <strong class="text-white text-sm">43</strong></p>
              </div>

              <div class="my-auto py-2 max-w-2xl">
                <div class="w-12 h-12 rounded-full bg-[#d8318a] text-white flex items-center justify-center mb-5 shadow-lg">
                  <i class="fa-solid fa-triangle-exclamation text-lg"></i>
                </div>
                <h2 class="serif-title text-white mb-4 pb-1 leading-[0.96]" style="font-size: clamp(28px, 3.3cqw, 64px);">
                  Gli errori<br><span style="color: #a55572; font-style: italic;">che si vedono</span>
                </h2>
                <p class="text-xs md:text-sm text-white/75 leading-[1.55] mb-6">
                  Un errore tecnico non si corregge con più pigmento. Si previene con direzione, densità e rispetto del sottotono.
                </p>

                <div class="flex flex-col space-y-4">
                  <div class="flex items-start gap-4">
                    <span class="serif-title text-3xl leading-none text-[#d8318a] w-9 flex-shrink-0">01</span>
                    <div>
                      <h4 class="text-[12px] font-bold uppercase tracking-wider text-white">Linee nette</h4>
                      <p class="text-[11px] md:text-xs text-white/70 leading-snug mt-0.5">Il contorno disegnato irrigidisce l'arcata e tradisce il trucco.</p>
                    </div>
                  </div>
                  <div class="flex items-start gap-4">
                    <span class="serif-title text-3xl leading-none text-[#d8318a] w-9 flex-shrink-0">02</span>
                    <div>
                      <h4 class="text-[12px] font-bold uppercase tracking-wider text-white">Iper-saturazione</h4>
                      <p class="text-[11px] md:text-xs text-white/70 leading-snug mt-0.5">Troppo pigmento compatta il tessuto e accelera il viraggio.</p>
                    </div>
                  </div>
                  <div class="flex items-start gap-4">
                    <span class="serif-title text-3xl leading-none text-[#d8318a] w-9 flex-shrink-0">03</span>
                    <div>
                      <h4 class="text-[12px] font-bold uppercase tracking-wider text-white">Viraggio a grigio</h4>
                      <p class="text-[11px] md:text-xs text-white/70 leading-snug mt-0.5">Sottotono ignorato e profondità eccessiva spengono il colore.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div class="flex items-center space-x-3">
                <div class="w-10 h-[2px] bg-[#d8318a]"></div>
                <p class="header-meta text-white/70" style="letter-spacing: 0.16em;">MENO PIGMENTO, PIÙ DIREZIONE</p>
              </div>
            </div>
          </div>`
  },

  {
    num: '44',
    cat: 'SLIDE 44 — SEDUTA DI RITOCCO',
    title: 'La seduta di ritocco',
    desc: 'Quando intervenire, cosa correggere e come verificare l\'omogeneità dopo la guarigione.',
    thumb: 'img/sample_model_profile.jpg',
    refCrop: 'ref_crops/ref_slide_03.png',
    render: () => `<div class="w-full h-full bg-[#faf7f2] relative flex select-none overflow-hidden text-[#171412]">
            <div class="absolute right-0 top-0 bottom-0 w-[44%] overflow-hidden z-10 pointer-events-none"
                 style="-webkit-mask-image: linear-gradient(to right, transparent 0%, rgba(0,0,0,0.35) 10%, #000 30%); mask-image: linear-gradient(to right, transparent 0%, rgba(0,0,0,0.35) 10%, #000 30%);">
              <img src="img/sample_model_profile.jpg" class="w-full h-full object-cover object-right" alt="Profilo beauty per la seduta di ritocco">
              <div class="absolute right-8 top-16 text-right">
                <p class="serif-title leading-none" style="font-size: clamp(42px, 5.6cqw, 96px); color: #c0568f;">04–06</p>
                <p class="header-meta text-[#171412] mt-1">SETTIMANE</p>
              </div>
            </div>

            <div class="w-[58%] h-full flex flex-col justify-between p-10 md:p-14 z-20">
              <div class="flex justify-between items-center">
                <p class="header-meta">PROTOCOLLO DI RITOCCO</p>
                <p class="header-meta">MODULO 2 &nbsp;|&nbsp; BROWS &nbsp;&nbsp; <strong class="text-[#1c1917] text-sm">44</strong></p>
              </div>

              <div class="my-auto py-2 max-w-xl">
                <svg width="64" height="20" viewBox="0 0 64 20" class="mb-4 overflow-visible" aria-hidden="true">
                  <path d="M2,15.5 C15,12.2 33,6.2 58,4.2 C61.2,4.0 62.2,6.2 59.5,8.2 C47,13.6 25,16.4 6,17.4 C2.5,17.6 0.6,16.2 2,15.5 Z" fill="#f48fb1" opacity="0.34" style="filter: blur(1.2px);"></path>
                  <path d="M5,14.8 C19,11.6 37,6.0 56.5,4.6 C59.4,4.4 60.2,6.5 57.6,8.0 C45,12.6 26,15.0 9,16.0 C5.6,16.2 3.8,15.3 5,14.8 Z" fill="#e5639c" opacity="0.52"></path>
                  <path d="M20,12.2 C33,9.2 46,6.0 56.2,5.3 C58.3,5.2 58.8,6.8 56.8,7.9 C47.5,11.0 34,12.8 22,13.4 C19.5,13.5 18.6,12.6 20,12.2 Z" fill="#c93678" opacity="0.72"></path>
                </svg>

                <h2 class="serif-title text-[#171412] mb-4 pb-1 leading-[0.96]" style="font-size: clamp(28px, 3.3cqw, 64px);">
                  La seduta<br><span class="pink-italic">di ritocco</span>
                </h2>
                <p class="text-[11px] md:text-xs text-[#292524] leading-[1.55] mb-4">
                  Il ritocco non è una seconda seduta identica: è una lettura del guarito. Si interviene solo su ciò che il tessuto non ha stabilizzato.
                </p>

                <div class="flex flex-col space-y-2.5">
                  <div class="flex items-start gap-3 border-t border-[#e7ded6] pt-2.5">
                    <span class="serif-title text-2xl leading-none text-[#c0568f] w-6 flex-shrink-0">01</span>
                    <div>
                      <h4 class="text-[11px] font-bold uppercase tracking-wider text-[#1c1917]">4–6 settimane</h4>
                      <p class="text-[11px] text-[#57534e] leading-snug mt-0.5">Attendere la guarigione completa: il colore si stabilizza dopo la caduta delle crosticine.</p>
                    </div>
                  </div>
                  <div class="flex items-start gap-3 border-t border-[#e7ded6] pt-2.5">
                    <span class="serif-title text-2xl leading-none text-[#c0568f] w-6 flex-shrink-0">02</span>
                    <div>
                      <h4 class="text-[11px] font-bold uppercase tracking-wider text-[#1c1917]">Lettura del guarito</h4>
                      <p class="text-[11px] text-[#57534e] leading-snug mt-0.5">Valutare densità, simmetria e vuoti a luce naturale, senza giudicare a caldo.</p>
                    </div>
                  </div>
                  <div class="flex items-start gap-3 border-t border-[#e7ded6] pt-2.5">
                    <span class="serif-title text-2xl leading-none text-[#c0568f] w-6 flex-shrink-0">03</span>
                    <div>
                      <h4 class="text-[11px] font-bold uppercase tracking-wider text-[#1c1917]">Correzione mirata</h4>
                      <p class="text-[11px] text-[#57534e] leading-snug mt-0.5">Aggiungere solo dove il tessuto lo richiede, mantenendo direzione e sottotono.</p>
                    </div>
                  </div>
                  <div class="flex items-start gap-3 border-t border-[#e7ded6] pt-2.5">
                    <span class="serif-title text-2xl leading-none text-[#c0568f] w-6 flex-shrink-0">04</span>
                    <div>
                      <h4 class="text-[11px] font-bold uppercase tracking-wider text-[#1c1917]">Verifica finale</h4>
                      <p class="text-[11px] text-[#57534e] leading-snug mt-0.5">Controllo della simmetria e istruzioni di mantenimento personalizzate.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div class="flex items-center space-x-3">
                <div class="w-10 h-[2px] bg-[#d8318a]"></div>
                <p class="header-meta text-[#78716c]">IL RITOCCO È UNA LETTURA, NON UNA RIPETIZIONE</p>
              </div>
            </div>
          </div>`
  },

  {
    num: '45',
    cat: 'SLIDE 45 — AFTERCARE',
    title: 'La cura domiciliare',
    desc: 'Le istruzioni domiciliari per le sopracciglia: pulizia, protezione e cosa evitare nei primi giorni.',
    thumb: 'img/ai_texture_cream.jpg',
    refCrop: 'ref_crops/ref_slide_02.png',
    render: () => `<div class="w-full h-full bg-[#F1B5CB] relative flex select-none overflow-hidden text-[#171412]">
            <div class="w-[56%] h-full flex flex-col justify-between p-10 md:p-14 z-20 relative">
              <div class="flex justify-between items-center">
                <p class="header-meta text-[#171412]/75">CURA DOMICILIARE</p>
                <p class="header-meta text-[#171412]/75">MODULO 2 &nbsp;|&nbsp; BROWS &nbsp;&nbsp; <strong class="text-[#1c1917] text-sm">45</strong></p>
              </div>

              <div class="my-auto py-2 max-w-xl">
                <svg width="64" height="20" viewBox="0 0 64 20" class="mb-4 overflow-visible" aria-hidden="true">
                  <path d="M2,15.5 C15,12.2 33,6.2 58,4.2 C61.2,4.0 62.2,6.2 59.5,8.2 C47,13.6 25,16.4 6,17.4 C2.5,17.6 0.6,16.2 2,15.5 Z" fill="#f48fb1" opacity="0.34" style="filter: blur(1.2px);"></path>
                  <path d="M5,14.8 C19,11.6 37,6.0 56.5,4.6 C59.4,4.4 60.2,6.5 57.6,8.0 C45,12.6 26,15.0 9,16.0 C5.6,16.2 3.8,15.3 5,14.8 Z" fill="#e5639c" opacity="0.52"></path>
                  <path d="M20,12.2 C33,9.2 46,6.0 56.2,5.3 C58.3,5.2 58.8,6.8 56.8,7.9 C47.5,11.0 34,12.8 22,13.4 C19.5,13.5 18.6,12.6 20,12.2 Z" fill="#c93678" opacity="0.72"></path>
                </svg>

                <h2 class="serif-title text-[#171412] mb-4 pb-1 leading-[0.96]" style="font-size: clamp(28px, 3.4cqw, 66px);">
                  La cura<br><span class="pink-italic">domiciliare</span>
                </h2>
                <p class="text-[11px] md:text-xs text-[#3f2a2e] leading-[1.55] mb-4">
                  Le prime 48 ore decidono gran parte del risultato. La cliente non deve interpretare: deve seguire istruzioni semplici e precise.
                </p>

                <div class="flex flex-col space-y-2.5">
                  <div class="flex items-start gap-3 border-t border-[#d79ab1] pt-2.5">
                    <span class="serif-title text-2xl leading-none text-[#a55572] w-6 flex-shrink-0">01</span>
                    <div>
                      <h4 class="text-[11px] font-bold uppercase tracking-wider text-[#171412]">Prime 48 ore</h4>
                      <p class="text-[11px] text-[#3f2a2e] leading-snug mt-0.5">Non bagnare, non sudare, non toccare la zona trattata.</p>
                    </div>
                  </div>
                  <div class="flex items-start gap-3 border-t border-[#d79ab1] pt-2.5">
                    <span class="serif-title text-2xl leading-none text-[#a55572] w-6 flex-shrink-0">02</span>
                    <div>
                      <h4 class="text-[11px] font-bold uppercase tracking-wider text-[#171412]">Pulizia delicata</h4>
                      <p class="text-[11px] text-[#3f2a2e] leading-snug mt-0.5">Acqua tiepida e sapone neutro, tamponare senza strofinare.</p>
                    </div>
                  </div>
                  <div class="flex items-start gap-3 border-t border-[#d79ab1] pt-2.5">
                    <span class="serif-title text-2xl leading-none text-[#a55572] w-6 flex-shrink-0">03</span>
                    <div>
                      <h4 class="text-[11px] font-bold uppercase tracking-wider text-[#171412]">Protezione</h4>
                      <p class="text-[11px] text-[#3f2a2e] leading-snug mt-0.5">Evitare sole diretto, sauna, piscina e make-up per 7 giorni.</p>
                    </div>
                  </div>
                  <div class="flex items-start gap-3 border-t border-[#d79ab1] pt-2.5">
                    <span class="serif-title text-2xl leading-none text-[#a55572] w-6 flex-shrink-0">04</span>
                    <div>
                      <h4 class="text-[11px] font-bold uppercase tracking-wider text-[#171412]">Guarigione</h4>
                      <p class="text-[11px] text-[#3f2a2e] leading-snug mt-0.5">Non grattare le crosticine: la pelle deve cadere da sola.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div class="flex items-center space-x-3">
                <div class="w-10 h-[2px] bg-[#d8318a]"></div>
                <p class="header-meta text-[#171412]/75">ISTRUZIONI CHIARE, RISULTATO STABILE</p>
              </div>
            </div>

            <div class="absolute right-0 top-0 bottom-0 w-[44%] overflow-hidden z-10 pointer-events-none"
                 style="clip-path: polygon(16% 0, 100% 0, 100% 100%, 0 100%);">
              <img src="img/ai_texture_cream.jpg" class="w-full h-full object-cover" style="object-position: 50% 50%;" alt="Texture di crema per la cura domiciliare">
              <div class="absolute inset-0" style="background: linear-gradient(to right, #F1B5CB 0%, rgba(241,181,203,0.30) 18%, rgba(241,181,203,0) 48%);"></div>
              <div class="absolute top-16 right-6 text-right">
                <p class="header-meta text-[#171412]/80">CURA QUOTIDIANA</p>
              </div>
            </div>
          </div>`
  },

  {
    num: '46',
    cat: 'SLIDE 46 — CHIUSURA MODULO 2',
    title: 'La tecnica è un mezzo',
    desc: 'Chiusura del Modulo 2: il progetto viene prima del gesto tecnico. Prossimo modulo: Lips.',
    thumb: 'img/slide09_model.jpg',
    refCrop: 'ref_crops/ref_slide_09.png',
    render: () => `<div class="w-full h-full bg-[#261c21] relative flex select-none overflow-hidden text-white" style="background-image: radial-gradient(circle at 20% 34%, rgba(216, 49, 138, 0.11) 0%, transparent 56%);">
            <div class="absolute right-0 top-0 bottom-0 w-[48%] overflow-hidden z-0" style="clip-path: polygon(16% 0, 100% 0, 100% 100%, 0 100%);">
              <img src="img/slide09_model.jpg" class="w-full h-full object-cover object-right" style="filter: brightness(1.06) contrast(1.02);" alt="Ritratto editoriale per la chiusura del modulo brows">
              <div class="absolute inset-0" style="background: linear-gradient(to right, #261c21 0%, rgba(38,28,33,0.42) 24%, rgba(38,28,33,0) 58%);"></div>
            </div>

            <div class="w-[64%] h-full flex flex-col justify-between p-10 md:p-14 z-20 relative">
              <div class="flex justify-between items-center">
                <p class="header-meta text-white/75" style="letter-spacing: 0.16em;">CHIUSURA MODULO 2</p>
                <p class="header-meta text-white/75" style="letter-spacing: 0.16em;">BROWS SPECIALIST &nbsp;&nbsp; <strong class="text-white text-sm">46</strong></p>
              </div>

              <div class="my-auto py-2 max-w-2xl">
                <h2 class="serif-title text-white mb-5 pb-1 leading-[0.94]" style="font-size: clamp(34px, 4.2cqw, 82px);">
                  La tecnica<br><span style="color: #a55572; font-style: italic;">è un mezzo.</span>
                </h2>
                <p class="text-sm md:text-base text-white/80 leading-[1.55] max-w-lg mb-6">
                  Il progetto viene prima del gesto. La mano esegue ciò che l'occhio ha già compreso: proporzioni, direzione, sottotono e rispetto del tessuto.
                </p>

                <div class="flex flex-col space-y-4">
                  <div class="flex items-start gap-4">
                    <span class="serif-title text-3xl leading-none text-[#d8318a] w-9 flex-shrink-0">01</span>
                    <div>
                      <h4 class="text-[12px] font-bold uppercase tracking-wider text-white">Progetto</h4>
                      <p class="text-[11px] md:text-xs text-white/70 leading-snug mt-0.5">La mappa decide prima dell'ago.</p>
                    </div>
                  </div>
                  <div class="flex items-start gap-4">
                    <span class="serif-title text-3xl leading-none text-[#d8318a] w-9 flex-shrink-0">02</span>
                    <div>
                      <h4 class="text-[12px] font-bold uppercase tracking-wider text-white">Tecnica</h4>
                      <p class="text-[11px] md:text-xs text-white/70 leading-snug mt-0.5">Pelo, powder e combo sono linguaggi, non ricette.</p>
                    </div>
                  </div>
                  <div class="flex items-start gap-4">
                    <span class="serif-title text-3xl leading-none text-[#d8318a] w-9 flex-shrink-0">03</span>
                    <div>
                      <h4 class="text-[12px] font-bold uppercase tracking-wider text-white">Cura</h4>
                      <p class="text-[11px] md:text-xs text-white/70 leading-snug mt-0.5">Il ritocco completa, non ripete.</p>
                    </div>
                  </div>
                </div>

                <p class="serif-title text-[#a55572] leading-tight mt-6" style="font-size: clamp(18px, 1.8cqw, 34px); font-style: italic;">Il progetto è il mestiere.</p>
              </div>

              <div class="flex items-center space-x-3">
                <div class="w-10 h-[2px] bg-[#d8318a]"></div>
                <p class="header-meta text-white/70" style="letter-spacing: 0.16em;">PROSSIMO MODULO &bull; LIPS</p>
              </div>
            </div>
          </div>`
  }
];
