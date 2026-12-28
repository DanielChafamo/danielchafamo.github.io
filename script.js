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
      summary: 'We profiled serial CSF and tumor samples from trial NCT05168423 at single-cell resolution. Infused CAR T cells activated in both groups, but clinical response tracked the host immune compartment: responders expanded cytotoxic CD56dimCD16+ NK cells early, while non-responders had clonal Treg expansion and baseline scavenger myeloid states.',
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
      summary: 'Paired snATAC-seq and snRNA-seq of 10 million PBMCs from 1,108 Finnish donors, mapping 51,083 cis-eQTLs, 338,100 cis-caQTLs, 119,094 fine-mapped variants, and 496,488 enhancer-gene links to trace how immune disease variants act across cell types.',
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
      summary: 'Spatial and single-cell transcriptomics across 31 cell types around malignant Hodgkin-Reed-Sternberg cells pointed to IL-13 / IL4R-IL13RA1 signaling as a tumor survival factor, which held up in CRISPR screens and antibody blockade.',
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
      summary: 'Phase 1 trial (NCT05168423) in 18 adults with recurrent EGFR-amplified glioblastoma. We established 2.5 × 10⁷ cells as the maximum tolerated dose, tracked reversible neurotoxicity and CSF CAR T expansion, and saw radiographic tumor shrinkage in 62% of evaluable patients.',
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
      summary: 'Review of tensor decomposition methods for multi-omics data, covering sparse count models, identifiability, and practical scaling across single-cell and spatial studies.',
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
      summary: 'Introduces ZIPTF and consensus aggregation (C-ZIPTF) for sparse multi-sample single-cell RNA-seq tensors. Compared with matrix-flattening baselines, it improved reconstruction accuracy by up to 2.4× and recovered more stable gene programs.',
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
      summary: 'Oral talk covering serial CSF and tumor single-cell immune patterns that separate responders from non-responders after bivalent CAR T therapy in recurrent glioblastoma.',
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
      summary: 'Single-nucleus RNA-seq and Visium HD spatial data from postmortem glioblastoma brains identifying CD44+/MHC-I+ reactive oligodendrocytes near tumors and candidate FGF-FGFR signaling.',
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
      summary: 'ASCO 2025 abstract reporting phase 1 safety, dosing, and early radiographic responses for intracerebroventricular bivalent CAR T cells in recurrent glioblastoma.',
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
      summary: 'Minisymposium talk on zero-inflated Poisson tensor factorization and consensus factor aggregation for single-cell data.',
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
      summary: 'Serial single-cell analysis of tumor and immune shifts after intracranial CAR T infusion in recurrent glioblastoma.',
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
      summary: 'Clinical cohort study following pancreatic cystic neoplasm progression in patients with hereditary high-risk pancreatic cancer mutations.',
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
      summary: 'ASH abstract presenting early spatial transcriptomic mapping of the tumor neighborhood in classic Hodgkin lymphoma.',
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
     Bio Easter Eggs: Novels · Playable Chess Puzzles · Kitchen Lab Baking
     ========================================================================== */
  const eggDrawerEl = document.getElementById('bio-egg-drawer');
  const eggBtns = document.querySelectorAll('.bio-egg-btn');

  const CHESS_CLASSICS = [
    {
      name: 'The Opera Game',
      meta: 'Paul Morphy vs. Duke Karl & Count Isouard · Paris, 1858',
      side: 'w',
      prompt: 'White to move. Complete Morphy’s two-move finish.',
      solvedNote: '16. Qb8+! Nxb8 17. Rd8#. Morphy gave up his queen to clear the d-file for checkmate during a performance of The Barber of Seville.',
      steps: [
        {
          from: 'b3',
          to: 'b8',
          san: '16. Qb8+!',
          hint: 'Sacrifice the queen on the back rank to pull the d7 knight off the d-file.',
          reply: { from: 'd7', to: 'b8', san: '16... Nxb8' },
          afterReply: '16. Qb8+! Black must capture with 16... Nxb8. Finish the mate.'
        },
        {
          from: 'd1',
          to: 'd8',
          san: '17. Rd8#',
          hint: 'The bishop on g5 covers d8 and e7. Bring the rook straight down.'
        }
      ],
      pieces: {
        a2: 'wp', a7: 'bp', b2: 'wp', b3: 'wq', c1: 'wk', c2: 'wp', d1: 'wr',
        d7: 'bn', e4: 'wp', e5: 'bp', e6: 'bq', e8: 'bk', f2: 'wp', f7: 'bp',
        f8: 'bb', g2: 'wp', g5: 'wb', g7: 'bp', h2: 'wp', h7: 'bp', h8: 'br'
      }
    },
    {
      name: 'The Immortal Game',
      meta: 'Adolf Anderssen vs. Lionel Kieseritzky · London, 1851',
      side: 'w',
      prompt: 'White to move. Down both rooks and a bishop, find the mate in two.',
      solvedNote: '22. Qf6+! Nxf6 23. Be7#. Anderssen gave up both rooks, a bishop, and his queen to mate with three minor pieces.',
      steps: [
        {
          from: 'f3',
          to: 'f6',
          san: '22. Qf6+!',
          hint: 'Give up the queen on f6 so the g8 knight has to abandon the e7 square.',
          reply: { from: 'g8', to: 'f6', san: '22... Nxf6' },
          afterReply: '22. Qf6+! Forced 22... Nxf6. Deliver checkmate.'
        },
        {
          from: 'd6',
          to: 'e7',
          san: '23. Be7#',
          hint: 'Now that e7 is unguarded, step the dark-squared bishop in for mate.'
        }
      ],
      pieces: {
        a1: 'bq', a2: 'wp', a6: 'bn', a7: 'bp', a8: 'br', b5: 'bp', c2: 'wp',
        c8: 'bb', d3: 'wp', d5: 'wn', d6: 'wb', d7: 'bp', d8: 'bk', e2: 'wk',
        e5: 'wp', f3: 'wq', f7: 'bp', g1: 'bb', g4: 'wp', g7: 'wn', g8: 'bn',
        h5: 'wp', h7: 'bp', h8: 'br'
      }
    },
    {
      name: 'The Gold Coin Game',
      meta: 'Stepan Levitsky vs. Frank Marshall · Breslau, 1912',
      side: 'b',
      prompt: 'Black to move. Find Marshall’s famous quiet queen move.',
      solvedNote: '23... Qg3!! White resigned on the spot. Every way of capturing the queen runs into mate or a losing knight fork.',
      steps: [
        {
          from: 'c3',
          to: 'g3',
          san: '23... Qg3!!',
          hint: 'Put the queen right in front of the white king where it can be taken three different ways, threatening Qxh2#.'
        }
      ],
      pieces: {
        a2: 'wp', a7: 'bp', b7: 'bp', c2: 'wp', c3: 'bq', c5: 'wr', d4: 'bn',
        e6: 'bp', f1: 'wr', f2: 'wp', f8: 'br', g1: 'wk', g2: 'wp', g5: 'wq',
        g7: 'bp', g8: 'bk', h2: 'wp', h3: 'br', h7: 'bp'
      }
    },
    {
      name: 'Boden’s Mate',
      meta: 'R. Schulder vs. Samuel Boden · London, 1853',
      side: 'b',
      prompt: 'Black to move. Find the two-move crisscrossing bishop mate.',
      solvedNote: '14... Qxc3+! 15. bxc3 Ba3#. The queen sacrifice tears open the a3-c1 diagonal for the classic two-bishop mate.',
      steps: [
        {
          from: 'f6',
          to: 'c3',
          san: '14... Qxc3+!',
          hint: 'Capture on c3 with the queen to drag the b2 pawn out of the way.',
          reply: { from: 'b2', to: 'c3', san: '15. bxc3' },
          afterReply: '14... Qxc3+! Forced 15. bxc3. Complete Boden’s Mate.'
        },
        {
          from: 'f8',
          to: 'a3',
          san: '15... Ba3#',
          hint: 'Your bishop on f5 already guards b1 and c2. Slide the other bishop to a3.'
        }
      ],
      pieces: {
        a2: 'wp', a7: 'bp', b2: 'wp', b7: 'bp', c1: 'wk', c3: 'wp', c6: 'bn',
        c7: 'bp', c8: 'bk', d1: 'wr', d2: 'wn', d5: 'wb', e3: 'wb', e8: 'br',
        f2: 'wp', f3: 'wq', f4: 'wp', f5: 'bb', f6: 'bq', f8: 'bb', g7: 'bp',
        h1: 'wr', h2: 'wp', h7: 'bp', h8: 'br'
      }
    }
  ];

  const PIECE_GLYPH = {
    wk: '♔', wq: '♕', wr: '♖', wb: '♗', wn: '♘', wp: '♙',
    bk: '♚', bq: '♛', br: '♜', bb: '♝', bn: '♞', bp: '♟'
  };
  const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];

  let activeEgg = null;
  let classicIdx = 0;
  let chessBoard = { ...CHESS_CLASSICS[0].pieces };
  let chessStep = 0;
  let chessSelected = null;
  let chessSolved = false;
  let chessWaiting = false;
  let chessTimer = null;
  let chessLastMove = [];
  let chessMessage = CHESS_CLASSICS[0].prompt;
  let wrongSq = null;

  function clearChessTimer() {
    if (chessTimer) {
      clearTimeout(chessTimer);
      chessTimer = null;
    }
    chessWaiting = false;
  }

  function setEgg(egg) {
    clearChessTimer();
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

  function resetChess(nextIndex = classicIdx) {
    clearChessTimer();
    classicIdx = (nextIndex + CHESS_CLASSICS.length) % CHESS_CLASSICS.length;
    const classic = CHESS_CLASSICS[classicIdx];
    chessBoard = { ...classic.pieces };
    chessStep = 0;
    chessSelected = null;
    chessSolved = false;
    chessLastMove = [];
    wrongSq = null;
    chessMessage = classic.prompt;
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
          <li class="novel-item">
            <span class="novel-num">01</span>
            <div>
              <div><span class="novel-name">Gilead</span><span class="novel-author">by Marilynne Robinson</span></div>
              <blockquote class="novel-quote">“There are a thousand thousand reasons to live this life, every one of them sufficient.”</blockquote>
            </div>
          </li>
          <li class="novel-item">
            <span class="novel-num">02</span>
            <div>
              <div><span class="novel-name">The Brothers Karamazov</span><span class="novel-author">by Fyodor Dostoevsky</span></div>
              <blockquote class="novel-quote">“Though I may not believe in the order of the universe, yet I love the sticky little leaves as they open in spring.”</blockquote>
            </div>
          </li>
          <li class="novel-item">
            <span class="novel-num">03</span>
            <div>
              <div><span class="novel-name">Beloved</span><span class="novel-author">by Toni Morrison</span></div>
              <blockquote class="novel-quote">“You your best thing, Sethe. You are.”</blockquote>
            </div>
          </li>
        </ol>
        <p class="egg-note">Always happy to get a good book recommendation.</p>
      `;
      return;
    }

    if (activeEgg === 'baking') {
      eggDrawerEl.innerHTML = `
        <div class="egg-header">
          <span class="egg-title">Baking Notes</span>
          <button type="button" class="egg-close" data-egg-close aria-label="Close">✕</button>
        </div>
        <div class="bake-list">
          <div class="bake-row">
            <div class="bake-name">Cream Puffs (Choux au Craquelin)</div>
            <p class="bake-proto">Cook the choux dough on the stove until a thin film sticks to the pan, and keep the oven door shut for the first 25 minutes.</p>
          </div>
          <div class="bake-row">
            <div class="bake-name">Baklava</div>
            <p class="bake-proto">Brush each sheet of phyllo lightly with clarified butter, then pour cool honey-citrus syrup over the tray right out of the oven.</p>
          </div>
          <div class="bake-row">
            <div class="bake-name">Tiramisu</div>
            <p class="bake-proto">Dip each ladyfinger in espresso for about a second so it does not turn soggy, layer with mascarpone cream, and chill overnight before adding cocoa.</p>
          </div>
        </div>
        <p class="egg-note">Happy to swap recipes anytime.</p>
      `;
      return;
    }

    if (activeEgg === 'chess') {
      const classic = CHESS_CLASSICS[classicIdx];
      const ranks = classic.side === 'w' ? [8, 7, 6, 5, 4, 3, 2, 1] : [1, 2, 3, 4, 5, 6, 7, 8];
      const fileIdxs = classic.side === 'w' ? [0, 1, 2, 3, 4, 5, 6, 7] : [7, 6, 5, 4, 3, 2, 1, 0];

      let squaresHtml = '';
      for (const rank of ranks) {
        for (const f of fileIdxs) {
          const sq = `${FILES[f]}${rank}`;
          const isLight = (rank + f) % 2 === 0;
          const piece = chessBoard[sq] || '';
          const classes = ['chess-sq', isLight ? 'light' : 'dark'];
          if (piece) classes.push(piece.startsWith('w') ? 'white-piece' : 'black-piece');
          if (chessLastMove.includes(sq) && !chessSolved) classes.push('last-move');
          if (chessSelected === sq) classes.push('selected');
          if (chessSolved && chessLastMove.includes(sq)) classes.push('solved');
          if (wrongSq === sq) classes.push('wrong');
          squaresHtml += `<button type="button" class="${classes.join(' ')}" data-sq="${sq}" aria-label="${sq}${piece ? ' ' + piece : ''}">${piece ? PIECE_GLYPH[piece] : ''}</button>`;
        }
      }

      eggDrawerEl.innerHTML = `
        <div class="egg-header">
          <span class="egg-title">Chess History · ${classicIdx + 1} / ${CHESS_CLASSICS.length}</span>
          <button type="button" class="egg-close" data-egg-close aria-label="Close">✕</button>
        </div>
        <div class="chess-wrap">
          <div class="chess-board" role="grid" aria-label="Classic chess position board">${squaresHtml}</div>
          <div class="chess-side">
            <div>
              <h3 class="chess-puzzle-name">${classic.name}</h3>
              <p class="chess-meta">${classic.meta}</p>
            </div>
            <p class="chess-status ${chessSolved ? 'solved' : ''}">${chessMessage}</p>
            <div class="chess-controls">
              <button type="button" class="rail-btn" data-chess-hint>Hint</button>
              <button type="button" class="rail-btn" data-chess-reset>Reset</button>
              <button type="button" class="rail-btn" data-chess-next>Next classic →</button>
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
      if (!chessSolved && !chessWaiting) {
        const step = CHESS_CLASSICS[classicIdx].steps[chessStep];
        chessMessage = step.hint;
        renderEgg();
      }
      return;
    }
    if (e.target.closest('[data-chess-reset]')) {
      resetChess(classicIdx);
      return;
    }
    if (e.target.closest('[data-chess-next]')) {
      resetChess(classicIdx + 1);
      return;
    }
    const sqBtn = e.target.closest('[data-sq]');
    if (sqBtn && !chessSolved && !chessWaiting) {
      const sq = sqBtn.dataset.sq;
      const classic = CHESS_CLASSICS[classicIdx];
      const step = classic.steps[chessStep];
      const piece = chessBoard[sq];
      const isOwn = Boolean(piece && piece.startsWith(classic.side));
      wrongSq = null;

      if (!chessSelected) {
        if (isOwn) {
          chessSelected = sq;
          chessMessage = `Selected ${sq}. Click the destination square.`;
          renderEgg();
        }
      } else if (sq === chessSelected) {
        chessSelected = null;
        chessMessage = chessStep === 0 ? classic.prompt : classic.steps[chessStep - 1].afterReply;
        renderEgg();
      } else if (isOwn) {
        chessSelected = sq;
        chessMessage = `Selected ${sq}. Click the destination square.`;
        renderEgg();
      } else if (chessSelected === step.from && sq === step.to) {
        chessBoard[step.to] = chessBoard[step.from];
        delete chessBoard[step.from];
        chessLastMove = [step.from, step.to];
        chessSelected = null;

        if (chessStep === classic.steps.length - 1) {
          chessSolved = true;
          chessMessage = classic.solvedNote;
          renderEgg();
        } else {
          chessWaiting = true;
          chessMessage = `${step.san} Playing forced reply...`;
          renderEgg();
          chessTimer = setTimeout(() => {
            if (step.reply) {
              chessBoard[step.reply.to] = chessBoard[step.reply.from];
              delete chessBoard[step.reply.from];
              chessLastMove = [step.reply.from, step.reply.to];
            }
            chessStep += 1;
            chessWaiting = false;
            chessTimer = null;
            chessMessage = step.afterReply;
            renderEgg();
          }, 480);
        }
      } else {
        wrongSq = sq;
        chessSelected = null;
        chessMessage = 'Not the historic move. Try another square, or click Hint.';
        renderEgg();
      }
    }
  });

  updateCounts();
  renderPublications();
  syncFromHash();
})();
