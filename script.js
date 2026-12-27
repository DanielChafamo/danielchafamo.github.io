/* ==========================================================================
   Daniel Chafamo — Editorial Split-Rail Interactive Script
   Scroll-spy left rail, segmented publication filters & live search,
   expandable co-authors, Summary/BibTeX reading drawers, and theme toggle.
   ========================================================================== */

(() => {
  'use strict';

  const PUBLICATIONS = [
    {
      id: 'cell-2026',
      year: 2026,
      type: 'peer',
      first: true,
      badge: 'Co-First Author',
      title: 'The critical role of the endogenous immune compartment after CAR T cell therapy in recurrent GBM',
      authorsShort: 'Freeburg, N. F.*, <span class="me">Chafamo, D.*</span>, Konanur Gopikrishna, G., Murphy, R. M., Peng, J. J.,',
      authorsExtra: 'Parthasarathy, S., Dumont, S., Estrada, E. G., Logun, M. T., Sun, Y., Hicks, K. A., …, Fraietta, J. A., Bagley, S. J., O’Rourke, D. M.,',
      authorsTail: 'Binder, Z. A., Alanio, C., &amp; Silverbush, D.',
      venue: 'Cell',
      details: '189(17), 5340–5358.e12',
      citations: 11,
      doi: 'https://doi.org/10.1016/j.cell.2026.05.026',
      pubmed: 'https://pubmed.ncbi.nlm.nih.gov/42296961/',
      code: null,
      keywords: 'glioblastoma gbm car t immunotherapy endogenous immune nk treg myeloid single-cell csf',
      summary: 'Longitudinal single-cell profiling of cerebrospinal fluid (CSF) and tumor samples from NCT05168423 shows that although CAR T cells activate across all patients, clinical outcomes track divergent remodeling of the endogenous immune compartment: early cytotoxic CD56dimCD16+ NK-cell expansion characterizes responders, whereas clonal Treg expansion and baseline immunosuppressive scavenger myeloid states characterize non-responders.',
      bibtex: `@article{freeburg2026endogenous,
  title   = {The critical role of the endogenous immune compartment after CAR T cell therapy in recurrent GBM},
  author  = {Freeburg, Nelson F and Chafamo, Daniel and Konanur Gopikrishna, Gayathri and Murphy, Regan M and Peng, Jacqueline J and others},
  journal = {Cell},
  volume  = {189},
  number  = {17},
  pages   = {5340--5358.e12},
  year    = {2026},
  doi     = {10.1016/j.cell.2026.05.026}
}`
    },
    {
      id: 'nature-2026',
      year: 2026,
      type: 'peer',
      first: false,
      badge: null,
      title: 'Population-scale immune multiome atlas reveals regulatory disease mechanisms',
      authorsShort: 'Kanai, M., Delorey, T. M., Honkanen, J., Rodosthenous, R. S., Juvila, J.,',
      authorsExtra: 'Murphy, S., Teixeira-Soldano, I., Hwang, H. S., Karjalainen, J., Halonen, J., …, Finan, E. P.,',
      authorsTail: '<span class="me">Chafamo, D.</span>, …, &amp; Xavier, R. J.',
      venue: 'Nature',
      details: '659, 729–743 · Formerly medRxiv 2025 preprint',
      citations: 24,
      doi: 'https://doi.org/10.1038/s41586-026-11078-2',
      pubmed: 'https://pubmed.ncbi.nlm.nih.gov/42816628/',
      code: null,
      keywords: 'multiome immune atlas eqtl caqtl snatac snrna pbmc genetics broad',
      summary: 'Paired snATAC-seq and snRNA-seq across 10 million PBMCs from 1,108 Finnish individuals mapping 51,083 cis-eQTLs, 338,100 cis-caQTLs, 119,094 fine-mapped variants, and 496,488 enhancer–gene links—demonstrating mechanistic regulatory hierarchies and multi-layered buffering of constrained immune disease genes.',
      bibtex: `@article{kanai2026population,
  title   = {Population-scale immune multiome atlas reveals regulatory disease mechanisms},
  author  = {Kanai, Masahiro and Delorey, Toni M and Honkanen, Jarno and others and Chafamo, Daniel and others},
  journal = {Nature},
  volume  = {659},
  pages   = {729--743},
  year    = {2026},
  doi     = {10.1038/s41586-026-11078-2}
}`
    },
    {
      id: 'natcomm-2026',
      year: 2026,
      type: 'peer',
      first: false,
      badge: null,
      title: 'Genome-scale spatial mapping of the Hodgkin lymphoma microenvironment identifies tumor cell survival factors',
      authorsShort: 'Shanmugam, V., Tokcan, N., <span class="me">Chafamo, D.</span>, Sullivan, S., Borji, M.,',
      authorsExtra: 'Martin, H., Newton, G., Nadaf, N., Hanbury, S., Barrera, I., Cable, D.,',
      authorsTail: '…, &amp; Golub, T. R.',
      venue: 'Nature Communications',
      details: '17(1), 838 · Online Dec 2025',
      citations: 16,
      doi: 'https://doi.org/10.1038/s41467-025-67539-1',
      pubmed: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12827949/',
      code: null,
      keywords: 'hodgkin lymphoma spatial transcriptomics microenvironment il13 broad',
      summary: 'Spatial and single-cell transcriptional profiling charts a 31-cell-type niche surrounding malignant Hodgkin–Reed–Sternberg cells, nominating IL-13 / IL4R–IL13RA1 signaling as a tumor survival dependency validated by CRISPR screens and blocking antibodies.',
      bibtex: `@article{shanmugam2026hodgkin,
  title   = {Genome-scale spatial mapping of the Hodgkin lymphoma microenvironment identifies tumor cell survival factors},
  author  = {Shanmugam, Vignesh and Tokcan, Neriman and Chafamo, Daniel and Sullivan, Sean and Borji, Mehdi and others},
  journal = {Nature Communications},
  volume  = {17},
  number  = {1},
  pages   = {838},
  year    = {2026},
  doi     = {10.1038/s41467-025-67539-1}
}`
    },
    {
      id: 'natmed-2025',
      year: 2025,
      type: 'peer',
      first: false,
      badge: null,
      title: 'Intracerebroventricular bivalent CAR T cells targeting EGFR and IL-13Rα2 in recurrent glioblastoma: a phase 1 trial',
      authorsShort: 'Bagley, S. J., Desai, A. S., Fraietta, J. A., Silverbush, D., <span class="me">Chafamo, D.</span>, Freeburg, N. F.,',
      authorsExtra: 'Konanur Gopikrishna, G., Rech, A. J., Nabavizadeh, A., …, Alanio, C., June, C. H.,',
      authorsTail: 'Binder, Z. A., &amp; O’Rourke, D. M.',
      venue: 'Nature Medicine',
      details: '31(8), 2778–2787',
      citations: 164,
      doi: 'https://doi.org/10.1038/s41591-025-03745-0',
      pubmed: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12715680/',
      code: null,
      keywords: 'glioblastoma phase 1 clinical trial car t egfr il13ra2 intracerebroventricular',
      summary: 'Completed dose-escalation and dose-exploration phase 1 clinical trial (NCT05168423) in 18 adults with recurrent EGFR-amplified glioblastoma, establishing 2.5 × 10⁷ cells as MTD, reversible neurotoxicity, CSF expansion pharmacokinetics, and radiographic tumor regression in 62% of evaluable patients.',
      bibtex: `@article{bagley2025bivalent,
  title   = {Intracerebroventricular bivalent CAR T cells targeting EGFR and IL-13R$\\alpha$2 in recurrent glioblastoma: a phase 1 trial},
  author  = {Bagley, Stephen J and Desai, Arati S and Fraietta, Joseph A and Silverbush, Dana and Chafamo, Daniel and Freeburg, Nelson F and others},
  journal = {Nature Medicine},
  volume  = {31},
  number  = {8},
  pages   = {2778--2787},
  year    = {2025},
  doi     = {10.1038/s41591-025-03745-0}
}`
    },
    {
      id: 'lamat-2025',
      year: 2025,
      type: 'peer',
      first: true,
      badge: 'Co-First Author',
      title: 'Tensor-based approaches for omics data analysis: applications, challenges, and future directions',
      authorsShort: 'Khoshnam, A.*, <span class="me">Chafamo, D.*</span>, &amp; Tokcan, N.',
      authorsExtra: null,
      authorsTail: '',
      venue: 'La Matematica',
      details: '4(2), 486–520',
      citations: 5,
      doi: 'https://scholar.google.com/citations?user=53oiwGEAAAAJ&hl=en',
      pubmed: null,
      code: null,
      keywords: 'tensor decomposition algebra omics multi-omics survey review',
      summary: 'Mathematical and algorithmic survey of higher-order tensor decompositions for multi-dimensional omics integration, sparse count modeling, identifiability, and scalable inference across single-cell and spatial datasets.',
      bibtex: `@article{khoshnam2025tensor,
  title   = {Tensor-based approaches for omics data analysis: applications, challenges, and future directions},
  author  = {Khoshnam, Amirhamzeh and Chafamo, Daniel and Tokcan, Neriman},
  journal = {La Matematica},
  volume  = {4},
  number  = {2},
  pages   = {486--520},
  year    = {2025}
}`
    },
    {
      id: 'bmc-2024',
      year: 2024,
      type: 'peer',
      first: true,
      badge: 'First Author',
      title: 'C-ZIPTF: stable tensor factorization for zero-inflated multi-dimensional genomics data',
      authorsShort: '<span class="me">Chafamo, D.*</span>, Shanmugam, V., &amp; Tokcan, N.',
      authorsExtra: null,
      authorsTail: '',
      venue: 'BMC Bioinformatics',
      details: '25(1), 323 · arXiv:2308.08060',
      citations: 9,
      doi: 'https://doi.org/10.1186/s12859-024-05886-4',
      pubmed: 'https://pubmed.ncbi.nlm.nih.gov/39369208/',
      code: 'https://github.com/klarman-cell-observatory/scBTF',
      keywords: 'c-ziptf ziptf tensor factorization bayesian zero-inflated poisson scbtf scrna-seq',
      summary: 'Introduces Zero-Inflated Poisson Tensor Factorization (ZIPTF) and consensus aggregation (C-ZIPTF) for sparse multi-sample, multi-condition single-cell RNA-seq tensors—achieving up to 2.4× higher reconstruction accuracy and recovering stable gene expression programs.',
      bibtex: `@article{chafamo2024cziptf,
  title   = {C-ziptf: stable tensor factorization for zero-inflated multi-dimensional genomics data},
  author  = {Chafamo, Daniel and Shanmugam, Vignesh and Tokcan, Neriman},
  journal = {BMC Bioinformatics},
  volume  = {25},
  number  = {1},
  pages   = {323},
  year    = {2024},
  doi     = {10.1186/s12859-024-05886-4}
}`
    },
    /* Presentations & Abstracts */
    {
      id: 'talk-sno-2025',
      year: 2025,
      type: 'talk',
      first: true,
      badge: 'Oral Presentation',
      title: 'Immune remodeling in CSF and tumor predicts response to CAR T therapy in glioblastoma',
      authorsShort: '<span class="me">Chafamo, D.</span>, Freeburg, N. F., Konanur Gopikrishna, G., et al.',
      authorsExtra: null,
      authorsTail: '',
      venue: 'Society for Neuro-Oncology (SNO) Annual Meeting',
      details: 'Oral Presentation · Neuro-Oncology 27(Suppl 5), v177',
      citations: null,
      doi: null, pubmed: null, code: null,
      keywords: 'oral presentation sno neuro-oncology glioblastoma car t csf',
      summary: 'Oral presentation reporting longitudinal single-cell immune trajectories in cerebrospinal fluid and resected tumor tissue predicting clinical response to bivalent CAR T therapy in recurrent glioblastoma.',
      bibtex: `@inproceedings{chafamo2025sno,
  title     = {Immune remodeling in CSF and tumor predicts response to CAR T therapy in glioblastoma},
  author    = {Chafamo, Daniel and Freeburg, Nelson F and Konanur Gopikrishna, Gayathri and others},
  booktitle = {Society for Neuro-Oncology Annual Meeting (Neuro-Oncology)},
  volume    = {27},
  pages     = {v177},
  year      = {2025}
}`
    },
    {
      id: 'abs-no-2026',
      year: 2026,
      type: 'talk',
      first: false,
      badge: 'Abstract',
      title: 'Comprehensive whole-brain histopathological and single-cell analysis on postmortem glioblastoma reveals spatially dependent reactive oligodendrocytes',
      authorsShort: 'Peng, J. J., Park, K., Oliver, S. N., Freeburg, N. F., …, <span class="me">Chafamo, D.</span>, Tokcan, N., …, &amp; Silverbush, D.',
      authorsExtra: null,
      authorsTail: '',
      venue: 'Neuro-Oncology / JNEN',
      details: 'Neuro-Oncology 28(Suppl 4) &amp; JNEN 85(6), 579',
      citations: null,
      doi: null, pubmed: null, code: null,
      keywords: 'postmortem glioblastoma oligodendrocytes spatial single-nucleus',
      summary: 'Denoised postmortem single-nucleus RNA-seq and Visium HD spatial transcriptomics characterizing CD44+/MHC-I+ tumor-adjacent reactive oligodendrocytes and predicted FGF–FGFR signaling.',
      bibtex: `@article{peng2026oligodendrocytes,
  title   = {Comprehensive whole-brain histopathological and single-cell analysis on postmortem glioblastoma cases reveals spatially dependent reactive oligodendrocytes},
  author  = {Peng, Jacqueline J and others and Chafamo, Daniel and others},
  journal = {Neuro-Oncology},
  volume  = {28},
  year    = {2026}
}`
    },
    {
      id: 'abs-asco-2025',
      year: 2025,
      type: 'talk',
      first: false,
      badge: 'ASCO Abstract',
      title: 'A phase 1 study of intracerebroventricular delivery of bivalent CAR T-cells targeting EGFR and IL-13Rα2 in patients with recurrent glioblastoma',
      authorsShort: 'Bagley, S. J., Binder, Z. A., Fraietta, J. A., Desai, A. S., …, Silverbush, D., Freeburg, N. F., <span class="me">Chafamo, D.</span>, et al.',
      authorsExtra: null,
      authorsTail: '',
      venue: 'Journal of Clinical Oncology',
      details: '43(16_suppl), 102',
      citations: 4,
      doi: null, pubmed: null, code: null,
      keywords: 'asco jco phase 1 clinical trial car t glioblastoma',
      summary: 'ASCO 2025 clinical abstract summarizing phase 1 safety, dose exploration, and preliminary radiographic activity in recurrent glioblastoma.',
      bibtex: `@article{bagley2025jco,
  title   = {A phase 1 study of intracerebroventricular delivery of bivalent CAR T-cells targeting EGFR and IL-13R$\\alpha$2 in patients with recurrent glioblastoma},
  author  = {Bagley, Stephen J and others and Chafamo, Daniel and others},
  journal = {Journal of Clinical Oncology},
  volume  = {43},
  number  = {16\\_suppl},
  pages   = {102},
  year    = {2025}
}`
    },
    {
      id: 'abs-siam-2025',
      year: 2025,
      type: 'talk',
      first: false,
      badge: 'SIAM',
      title: 'MS98: C-ZIPTF: Stable tensor factorization for zero-inflated multidimensional genomics data',
      authorsShort: 'Tokcan, N., <span class="me">Chafamo, D.</span>, &amp; Shanmugam, V.',
      authorsExtra: null,
      authorsTail: '',
      venue: 'SIAM Conference on Applied Algebraic Geometry',
      details: 'Abstracts, 70–71',
      citations: null,
      doi: null, pubmed: null,
      code: 'https://github.com/klarman-cell-observatory/scBTF',
      keywords: 'siam algebraic geometry tensor factorization c-ziptf',
      summary: 'Minisymposium presentation on Bayesian zero-inflated Poisson tensor decomposition and consensus factor aggregation.',
      bibtex: `@inproceedings{tokcan2025siam,
  title     = {C-ZIPTF: Stable tensor factorization for zero-inflated multidimensional genomics data},
  author    = {Tokcan, Neriman and Chafamo, Daniel and Shanmugam, Vignesh},
  booktitle = {SIAM Conference on Applied Algebraic Geometry Abstracts},
  pages     = {70--71},
  year      = {2025}
}`
    },
    {
      id: 'abs-cyto-2025',
      year: 2025,
      type: 'talk',
      first: false,
      badge: 'Abstract',
      title: 'Longitudinal evolution of the tumor and immune system after intracranial CAR T-cell therapy in recurrent glioblastoma',
      authorsShort: 'Freeburg, N. F., <span class="me">Chafamo, D.</span>, Hicks, K. A., et al.',
      authorsExtra: null,
      authorsTail: '',
      venue: 'Cytotherapy',
      details: '27(5), e21–e22',
      citations: null,
      doi: null, pubmed: null, code: null,
      keywords: 'cytotherapy longitudinal car t glioblastoma immune',
      summary: 'Longitudinal single-cell characterization of tumor adaptation and immune evolution following intracranial CAR T infusion.',
      bibtex: `@article{freeburg2025cytotherapy,
  title   = {Longitudinal evolution of the tumor and immune system after intracranial CAR T-cell therapy in recurrent glioblastoma},
  author  = {Freeburg, Nelson F and Chafamo, Daniel and others},
  journal = {Cytotherapy},
  volume  = {27},
  number  = {5},
  pages   = {e21--e22},
  year    = {2025}
}`
    },
    {
      id: 'abs-gastro-2025',
      year: 2025,
      type: 'talk',
      first: false,
      badge: 'Abstract',
      title: 'Mo1441: Progression of pancreatic cystic neoplasms in patients with a hereditary high-risk mutation associated with pancreatic adenocarcinoma',
      authorsShort: 'Goebel, A. M., Panchal, S., <span class="me">Chafamo, D.</span>, Mangan, B., Coughlin, S., &amp; Ahmad, N. A.',
      authorsExtra: null,
      authorsTail: '',
      venue: 'Gastroenterology',
      details: '169(1), S-1135',
      citations: null,
      doi: null, pubmed: null, code: null,
      keywords: 'gastroenterology pancreatic cystic neoplasms hereditary',
      summary: 'Clinical cohort study examining progression of pancreatic cystic neoplasms in hereditary high-risk PDAC mutation carriers.',
      bibtex: `@article{goebel2025gastro,
  title   = {Progression of pancreatic cystic neoplasms in patients with a hereditary high-risk mutation associated with pancreatic adenocarcinoma},
  author  = {Goebel, A M and Panchal, S and Chafamo, Daniel and others},
  journal = {Gastroenterology},
  volume  = {169},
  number  = {1},
  pages   = {S--1135},
  year    = {2025}
}`
    },
    {
      id: 'abs-blood-2023',
      year: 2023,
      type: 'talk',
      first: false,
      badge: 'ASH Abstract',
      title: 'Genome-scale high-resolution spatial mapping of the protumorigenic cellular niche in classic Hodgkin lymphoma',
      authorsShort: 'Shanmugam, V., Tokcan, N., <span class="me">Chafamo, D.</span>, et al.',
      authorsExtra: null,
      authorsTail: '',
      venue: 'Blood',
      details: '142(Suppl 1), 175',
      citations: null,
      doi: null, pubmed: null, code: null,
      keywords: 'blood ash hodgkin lymphoma spatial niche',
      summary: 'American Society of Hematology (ASH) abstract describing spatial transcriptomic mapping of the protumorigenic cellular niche in classic Hodgkin lymphoma.',
      bibtex: `@article{shanmugam2023blood,
  title   = {Genome-scale high-resolution spatial mapping of the protumorigenic cellular niche in classic Hodgkin lymphoma},
  author  = {Shanmugam, Vignesh and Tokcan, Neriman and Chafamo, Daniel and others},
  journal = {Blood},
  volume  = {142},
  number  = {Suppl 1},
  pages   = {175},
  year    = {2023}
}`
    }
  ];

  const TOPIC_META = {
    cart: {
      label: 'Filtered by Track I: Tumor–Immune Remodeling in Cancer Immunotherapy',
      ids: new Set(['cell-2026', 'natmed-2025', 'talk-sno-2025', 'abs-asco-2025', 'abs-cyto-2025', 'abs-no-2026'])
    },
    tensor: {
      label: 'Filtered by Track II: Statistical & Tensor Methods for High-Dimensional Genomics',
      ids: new Set(['bmc-2024', 'lamat-2025', 'abs-siam-2025'])
    },
    spatial: {
      label: 'Filtered by Track III: Spatial Microenvironments & Population Immune Genetics',
      ids: new Set(['nature-2026', 'natcomm-2026', 'abs-blood-2023'])
    }
  };

  let activeFilter = 'all';
  let activeTopic = null;
  let query = '';
  const openAuthors = new Set();
  const openDrawers = new Map(); // id -> 'summary' | 'bibtex'

  const feedEl = document.getElementById('publications-feed');
  const searchEl = document.getElementById('pub-search-input');
  const filterBtns = document.querySelectorAll('.seg-btn');
  const topicBannerEl = document.getElementById('active-topic-banner');
  const topicLabelEl = document.getElementById('active-topic-label');
  const clearTopicBtn = document.getElementById('clear-topic-btn');

  function setTopic(topicKey) {
    activeTopic = TOPIC_META[topicKey] ? topicKey : null;
    if (topicBannerEl && topicLabelEl) {
      topicBannerEl.classList.toggle('visible', Boolean(activeTopic));
      topicLabelEl.textContent = activeTopic ? TOPIC_META[activeTopic].label : '';
    }
    if (activeTopic) {
      activeFilter = 'all';
      query = '';
      if (searchEl) searchEl.value = '';
      filterBtns.forEach((b) => b.classList.toggle('active', b.dataset.filter === 'all'));
      document.getElementById('publications')?.scrollIntoView({ behavior: 'smooth' });
    }
    renderPublications();
  }

  document.querySelectorAll('[data-topic-filter]').forEach((btn) => {
    btn.addEventListener('click', () => setTopic(btn.dataset.topicFilter));
  });
  clearTopicBtn?.addEventListener('click', () => setTopic(null));

  /* Always render the crisp monochrome white editorial theme */
  document.documentElement.setAttribute('data-theme', 'light');

  /* Publication Filters & Counts */
  function updateCounts() {
    const map = {
      all: PUBLICATIONS.length,
      peer: PUBLICATIONS.filter((p) => p.type === 'peer').length,
      first: PUBLICATIONS.filter((p) => p.first).length,
      talk: PUBLICATIONS.filter((p) => p.type === 'talk').length
    };
    filterBtns.forEach((btn) => {
      const c = btn.querySelector('.cnt');
      if (c) c.textContent = map[btn.dataset.filter];
    });
  }

  function renderPublications() {
    if (!feedEl) return;
    const term = query.trim().toLowerCase();

    const items = PUBLICATIONS.filter((p) => {
      if (activeTopic && !TOPIC_META[activeTopic].ids.has(p.id)) return false;
      if (activeFilter === 'peer' && p.type !== 'peer') return false;
      if (activeFilter === 'talk' && p.type !== 'talk') return false;
      if (activeFilter === 'first' && !p.first) return false;
      if (term) {
        return `${p.title} ${p.venue} ${p.details} ${p.keywords} ${p.year}`.toLowerCase().includes(term);
      }
      return true;
    });

    if (!items.length) {
      feedEl.innerHTML = `<p style="padding:18px 0;color:var(--ink-muted);font-size:0.84rem;">No entries match the current filter. <button type="button" class="pub-action" id="reset-pub-btn" style="margin-left:8px;color:var(--accent-terracotta);">Reset</button></p>`;
      document.getElementById('reset-pub-btn')?.addEventListener('click', () => {
        activeFilter = 'all';
        query = '';
        if (searchEl) searchEl.value = '';
        filterBtns.forEach((b) => b.classList.toggle('active', b.dataset.filter === 'all'));
        setTopic(null);
      });
      return;
    }

    const allExpanded = items.length > 0 && items.every((p) => openDrawers.has(`row:${p.id}`));

    const toggleBarHtml = `
      <div class="pub-expand-bar">
        <button type="button" class="pub-action" data-toggle-all="${allExpanded ? 'collapse' : 'expand'}">
          ${allExpanded ? 'Collapse all' : 'Expand all'}
        </button>
      </div>
    `;

    feedEl.innerHTML = toggleBarHtml + items.map((p) => {
      const isExpanded = openDrawers.has(`row:${p.id}`);
      const bibOpen = openDrawers.get(`bib:${p.id}`) === true;

      let authors = p.authorsShort;
      if (p.authorsExtra) {
        authors += openAuthors.has(p.id)
          ? ` ${p.authorsExtra} ${p.authorsTail} <button type="button" class="etal-toggle" data-etal="${p.id}">[collapse]</button>`
          : ` <button type="button" class="etal-toggle" data-etal="${p.id}" title="Expand co-authors">et al.,</button> ${p.authorsTail}`;
      }

      const badgeHtml = p.badge
        ? `<span class="pub-badge ${p.type === 'talk' ? 'talk' : ''}">${escapeHtml(p.badge)}</span>`
        : '';
      const citeHtml = p.citations ? ` · Cited by ${p.citations}` : '';

      return `
        <article class="pub-row" id="pub-${p.id}">
          <button type="button" class="pub-trigger" data-toggle-row="${p.id}" aria-expanded="${isExpanded}">
            <span class="pub-year-tag">${p.year}</span>
            <span class="pub-title-wrap">
              <span class="pub-title">${escapeHtml(p.title)}</span>
              <span class="pub-meta-inline">
                <span class="pub-venue-inline">${escapeHtml(p.venue)}</span>
                ${badgeHtml}
              </span>
            </span>
            <span class="pub-chevron" aria-hidden="true">${isExpanded ? '−' : '+'}</span>
          </button>
          ${isExpanded ? `
            <div class="pub-expand-body">
              <p class="pub-authors">${authors}</p>
              <p class="pub-venue-line"><em>${escapeHtml(p.venue)}</em> · ${p.details} (${p.year})${citeHtml}</p>
              <p class="pub-summary-copy">${escapeHtml(p.summary)}</p>
              <div class="pub-action-bar">
                <button type="button" class="pub-action ${bibOpen ? 'active' : ''}" data-toggle-bib="${p.id}">
                  ${bibOpen ? '− BibTeX' : '+ BibTeX'}
                </button>
                ${p.doi ? `<a class="pub-action-link" href="${p.doi}" target="_blank" rel="noopener noreferrer">DOI ↗</a>` : ''}
                ${p.pubmed ? `<a class="pub-action-link" href="${p.pubmed}" target="_blank" rel="noopener noreferrer">PubMed / PMC ↗</a>` : ''}
                ${p.code ? `<a class="pub-action-link" href="${p.code}" target="_blank" rel="noopener noreferrer">Code (scBTF) ↗</a>` : ''}
              </div>
              <div class="pub-drawer ${bibOpen ? 'open' : ''}">
                <pre>${escapeHtml(p.bibtex)}</pre>
                <div class="bib-footer">
                  <button type="button" class="rail-btn" data-copy="${p.id}">Copy BibTeX</button>
                </div>
              </div>
            </div>
          ` : ''}
        </article>
      `;
    }).join('');
  }

  feedEl?.addEventListener('click', (e) => {
    const toggleAll = e.target.closest('[data-toggle-all]');
    if (toggleAll) {
      const expand = toggleAll.dataset.toggleAll === 'expand';
      PUBLICATIONS.forEach((p) => {
        if (expand) openDrawers.set(`row:${p.id}`, true);
        else openDrawers.delete(`row:${p.id}`);
      });
      renderPublications();
      return;
    }

    const rowBtn = e.target.closest('[data-toggle-row]');
    if (rowBtn) {
      const key = `row:${rowBtn.dataset.toggleRow}`;
      openDrawers.has(key) ? openDrawers.delete(key) : openDrawers.set(key, true);
      renderPublications();
      return;
    }

    const etal = e.target.closest('[data-etal]');
    if (etal) {
      const id = etal.dataset.etal;
      openAuthors.has(id) ? openAuthors.delete(id) : openAuthors.add(id);
      renderPublications();
      return;
    }

    const bibBtn = e.target.closest('[data-toggle-bib]');
    if (bibBtn) {
      const key = `bib:${bibBtn.dataset.toggleBib}`;
      openDrawers.has(key) ? openDrawers.delete(key) : openDrawers.set(key, true);
      renderPublications();
      return;
    }

    const cp = e.target.closest('[data-copy]');
    if (cp) {
      const pub = PUBLICATIONS.find((p) => p.id === cp.dataset.copy);
      if (!pub) return;
      const done = () => {
        cp.textContent = 'Copied ✓';
        setTimeout(() => { cp.textContent = 'Copy BibTeX'; }, 1600);
      };
      navigator.clipboard ? navigator.clipboard.writeText(pub.bibtex).then(done).catch(done) : done();
    }
  });

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle('active', b === btn));
      renderPublications();
    });
  });

  searchEl?.addEventListener('input', (e) => {
    query = e.target.value;
    renderPublications();
  });

  document.getElementById('print-cv-btn')?.addEventListener('click', () => window.print());

  /* Two-Page Switcher (Overview vs CV) */
  const pagePanels = {
    overview: document.getElementById('page-overview'),
    cv: document.getElementById('page-cv')
  };
  const railNavs = {
    overview: document.getElementById('rail-nav-overview'),
    cv: document.getElementById('rail-nav-cv')
  };
  const mobileNavs = {
    overview: document.getElementById('mobile-nav-overview'),
    cv: document.getElementById('mobile-nav-cv')
  };
  const pageBtns = document.querySelectorAll('[data-page-target]');
  const CV_SECTION_IDS = new Set(['cv', 'cv-education', 'cv-experience', 'cv-honors', 'cv-service', 'cv-teaching']);

  function setPage(page, { scrollToTop = true, updateHash = true } = {}) {
    const target = page === 'cv' ? 'cv' : 'overview';
    Object.entries(pagePanels).forEach(([k, el]) => el?.classList.toggle('active', k === target));
    Object.entries(railNavs).forEach(([k, el]) => {
      if (el) el.style.display = k === target ? 'block' : 'none';
    });
    Object.entries(mobileNavs).forEach(([k, el]) => {
      if (el) el.style.display = k === target ? 'flex' : 'none';
    });
    pageBtns.forEach((btn) => {
      if (btn.classList.contains('page-switch-btn')) {
        const isAct = btn.dataset.pageTarget === target;
        btn.classList.toggle('active', isAct);
        btn.setAttribute('aria-pressed', String(isAct));
      }
    });
    if (updateHash && history.replaceState) {
      history.replaceState(null, '', target === 'cv' ? '#cv' : '#biography');
    }
    if (scrollToTop) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }

  pageBtns.forEach((btn) => {
    btn.addEventListener('click', () => setPage(btn.dataset.pageTarget));
  });

  function syncFromHash() {
    const hash = (window.location.hash || '').replace('#', '');
    if (CV_SECTION_IDS.has(hash)) {
      setPage('cv', { scrollToTop: hash === 'cv', updateHash: false });
      if (hash !== 'cv') {
        document.getElementById(hash)?.scrollIntoView();
      }
    } else {
      setPage('overview', { scrollToTop: !hash, updateHash: false });
      if (hash) {
        document.getElementById(hash)?.scrollIntoView();
      }
    }
  }

  window.addEventListener('hashchange', syncFromHash);

  /* Scroll-Spy for Sticky Left Rail & Mobile Strip */
  const sections = document.querySelectorAll('main section[id]');
  const spyLinks = document.querySelectorAll('.rail-nav a[href^="#"], .mobile-nav-strip a[href^="#"]');

  if ('IntersectionObserver' in window && sections.length) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.target.closest('.page-panel.active')) {
            const id = entry.target.id;
            spyLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
          }
        });
      },
      { rootMargin: '-18% 0px -65% 0px', threshold: 0.01 }
    );
    sections.forEach((s) => obs.observe(s));
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ==========================================================================
     Interactive 3D Tensor Medallion (Pointer Tilt + Click C-ZIPTF Decompose)
     ========================================================================== */
  const tensorSvg = document.getElementById('tensor-svg');
  const tensorBtn = document.getElementById('tensor-medallion');
  const tensorStatusEl = document.getElementById('tensor-status');
  const railEl = document.querySelector('.identity-rail');

  if (tensorSvg && tensorBtn) {
    const VERTS = [
      [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
      [-1, -1,  1], [1, -1,  1], [1, 1,  1], [-1, 1,  1]
    ];
    const EDGES = [
      [0,1],[1,2],[2,3],[3,0],
      [4,5],[5,6],[6,7],[7,4],
      [0,4],[1,5],[2,6],[3,7]
    ];
    const SLICES = [
      { verts: [[0,-1,-1],[0,1,-1],[0,1,1],[0,-1,1]], offset: [-0.95, 0, 0], fill: '#111111' },
      { verts: [[-1,0,-1],[1,0,-1],[1,0,1],[-1,0,1]], offset: [0, -0.95, 0], fill: '#525252' },
      { verts: [[-1,-1,0],[1,-1,0],[1,1,0],[-1,1,0]], offset: [0, 0, 0.95], fill: '#888888' }
    ];
    const CELLS = [
      { pos: [-0.36, -0.22, 0.28], r: 5.2, color: '#111111' },
      { pos: [ 0.34,  0.18, -0.22], r: 5.8, color: '#444444' },
      { pos: [ 0.04,  0.42,  0.34], r: 4.0, color: '#777777' }
    ];

    let rotX = 0.52;
    let rotY = 0.68;
    let targetX = 0.52;
    let targetY = 0.68;
    let decomposed = false;
    let split = 0;
    let rafId = null;

    function project([x, y, z], rx, ry) {
      const cy = Math.cos(ry), sy = Math.sin(ry);
      const x1 = x * cy - z * sy;
      const z1 = x * sy + z * cy;
      const cx = Math.cos(rx), sx = Math.sin(rx);
      const y2 = y * cx - z1 * sx;
      const z2 = y * sx + z1 * cx;
      const scale = 21 / (1 + z2 * 0.14);
      return [42 + x1 * scale, 42 + y2 * scale, z2];
    }

    function drawTensor() {
      rotX += (targetX - rotX) * 0.12;
      rotY += (targetY - rotY) * 0.12;
      const goalSplit = decomposed ? 1 : 0;
      split += (goalSplit - split) * 0.14;

      const pts = VERTS.map((v) => project(v, rotX, rotY));
      const edgeOpacity = Math.max(0.14, 0.42 - split * 0.26).toFixed(2);

      let svg = `<g fill="none" stroke="#111111" stroke-width="1" opacity="${edgeOpacity}">`;
      EDGES.forEach(([a, b]) => {
        svg += `<line x1="${pts[a][0].toFixed(1)}" y1="${pts[a][1].toFixed(1)}" x2="${pts[b][0].toFixed(1)}" y2="${pts[b][1].toFixed(1)}" />`;
      });
      svg += '</g>';

      if (split > 0.02) {
        SLICES.forEach((sl) => {
          const sPts = sl.verts.map(([vx, vy, vz]) =>
            project([vx + sl.offset[0] * split * 0.45, vy + sl.offset[1] * split * 0.45, vz + sl.offset[2] * split * 0.45], rotX, rotY)
          );
          const poly = sPts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
          svg += `<polygon points="${poly}" fill="${sl.fill}" fill-opacity="${(split * 0.12).toFixed(2)}" stroke="${sl.fill}" stroke-opacity="${(split * 0.65).toFixed(2)}" stroke-width="1" />`;
        });
      }

      CELLS.forEach((c, idx) => {
        const off = SLICES[idx].offset;
        const [px, py] = project(
          [c.pos[0] + off[0] * split * 0.45, c.pos[1] + off[1] * split * 0.45, c.pos[2] + off[2] * split * 0.45],
          rotX,
          rotY
        );
        svg += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${c.r}" fill="${c.color}" fill-opacity="0.10" stroke="${c.color}" stroke-width="0.9" stroke-opacity="0.45" />`;
      });

      svg += `<text x="42" y="46" text-anchor="middle" font-size="13" font-weight="600" fill="#111111" style="font-family:var(--font-serif);opacity:${(1 - split * 0.55).toFixed(2)};">DC</text>`;
      tensorSvg.innerHTML = svg;

      const settled =
        Math.abs(targetX - rotX) < 0.002 &&
        Math.abs(targetY - rotY) < 0.002 &&
        Math.abs(goalSplit - split) < 0.004;
      if (!settled) {
        rafId = requestAnimationFrame(drawTensor);
      } else {
        rafId = null;
      }
    }

    function kickTensor() {
      if (!rafId) rafId = requestAnimationFrame(drawTensor);
    }

    railEl?.addEventListener('pointermove', (e) => {
      const rect = railEl.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      targetY = 0.68 + nx * 1.1;
      targetX = 0.52 - ny * 0.85;
      kickTensor();
    });

    railEl?.addEventListener('pointerleave', () => {
      targetX = 0.52;
      targetY = 0.68;
      kickTensor();
    });

    tensorBtn.addEventListener('click', () => {
      decomposed = !decomposed;
      if (tensorStatusEl) {
        tensorStatusEl.textContent = decomposed ? 'C-ZIPTF · rank-3' : 'click to factorize';
        tensorStatusEl.classList.toggle('visible', decomposed);
      }
      kickTensor();
    });

    drawTensor();
  }

  /* ==========================================================================
     Bio Easter Eggs: Novels · Playable Chess Puzzles · Kitchen Lab Baking
     ========================================================================== */
  const eggDrawerEl = document.getElementById('bio-egg-drawer');
  const eggBtns = document.querySelectorAll('.bio-egg-btn');

  const CHESS_PUZZLES = [
    {
      name: 'Back-Rank Mate',
      hint: 'Black’s king has no luft—send the rook all the way down the open file.',
      from: 'd1',
      to: 'd8',
      pieces: { g8: 'bk', f7: 'bp', g7: 'bp', h7: 'bp', g1: 'wk', d1: 'wr', f2: 'wp', g2: 'wp', h2: 'wp' }
    },
    {
      name: 'Battery on the Long Diagonal',
      hint: 'The b2 bishop guards g7—bring the queen right next to the black king.',
      from: 'h6',
      to: 'g7',
      pieces: { g8: 'bk', f8: 'br', f7: 'bp', h7: 'bp', g1: 'wk', h6: 'wq', b2: 'wb', f2: 'wp', g2: 'wp', h2: 'wp' }
    },
    {
      name: 'Philidor’s Smothered Mate',
      hint: 'Black’s own rook and pawns trap the king on h8—find the knight jump.',
      from: 'g5',
      to: 'f7',
      pieces: { h8: 'bk', g8: 'br', g7: 'bp', h7: 'bp', g1: 'wk', g5: 'wn', f2: 'wp', g2: 'wp', h2: 'wp' }
    }
  ];

  const PIECE_GLYPH = {
    wk: '♔', wq: '♕', wr: '♖', wb: '♗', wn: '♘', wp: '♙',
    bk: '♚', bq: '♛', br: '♜', bb: '♝', bn: '♞', bp: '♟'
  };
  const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];

  let activeEgg = null;
  let puzzleIdx = 0;
  let chessSelected = null;
  let chessSolved = false;
  let chessMessage = 'White to move · Mate in 1. Click a white piece, then its destination square.';
  let wrongSq = null;

  function setEgg(egg) {
    activeEgg = activeEgg === egg ? null : egg;
    eggBtns.forEach((b) => b.classList.toggle('active', b.dataset.egg === activeEgg));
    if (!eggDrawerEl) return;
    if (!activeEgg) {
      eggDrawerEl.classList.remove('open');
      eggDrawerEl.innerHTML = '';
      return;
    }
    eggDrawerEl.classList.add('open');
    renderEgg();
  }

  function resetChess(nextIndex = puzzleIdx) {
    puzzleIdx = (nextIndex + CHESS_PUZZLES.length) % CHESS_PUZZLES.length;
    chessSelected = null;
    chessSolved = false;
    wrongSq = null;
    chessMessage = 'White to move · Mate in 1. Click a white piece, then its destination square.';
    renderEgg();
  }

  function renderEgg() {
    if (!eggDrawerEl || !activeEgg) return;

    if (activeEgg === 'novels') {
      eggDrawerEl.innerHTML = `
        <div class="egg-header">
          <span class="egg-title">Bookshelf · Three Favorites</span>
          <button type="button" class="egg-close" data-egg-close aria-label="Close">✕</button>
        </div>
        <ol class="novel-list">
          <li class="novel-item"><span class="novel-num">01</span><div><span class="novel-name">Gilead</span><span class="novel-author">— Marilynne Robinson</span></div></li>
          <li class="novel-item"><span class="novel-num">02</span><div><span class="novel-name">The Brothers Karamazov</span><span class="novel-author">— Fyodor Dostoevsky</span></div></li>
          <li class="novel-item"><span class="novel-num">03</span><div><span class="novel-name">Beloved</span><span class="novel-author">— Toni Morrison</span></div></li>
        </ol>
        <p class="egg-note">Always looking for the next great novel—send recommendations.</p>
      `;
      return;
    }

    if (activeEgg === 'baking') {
      eggDrawerEl.innerHTML = `
        <div class="egg-header">
          <span class="egg-title">Kitchen Lab Protocols</span>
          <button type="button" class="egg-close" data-egg-close aria-label="Close">✕</button>
        </div>
        <div class="bake-list">
          <div class="bake-row">
            <div class="bake-name">Cream Puffs (Choux au Craquelin)</div>
            <p class="bake-proto"><strong>Critical step:</strong> Dry the pâte à choux on the stove until a thin film coats the pan, and never open the oven door during the first 25 minutes.</p>
          </div>
          <div class="bake-row">
            <div class="bake-name">Baklava</div>
            <p class="bake-proto"><strong>Critical step:</strong> Brush each phyllo sheet paper-thin with clarified butter, then pour cooled honey-citrus syrup over the hot tray straight from the oven.</p>
          </div>
          <div class="bake-row">
            <div class="bake-name">Tiramisu</div>
            <p class="bake-proto"><strong>Critical step:</strong> Quick one-second espresso dip per ladyfinger (no soaking) layered under airy mascarpone cream, then an overnight cold set before cocoa dusting.</p>
          </div>
        </div>
        <p class="egg-note">Always happy to swap pastry recipes or troubleshoot choux hydration.</p>
      `;
      return;
    }

    if (activeEgg === 'chess') {
      const puz = CHESS_PUZZLES[puzzleIdx];
      const boardPieces = { ...puz.pieces };
      if (chessSolved) {
        boardPieces[puz.to] = boardPieces[puz.from];
        delete boardPieces[puz.from];
      }

      let squaresHtml = '';
      for (let rank = 8; rank >= 1; rank--) {
        for (let f = 0; f < 8; f++) {
          const sq = `${FILES[f]}${rank}`;
          const isLight = (rank + f) % 2 === 1;
          const piece = boardPieces[sq] || '';
          const classes = ['chess-sq', isLight ? 'light' : 'dark'];
          if (piece) classes.push(piece.startsWith('w') ? 'white-piece' : 'black-piece');
          if (chessSelected === sq) classes.push('selected');
          if (chessSolved && sq === puz.to) classes.push('solved');
          if (wrongSq === sq) classes.push('wrong');
          squaresHtml += `<button type="button" class="${classes.join(' ')}" data-sq="${sq}" aria-label="${sq}${piece ? ' ' + piece : ''}">${piece ? PIECE_GLYPH[piece] : ''}</button>`;
        }
      }

      eggDrawerEl.innerHTML = `
        <div class="egg-header">
          <span class="egg-title">Chess · Puzzle ${puzzleIdx + 1} / ${CHESS_PUZZLES.length}</span>
          <button type="button" class="egg-close" data-egg-close aria-label="Close">✕</button>
        </div>
        <div class="chess-wrap">
          <div class="chess-board" role="grid" aria-label="Chess puzzle board">${squaresHtml}</div>
          <div class="chess-side">
            <h3 class="chess-puzzle-name">${puz.name}</h3>
            <p class="chess-status ${chessSolved ? 'solved' : ''}">${chessMessage}</p>
            <div class="chess-controls">
              <button type="button" class="rail-btn" data-chess-hint>Hint</button>
              <button type="button" class="rail-btn" data-chess-reset>Reset</button>
              <button type="button" class="rail-btn" data-chess-next>Next puzzle →</button>
            </div>
          </div>
        </div>
      `;
    }
  }

  eggBtns.forEach((btn) => {
    btn.addEventListener('click', () => setEgg(btn.dataset.egg));
  });

  eggDrawerEl?.addEventListener('click', (e) => {
    if (e.target.closest('[data-egg-close]')) {
      setEgg(null);
      return;
    }
    if (e.target.closest('[data-chess-hint]')) {
      chessMessage = CHESS_PUZZLES[puzzleIdx].hint;
      renderEgg();
      return;
    }
    if (e.target.closest('[data-chess-reset]')) {
      resetChess(puzzleIdx);
      return;
    }
    if (e.target.closest('[data-chess-next]')) {
      resetChess(puzzleIdx + 1);
      return;
    }
    const sqBtn = e.target.closest('[data-sq]');
    if (sqBtn && !chessSolved) {
      const sq = sqBtn.dataset.sq;
      const puz = CHESS_PUZZLES[puzzleIdx];
      const piece = puz.pieces[sq];
      wrongSq = null;

      if (!chessSelected) {
        if (piece && piece.startsWith('w')) {
          chessSelected = sq;
          chessMessage = `Selected ${sq}. Now click the winning square.`;
          renderEgg();
        }
      } else if (sq === chessSelected) {
        chessSelected = null;
        chessMessage = 'White to move · Mate in 1.';
        renderEgg();
      } else if (piece && piece.startsWith('w')) {
        chessSelected = sq;
        chessMessage = `Selected ${sq}. Now click the winning square.`;
        renderEgg();
      } else if (chessSelected === puz.from && sq === puz.to) {
        chessSolved = true;
        chessSelected = null;
        chessMessage = `Checkmate (${puz.from} → ${puz.to}#)! Clearly we should play a game — email me.`;
        renderEgg();
      } else {
        wrongSq = sq;
        chessSelected = null;
        chessMessage = 'Not mate in 1—try another square (or tap Hint).';
        renderEgg();
      }
    }
  });

  updateCounts();
  renderPublications();
  syncFromHash();
})();
