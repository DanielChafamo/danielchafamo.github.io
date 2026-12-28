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

  const TRACK_ORDER = ['cart', 'tensor', 'spatial'];

  const RESEARCH_TRACKS = {
    cart: {
      roman: 'I',
      title: 'Tumor-Immune Remodeling in Cancer Immunotherapy',
      filename: 'chafamo-fig-1-car-t-remodeling.svg',
      figLabel: 'Fig. I · Graphical Abstract',
      figKicker: 'Cell 2026 · Nat Med 2025',
      caption: 'A. Intracerebroventricular bivalent EGFR/IL-13Rα2 CAR T infusion in recurrent glioblastoma with serial CSF and tumor profiling. B. Infused CAR T cells engage dual antigens and activate across patients. C. Clinical outcomes diverge in the endogenous host immune compartment: early cytotoxic CD56dim CD16+ NK expansion in responders versus clonal FOXP3+ Tregs and baseline scavenger myeloid states in non-responders.',
      ids: ['cell-2026', 'natmed-2025', 'talk-sno-2025', 'abs-asco-2025', 'abs-cyto-2025', 'abs-no-2026'],
      svg: `
        <svg class="ga-svg" viewBox="0 0 760 320" role="img" aria-label="Graphical abstract showing ICV bivalent EGFR/IL-13Ra2 CAR T therapy in recurrent glioblastoma, uniform CAR T activation across patients, and divergent host immunity with early cytotoxic NK expansion in responders versus clonal Tregs and baseline scavenger myeloid cells in non-responders">
          <defs>
            <pattern id="{{P}}ga-hatch-cart" width="5" height="5" patternTransform="rotate(-45)" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="5" stroke="var(--ink-primary)" stroke-opacity="0.2" stroke-width="1"/>
            </pattern>
            <pattern id="{{P}}ga-hatch-dense-cart" width="3.5" height="3.5" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="3.5" stroke="var(--ink-primary)" stroke-opacity="0.28" stroke-width="0.9"/>
            </pattern>
            <pattern id="{{P}}ga-stipple-cart" width="4" height="4" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="0.65" fill="var(--ink-primary)" fill-opacity="0.28"/>
            </pattern>
            <marker id="{{P}}ga-arrow-cart" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M1.2 1.8L8.5 5L1.2 8.2" fill="none" stroke="var(--ink-primary)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </marker>
            <marker id="{{P}}ga-inhibit-cart" viewBox="0 0 8 12" refX="6" refY="6" markerWidth="6" markerHeight="9" orient="auto">
              <line x1="6" y1="1" x2="6" y2="11" stroke="var(--ink-primary)" stroke-width="1.8" stroke-linecap="round"/>
            </marker>
          </defs>

          <!-- Zone A: Clinical Cohort & Serial Profiling -->
          <text x="14" y="23" font-family="var(--font-mono)" font-size="8.2" letter-spacing="0.07em" fill="var(--ink-primary)">A · PHASE 1 rGBM COHORT</text>

          <rect x="14" y="32" width="192" height="148" rx="4" fill="var(--bg-surface)" stroke="var(--ink-primary)" stroke-width="1.2"/>
          <!-- Sagittal brain silhouette & lateral ventricle -->
          <path d="M55 112 C49 84 68 56 106 52 C145 48 172 68 172 95 C172 113 159 125 142 125 C135 125 130 121 126 125 C121 132 118 140 110 140 C104 140 104 128 102 123 C86 125 63 123 55 112 Z" fill="var(--bg-subtle)" stroke="var(--ink-primary)" stroke-width="1.25" stroke-linejoin="round"/>
          <!-- Subtle cortical sulci -->
          <path d="M74 72 C84 68 94 72 98 79 M116 58 C120 66 128 70 138 69 M68 97 C78 96 84 103 90 108 M128 110 C138 110 148 114 156 112" fill="none" stroke="var(--rule)" stroke-width="0.95" stroke-linecap="round"/>
          <!-- Lateral ventricle -->
          <path d="M88 94 C97 81 118 80 127 91 C119 95 103 96 88 94 Z" fill="var(--bg-surface)" stroke="var(--ink-secondary)" stroke-width="1"/>
          <!-- rGBM tumor lesion -->
          <ellipse cx="145" cy="88" rx="16" ry="12" fill="url(#{{P}}ga-hatch-dense-cart)" stroke="var(--ink-primary)" stroke-width="1.15" stroke-dasharray="2.5 1.8"/>
          <line x1="156" y1="78" x2="173" y2="57" stroke="var(--ink-secondary)" stroke-width="0.85"/>
          <text x="175" y="55" font-family="var(--font-mono)" font-size="7.2" fill="var(--ink-primary)">rGBM</text>
          <!-- Ommaya reservoir & ICV catheter -->
          <path d="M81 48 C81 42 93 42 93 48 Z" fill="var(--ink-primary)"/>
          <line x1="87" y1="48" x2="103" y2="87" stroke="var(--ink-primary)" stroke-width="1.6" stroke-linecap="round"/>
          <circle cx="103" cy="87" r="2.2" fill="var(--ink-primary)"/>
          <text x="74" y="47" text-anchor="end" font-family="var(--font-mono)" font-size="7.2" fill="var(--ink-muted)">ICV</text>

          <text x="110" y="157" text-anchor="middle" font-family="var(--font-serif)" font-size="11.5" fill="var(--ink-primary)">Bivalent CAR T Infusion</text>
          <text x="110" y="171" text-anchor="middle" font-family="var(--font-mono)" font-size="7.8" fill="var(--ink-muted)">EGFR / IL-13Rα2 · Ventricular</text>

          <line x1="110" y1="180" x2="110" y2="196" stroke="var(--ink-primary)" stroke-width="1.2" marker-end="url(#{{P}}ga-arrow-cart)"/>

          <!-- Serial Sampling Card -->
          <rect x="14" y="200" width="192" height="106" rx="4" fill="var(--bg-surface)" stroke="var(--rule)" stroke-width="1.1" stroke-dasharray="3 2.5"/>
          <text x="26" y="218" font-family="var(--font-mono)" font-size="7.8" letter-spacing="0.06em" fill="var(--ink-muted)">SERIAL SAMPLING</text>
          <line x1="34" y1="246" x2="186" y2="246" stroke="var(--rule)" stroke-width="1.1"/>
          <circle cx="36" cy="246" r="4" fill="var(--bg-surface)" stroke="var(--ink-primary)" stroke-width="1.35"/>
          <circle cx="86" cy="246" r="4" fill="var(--ink-primary)"/>
          <circle cx="136" cy="246" r="4" fill="var(--ink-primary)"/>
          <circle cx="184" cy="246" r="4" fill="var(--ink-primary)"/>
          <text x="36" y="236" text-anchor="middle" font-family="var(--font-mono)" font-size="7.4" fill="var(--ink-muted)">Pre</text>
          <text x="86" y="236" text-anchor="middle" font-family="var(--font-mono)" font-size="7.4" fill="var(--ink-primary)">D1–3</text>
          <text x="136" y="236" text-anchor="middle" font-family="var(--font-mono)" font-size="7.4" fill="var(--ink-primary)">D7–14</text>
          <text x="184" y="236" text-anchor="middle" font-family="var(--font-mono)" font-size="7.4" fill="var(--ink-muted)">D28+</text>
          <line x1="26" y1="264" x2="194" y2="264" stroke="var(--rule-soft)" stroke-width="1"/>
          <text x="26" y="280" font-family="var(--font-mono)" font-size="8" fill="var(--ink-primary)">scRNA-seq · paired TCR / BCR</text>
          <text x="26" y="294" font-family="var(--font-sans)" font-size="8.4" fill="var(--ink-muted)">Longitudinal CSF &amp; tumor tissue</text>

          <!-- Connector A -> B -->
          <line x1="206" y1="152" x2="228" y2="152" stroke="var(--ink-primary)" stroke-width="1.25" marker-end="url(#{{P}}ga-arrow-cart)"/>

          <!-- Zone B: Infused CAR T Compartment -->
          <text x="232" y="23" font-family="var(--font-mono)" font-size="8.2" letter-spacing="0.07em" fill="var(--ink-primary)">B · INFUSED CAR T</text>
          <rect x="232" y="32" width="174" height="274" rx="4" fill="var(--bg-surface)" stroke="var(--ink-primary)" stroke-width="1.2"/>
          <rect x="236" y="36" width="166" height="266" rx="2.5" fill="none" stroke="var(--rule-soft)" stroke-width="0.9"/>

          <!-- Dual-target CAR T synapse -->
          <circle cx="284" cy="96" r="24" fill="var(--ink-primary)"/>
          <circle cx="284" cy="96" r="19.5" fill="none" stroke="var(--ink-inverse)" stroke-opacity="0.32" stroke-width="0.9" stroke-dasharray="2 2"/>
          <text x="284" y="94" text-anchor="middle" font-family="var(--font-mono)" font-size="8.2" fill="var(--ink-inverse)">CAR</text>
          <text x="284" y="105" text-anchor="middle" font-family="var(--font-mono)" font-size="7.5" fill="var(--ink-inverse)" opacity="0.82">T cell</text>

          <!-- Upper EGFR receptor arm -->
          <path d="M307 88 L325 84 M325 84 L332 78 M325 84 L333 88" fill="none" stroke="var(--ink-primary)" stroke-width="1.45" stroke-linecap="round"/>
          <circle cx="337" cy="83" r="3.4" fill="var(--bg-surface)" stroke="var(--ink-primary)" stroke-width="1.2"/>
          <text x="322" y="70" text-anchor="middle" font-family="var(--font-mono)" font-size="7" fill="var(--ink-secondary)">EGFR</text>

          <!-- Lower IL-13Ra2 receptor arm -->
          <path d="M307 104 L325 108 M325 108 L333 104 M325 108 L332 114" fill="none" stroke="var(--ink-primary)" stroke-width="1.45" stroke-linecap="round"/>
          <polygon points="333,109 340,105 340,113" fill="var(--ink-primary)"/>
          <text x="323" y="128" text-anchor="middle" font-family="var(--font-mono)" font-size="7" fill="var(--ink-secondary)">IL-13Rα2</text>

          <!-- Target glioma cell -->
          <circle cx="366" cy="96" r="23" fill="url(#{{P}}ga-hatch-cart)" stroke="var(--ink-primary)" stroke-width="1.25"/>
          <text x="366" y="99" text-anchor="middle" font-family="var(--font-serif)" font-size="9.5" fill="var(--ink-primary)">Glioma</text>

          <!-- Cytokine dots -->
          <circle cx="316" cy="54" r="1.4" fill="var(--ink-primary)"/>
          <circle cx="326" cy="51" r="1.1" fill="var(--ink-muted)"/>
          <circle cx="335" cy="56" r="1.4" fill="var(--ink-primary)"/>
          <text x="319" y="152" text-anchor="middle" font-family="var(--font-serif)" font-size="11" fill="var(--ink-primary)">Dual-target engagement</text>

          <line x1="246" y1="166" x2="392" y2="166" stroke="var(--rule-soft)" stroke-width="1"/>

          <!-- Longitudinal CAR T activation sparkline -->
          <text x="246" y="182" font-family="var(--font-mono)" font-size="7.3" letter-spacing="0.05em" fill="var(--ink-muted)">CSF CAR T ACTIVATION</text>
          <line x1="250" y1="248" x2="388" y2="248" stroke="var(--rule)" stroke-width="1"/>
          <line x1="250" y1="194" x2="250" y2="248" stroke="var(--rule)" stroke-width="1"/>
          <path d="M252 244 C270 241 284 202 312 200 C340 198 362 213 386 218" fill="none" stroke="var(--ink-primary)" stroke-width="1.6"/>
          <path d="M252 244 C272 242 288 207 316 205 C344 203 365 218 386 223" fill="none" stroke="var(--ink-secondary)" stroke-width="1.25" stroke-dasharray="3.5 2.5"/>
          <line x1="254" y1="262" x2="270" y2="262" stroke="var(--ink-primary)" stroke-width="1.6"/>
          <text x="274" y="264.5" font-family="var(--font-mono)" font-size="7" fill="var(--ink-primary)">Responders</text>
          <line x1="330" y1="262" x2="346" y2="262" stroke="var(--ink-secondary)" stroke-width="1.25" stroke-dasharray="3 2"/>
          <text x="350" y="264.5" font-family="var(--font-mono)" font-size="7" fill="var(--ink-muted)">Non-resp.</text>

          <text x="319" y="283" text-anchor="middle" font-family="var(--font-serif)" font-size="9.6" fill="var(--ink-primary)">Activates in all patients;</text>
          <text x="319" y="295" text-anchor="middle" font-family="var(--font-serif)" font-style="italic" font-size="9.6" fill="var(--ink-secondary)">outcome tracks host immunity</text>

          <!-- Divergent Flow Curves B -> C -->
          <path d="M406 138 C425 138 425 96 444 96" fill="none" stroke="var(--ink-primary)" stroke-width="1.45" marker-end="url(#{{P}}ga-arrow-cart)"/>
          <path d="M406 168 C425 168 425 242 444 242" fill="none" stroke="var(--ink-primary)" stroke-width="1.2" stroke-dasharray="4 2.5" marker-end="url(#{{P}}ga-arrow-cart)"/>

          <!-- Zone C: Endogenous Host Divergence -->
          <text x="448" y="23" font-family="var(--font-mono)" font-size="8.2" letter-spacing="0.07em" fill="var(--ink-primary)">C · ENDOGENOUS HOST COMPARTMENT</text>

          <!-- Upper Card: Responders -->
          <rect x="448" y="32" width="298" height="130" rx="4" fill="var(--bg-surface)" stroke="var(--ink-primary)" stroke-width="1.55"/>
          <rect x="460" y="43" width="80" height="16" rx="2.5" fill="var(--ink-primary)"/>
          <text x="500" y="54" text-anchor="middle" font-family="var(--font-mono)" font-size="7.6" letter-spacing="0.06em" fill="var(--ink-inverse)">RESPONDERS</text>
          <text x="734" y="54" text-anchor="end" font-family="var(--font-mono)" font-size="7.5" fill="var(--ink-muted)">Tumor regression</text>

          <!-- Cytotoxic NK cells & polarized lytic granules -->
          <g>
            <circle cx="484" cy="96" r="14" fill="var(--ink-primary)"/>
            <circle cx="481" cy="94" r="6" fill="none" stroke="var(--ink-inverse)" stroke-opacity="0.45" stroke-width="1"/>
            <text x="484" y="100" text-anchor="middle" font-family="var(--font-mono)" font-size="7" fill="var(--ink-inverse)">NK</text>

            <circle cx="480" cy="127" r="11" fill="var(--ink-primary)"/>
            <text x="480" y="129.5" text-anchor="middle" font-family="var(--font-mono)" font-size="6.4" fill="var(--ink-inverse)">NK</text>

            <!-- Lytic granules -->
            <circle cx="506" cy="94" r="2" fill="var(--ink-primary)"/>
            <circle cx="514" cy="99" r="1.8" fill="var(--ink-primary)"/>
            <circle cx="508" cy="107" r="1.8" fill="var(--ink-secondary)"/>
            <circle cx="519" cy="105" r="2" fill="var(--ink-primary)"/>
            <circle cx="513" cy="117" r="1.6" fill="var(--ink-secondary)"/>
            <line x1="502" y1="102" x2="528" y2="108" stroke="var(--ink-primary)" stroke-width="1.15" marker-end="url(#{{P}}ga-arrow-cart)"/>

            <!-- Lysing tumor target -->
            <circle cx="554" cy="110" r="17" fill="url(#{{P}}ga-hatch-cart)" stroke="var(--ink-primary)" stroke-width="1.2" stroke-dasharray="3.5 2.5"/>
            <path d="M547 104 L561 116 M561 104 L547 116" stroke="var(--ink-primary)" stroke-width="1.15" stroke-linecap="round"/>
            <circle cx="574" cy="96" r="2" fill="var(--ink-muted)"/>
            <circle cx="578" cy="113" r="1.6" fill="var(--ink-muted)"/>
            <circle cx="571" cy="126" r="1.8" fill="var(--ink-muted)"/>
          </g>
          <text x="460" y="152" font-family="var(--font-mono)" font-size="7.4" fill="var(--ink-secondary)">CD56dim CD16+ NK · PRF1 / GZMB</text>

          <!-- Mini NK kinetic plot -->
          <rect x="606" y="68" width="128" height="72" rx="3" fill="var(--bg-subtle)" stroke="var(--rule-soft)" stroke-width="1"/>
          <text x="615" y="81" font-family="var(--font-serif)" font-size="9.5" fill="var(--ink-primary)">Early NK surge</text>
          <line x1="616" y1="124" x2="724" y2="124" stroke="var(--rule)" stroke-width="0.9"/>
          <path d="M618 124 L618 120 C638 118 652 88 678 86 C698 85 712 94 722 97 L722 124 Z" fill="url(#{{P}}ga-hatch-cart)"/>
          <path d="M618 120 C638 118 652 88 678 86 C698 85 712 94 722 97" fill="none" stroke="var(--ink-primary)" stroke-width="1.6"/>
          <text x="670" y="135" text-anchor="middle" font-family="var(--font-mono)" font-size="6.8" fill="var(--ink-muted)">D0 → D7 → D14</text>

          <!-- Lower Card: Non-Responders -->
          <rect x="448" y="176" width="298" height="130" rx="4" fill="var(--bg-surface)" stroke="var(--rule)" stroke-width="1.2" stroke-dasharray="4 2.5"/>
          <rect x="460" y="187" width="104" height="16" rx="2.5" fill="var(--bg-subtle)" stroke="var(--rule)" stroke-width="1"/>
          <text x="512" y="198" text-anchor="middle" font-family="var(--font-mono)" font-size="7.5" letter-spacing="0.05em" fill="var(--ink-secondary)">NON-RESPONDERS</text>
          <text x="734" y="198" text-anchor="end" font-family="var(--font-mono)" font-size="7.5" fill="var(--ink-muted)">Progression / resistance</text>

          <!-- Left sub-diagram: Clonal Treg Expansion -->
          <g>
            <path d="M486 236 L512 227 L510 258 Z" fill="none" stroke="var(--rule)" stroke-width="0.9" stroke-dasharray="2 1.5"/>
            <circle cx="484" cy="236" r="11" fill="url(#{{P}}ga-hatch-cart)" stroke="var(--ink-primary)" stroke-width="1.15"/>
            <circle cx="513" cy="227" r="10.5" fill="url(#{{P}}ga-hatch-cart)" stroke="var(--ink-primary)" stroke-width="1.15"/>
            <circle cx="510" cy="257" r="10.5" fill="url(#{{P}}ga-hatch-cart)" stroke="var(--ink-primary)" stroke-width="1.15"/>
            <text x="484" y="238.5" text-anchor="middle" font-family="var(--font-mono)" font-size="6.2" fill="var(--ink-primary)">Treg</text>
            <line x1="528" y1="242" x2="555" y2="242" stroke="var(--ink-primary)" stroke-width="1.3" marker-end="url(#{{P}}ga-inhibit-cart)"/>
            <circle cx="574" cy="242" r="10.5" fill="var(--bg-surface)" stroke="var(--ink-muted)" stroke-width="1.1" stroke-dasharray="2.5 2"/>
            <text x="574" y="244.5" text-anchor="middle" font-family="var(--font-mono)" font-size="6.2" fill="var(--ink-muted)">Teff</text>
            <text x="460" y="285" font-family="var(--font-serif)" font-size="10.2" fill="var(--ink-primary)">Clonal FOXP3+ Tregs</text>
            <text x="460" y="297" font-family="var(--font-mono)" font-size="7.2" fill="var(--ink-muted)">Shared TCR expansion</text>
          </g>

          <line x1="600" y1="212" x2="600" y2="296" stroke="var(--rule-soft)" stroke-width="1"/>

          <!-- Right sub-diagram: Baseline Scavenger Myeloid -->
          <g>
            <path d="M652 220 C670 214 690 222 693 236 C698 250 684 264 666 262 C648 265 634 254 638 240 C640 227 644 223 652 220 Z" fill="url(#{{P}}ga-stipple-cart)" stroke="var(--ink-primary)" stroke-width="1.25"/>
            <ellipse cx="660" cy="239" rx="7" ry="9" fill="var(--bg-surface)" stroke="var(--ink-primary)" stroke-width="1"/>
            <circle cx="677" cy="233" r="3.5" fill="var(--bg-surface)" stroke="var(--ink-primary)" stroke-width="0.9"/>
            <circle cx="679" cy="249" r="4" fill="var(--bg-surface)" stroke="var(--ink-primary)" stroke-width="0.9"/>
            <circle cx="648" cy="250" r="2.8" fill="var(--bg-surface)" stroke="var(--ink-primary)" stroke-width="0.9"/>
            <text x="612" y="285" font-family="var(--font-serif)" font-size="10.2" fill="var(--ink-primary)">Scavenger myeloid</text>
            <text x="612" y="297" font-family="var(--font-mono)" font-size="7.2" fill="var(--ink-muted)">Baseline (t0) niche state</text>
          </g>
        </svg>
      `
    },
    tensor: {
      roman: 'II',
      title: 'Statistical & Tensor Methods for Genomics',
      filename: 'chafamo-fig-2-cziptf-scbtf.svg',
      figLabel: 'Fig. II · Graphical Abstract',
      figKicker: 'BMC Bioinf 2024 · La Mat 2025',
      caption: 'A. Single-cell cohorts form a three-way sparse count tensor (donors × cell types × genes) with excess structural and technical zeros. B. C-ZIPTF models the zero-inflated Poisson distribution directly without flattening and aggregates multiple restarts via consensus alignment (scBTF). C. Output rank-R triads link donor profiles, cell types, and gene programs with up to 2.4× higher reconstruction accuracy.',
      ids: ['bmc-2024', 'lamat-2025', 'abs-siam-2025'],
      svg: `
        <svg class="ga-svg" viewBox="0 0 760 320" role="img" aria-label="Graphical abstract showing a 3D zero-inflated single-cell count tensor of donors by cell types by genes, the C-ZIPTF zero-inflated Poisson tensor factorization model with consensus aggregation across restarts, and output rank-R donor, cell-type, and gene programs achieving up to 2.4x reconstruction accuracy">
          <defs>
            <pattern id="{{P}}ga-hatch-tensor" width="5" height="5" patternTransform="rotate(-45)" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="5" stroke="var(--ink-primary)" stroke-opacity="0.18" stroke-width="1"/>
            </pattern>
            <pattern id="{{P}}ga-hatch-dense-tensor" width="3.5" height="3.5" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="3.5" stroke="var(--ink-primary)" stroke-opacity="0.28" stroke-width="0.9"/>
            </pattern>
            <marker id="{{P}}ga-arrow-tensor" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M1.2 1.8L8.5 5L1.2 8.2" fill="none" stroke="var(--ink-primary)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </marker>
          </defs>

          <!-- Zone A: 3-Way Zero-Inflated Tensor -->
          <text x="14" y="23" font-family="var(--font-mono)" font-size="8.2" letter-spacing="0.07em" fill="var(--ink-primary)">A · 3-WAY SINGLE-CELL TENSOR</text>

          <!-- Isometric Tensor Cube -->
          <polygon points="48,68 86,40 202,40 164,68" fill="url(#{{P}}ga-hatch-tensor)" stroke="var(--ink-primary)" stroke-width="1.2" stroke-linejoin="round"/>
          <polygon points="164,68 202,40 202,156 164,184" fill="var(--bg-subtle)" stroke="var(--ink-primary)" stroke-width="1.2" stroke-linejoin="round"/>
          <rect x="48" y="68" width="116" height="116" fill="var(--bg-surface)" stroke="var(--ink-primary)" stroke-width="1.35"/>

          <!-- Grid subdivisions -->
          <line x1="77" y1="68" x2="77" y2="184" stroke="var(--rule-soft)" stroke-width="1"/>
          <line x1="106" y1="68" x2="106" y2="184" stroke="var(--rule-soft)" stroke-width="1"/>
          <line x1="135" y1="68" x2="135" y2="184" stroke="var(--rule-soft)" stroke-width="1"/>
          <line x1="48" y1="97" x2="164" y2="97" stroke="var(--rule-soft)" stroke-width="1"/>
          <line x1="48" y1="126" x2="164" y2="126" stroke="var(--rule-soft)" stroke-width="1"/>
          <line x1="48" y1="155" x2="164" y2="155" stroke="var(--rule-soft)" stroke-width="1"/>
          <line x1="77" y1="68" x2="115" y2="40" stroke="var(--rule-soft)" stroke-width="0.9"/>
          <line x1="106" y1="68" x2="144" y2="40" stroke="var(--rule-soft)" stroke-width="0.9"/>
          <line x1="135" y1="68" x2="173" y2="40" stroke="var(--rule-soft)" stroke-width="0.9"/>
          <line x1="164" y1="97" x2="202" y2="69" stroke="var(--rule-soft)" stroke-width="0.9"/>
          <line x1="164" y1="126" x2="202" y2="98" stroke="var(--rule-soft)" stroke-width="0.9"/>
          <line x1="164" y1="155" x2="202" y2="127" stroke="var(--rule-soft)" stroke-width="0.9"/>

          <!-- Sparse non-zero counts & explicit zeros -->
          <circle cx="62.5" cy="82.5" r="5" fill="var(--ink-primary)"/>
          <text x="91.5" y="86" text-anchor="middle" font-family="var(--font-mono)" font-size="9" fill="var(--ink-muted)" opacity="0.55">0</text>
          <circle cx="120.5" cy="82.5" r="3.4" fill="var(--ink-secondary)"/>
          <text x="149.5" y="86" text-anchor="middle" font-family="var(--font-mono)" font-size="9" fill="var(--ink-muted)" opacity="0.55">0</text>

          <text x="62.5" y="115" text-anchor="middle" font-family="var(--font-mono)" font-size="9" fill="var(--ink-muted)" opacity="0.55">0</text>
          <circle cx="91.5" cy="111.5" r="5.6" fill="var(--ink-primary)"/>
          <text x="120.5" y="115" text-anchor="middle" font-family="var(--font-mono)" font-size="9" fill="var(--ink-muted)" opacity="0.55">0</text>
          <text x="149.5" y="115" text-anchor="middle" font-family="var(--font-mono)" font-size="9" fill="var(--ink-muted)" opacity="0.55">0</text>

          <text x="62.5" y="144" text-anchor="middle" font-family="var(--font-mono)" font-size="9" fill="var(--ink-muted)" opacity="0.55">0</text>
          <text x="91.5" y="144" text-anchor="middle" font-family="var(--font-mono)" font-size="9" fill="var(--ink-muted)" opacity="0.55">0</text>
          <circle cx="120.5" cy="140.5" r="3.8" fill="var(--ink-secondary)"/>
          <circle cx="149.5" cy="140.5" r="5.2" fill="var(--ink-primary)"/>

          <circle cx="62.5" cy="169.5" r="3.2" fill="var(--ink-secondary)"/>
          <text x="91.5" y="173" text-anchor="middle" font-family="var(--font-mono)" font-size="9" fill="var(--ink-muted)" opacity="0.55">0</text>
          <circle cx="120.5" cy="169.5" r="4.8" fill="var(--ink-primary)"/>
          <text x="149.5" y="173" text-anchor="middle" font-family="var(--font-mono)" font-size="9" fill="var(--ink-muted)" opacity="0.55">0</text>

          <!-- Orthogonal Axis Labels -->
          <text x="28" y="126" text-anchor="middle" transform="rotate(-90 28 126)" font-family="var(--font-mono)" font-size="8" fill="var(--ink-secondary)">Genes (K)</text>
          <text x="106" y="199" text-anchor="middle" font-family="var(--font-mono)" font-size="8" fill="var(--ink-secondary)">Cell Types (J)</text>
          <text x="144" y="34" text-anchor="middle" font-family="var(--font-mono)" font-size="8" fill="var(--ink-secondary)">Samples / Donors (I)</text>

          <!-- Zero-Inflated Histogram Inset -->
          <rect x="14" y="212" width="214" height="94" rx="4" fill="var(--bg-surface)" stroke="var(--rule)" stroke-width="1.1"/>
          <text x="25" y="227" font-family="var(--font-mono)" font-size="7.4" letter-spacing="0.05em" fill="var(--ink-primary)">ZERO-INFLATED COUNTS</text>
          <text x="218" y="227" text-anchor="end" font-family="var(--font-mono)" font-size="7" fill="var(--ink-muted)">No flattening</text>
          <line x1="28" y1="281" x2="214" y2="281" stroke="var(--rule)" stroke-width="1"/>
          <!-- Excess zero spike -->
          <rect x="38" y="237" width="18" height="44" rx="1" fill="var(--ink-primary)"/>
          <text x="62" y="248" font-family="var(--font-serif)" font-style="italic" font-size="9.5" fill="var(--ink-primary)">π · δ₀</text>
          <!-- Poisson tail bars -->
          <rect x="84" y="264" width="14" height="17" rx="1" fill="url(#{{P}}ga-hatch-tensor)" stroke="var(--ink-primary)" stroke-width="0.9"/>
          <rect x="103" y="257" width="14" height="24" rx="1" fill="url(#{{P}}ga-hatch-tensor)" stroke="var(--ink-primary)" stroke-width="0.9"/>
          <rect x="122" y="262" width="14" height="19" rx="1" fill="url(#{{P}}ga-hatch-tensor)" stroke="var(--ink-primary)" stroke-width="0.9"/>
          <rect x="141" y="270" width="14" height="11" rx="1" fill="url(#{{P}}ga-hatch-tensor)" stroke="var(--ink-primary)" stroke-width="0.9"/>
          <rect x="160" y="275" width="14" height="6" rx="1" fill="url(#{{P}}ga-hatch-tensor)" stroke="var(--ink-primary)" stroke-width="0.9"/>
          <rect x="179" y="278" width="14" height="3" rx="1" fill="url(#{{P}}ga-hatch-tensor)" stroke="var(--ink-primary)" stroke-width="0.9"/>
          <path d="M84 266 C98 250 116 250 132 260 C150 270 170 276 196 279" fill="none" stroke="var(--ink-primary)" stroke-width="1.15" stroke-dasharray="2.5 2"/>
          <text x="158" y="253" font-family="var(--font-serif)" font-style="italic" font-size="9.5" fill="var(--ink-secondary)">Pois(λ)</text>
          <text x="47" y="294" text-anchor="middle" font-family="var(--font-mono)" font-size="7.2" fill="var(--ink-primary)">0</text>
          <text x="138" y="294" text-anchor="middle" font-family="var(--font-mono)" font-size="7.2" fill="var(--ink-muted)">1   2   3   4   5+  UMI</text>

          <!-- Connector A -> B -->
          <line x1="228" y1="148" x2="248" y2="148" stroke="var(--ink-primary)" stroke-width="1.25" marker-end="url(#{{P}}ga-arrow-tensor)"/>

          <!-- Zone B: C-ZIPTF Model & Consensus -->
          <text x="252" y="23" font-family="var(--font-mono)" font-size="8.2" letter-spacing="0.07em" fill="var(--ink-primary)">B · PROBABILISTIC MODEL</text>

          <rect x="252" y="32" width="216" height="136" rx="4" fill="var(--bg-surface)" stroke="var(--ink-primary)" stroke-width="1.35"/>
          <rect x="252" y="32" width="216" height="24" rx="4" fill="var(--ink-primary)"/>
          <rect x="252" y="50" width="216" height="6" fill="var(--ink-primary)"/>
          <text x="264" y="47.5" font-family="var(--font-mono)" font-size="9" letter-spacing="0.06em" fill="var(--ink-inverse)">C-ZIPTF</text>
          <text x="456" y="47.5" text-anchor="end" font-family="var(--font-mono)" font-size="7.2" fill="var(--ink-inverse)" opacity="0.78">ZERO-INFLATED POISSON</text>

          <text x="360" y="81" text-anchor="middle" font-family="var(--font-serif)" font-style="italic" font-size="10.8" fill="var(--ink-primary)">Xᵢⱼₖ ~ π · δ₀ + (1 − π) · Pois(λᵢⱼₖ)</text>
          <text x="360" y="103" text-anchor="middle" font-family="var(--font-serif)" font-style="italic" font-size="10.8" fill="var(--ink-secondary)">λᵢⱼₖ = Σᵣ  aᵢᵣ · bⱼᵣ · cₖᵣ</text>

          <line x1="266" y1="118" x2="454" y2="118" stroke="var(--rule-soft)" stroke-width="1"/>
          <text x="360" y="136" text-anchor="middle" font-family="var(--font-mono)" font-size="7.6" fill="var(--ink-primary)">Separates dropout zeros (π)</text>
          <text x="360" y="151" text-anchor="middle" font-family="var(--font-mono)" font-size="7.6" fill="var(--ink-muted)">from true expression rate (λ)</text>

          <line x1="360" y1="168" x2="360" y2="184" stroke="var(--ink-primary)" stroke-width="1.2" marker-end="url(#{{P}}ga-arrow-tensor)"/>

          <!-- Consensus Aggregation Box -->
          <rect x="252" y="188" width="216" height="118" rx="4" fill="var(--bg-surface)" stroke="var(--rule)" stroke-width="1.15"/>
          <text x="264" y="205" font-family="var(--font-mono)" font-size="7.6" letter-spacing="0.05em" fill="var(--ink-primary)">CONSENSUS AGGREGATION (scBTF)</text>

          <rect x="264" y="216" width="52" height="17" rx="2.5" fill="var(--bg-subtle)" stroke="var(--rule)" stroke-width="1"/>
          <text x="290" y="227.5" text-anchor="middle" font-family="var(--font-mono)" font-size="7.2" fill="var(--ink-secondary)">Run 1</text>
          <rect x="264" y="239" width="52" height="17" rx="2.5" fill="var(--bg-subtle)" stroke="var(--rule)" stroke-width="1"/>
          <text x="290" y="250.5" text-anchor="middle" font-family="var(--font-mono)" font-size="7.2" fill="var(--ink-secondary)">Run 2</text>
          <rect x="264" y="262" width="52" height="17" rx="2.5" fill="var(--bg-subtle)" stroke="var(--rule)" stroke-width="1" stroke-dasharray="2.5 2"/>
          <text x="290" y="273.5" text-anchor="middle" font-family="var(--font-mono)" font-size="7.2" fill="var(--ink-muted)">Run M</text>

          <path d="M316 224 C334 224 334 247 346 247" fill="none" stroke="var(--ink-secondary)" stroke-width="1"/>
          <line x1="316" y1="247.5" x2="346" y2="247.5" stroke="var(--ink-primary)" stroke-width="1.1"/>
          <path d="M316 270 C334 270 334 248 346 248" fill="none" stroke="var(--ink-secondary)" stroke-width="1"/>

          <circle cx="360" cy="247.5" r="14" fill="var(--bg-surface)" stroke="var(--ink-primary)" stroke-width="1.3"/>
          <circle cx="360" cy="247.5" r="9.5" fill="url(#{{P}}ga-hatch-tensor)" stroke="var(--rule)" stroke-width="0.8"/>
          <text x="360" y="250.5" text-anchor="middle" font-family="var(--font-mono)" font-size="7.2" fill="var(--ink-primary)">med</text>

          <line x1="374" y1="247.5" x2="394" y2="247.5" stroke="var(--ink-primary)" stroke-width="1.2" marker-end="url(#{{P}}ga-arrow-tensor)"/>

          <rect x="398" y="224" width="58" height="47" rx="3.5" fill="var(--ink-primary)"/>
          <text x="427" y="244" text-anchor="middle" font-family="var(--font-serif)" font-size="10" fill="var(--ink-inverse)">Stable</text>
          <text x="427" y="258" text-anchor="middle" font-family="var(--font-mono)" font-size="7.5" fill="var(--ink-inverse)" opacity="0.85">Factors</text>

          <text x="360" y="295" text-anchor="middle" font-family="var(--font-mono)" font-size="7.2" fill="var(--ink-muted)">Aligns restarts · suppresses run variance</text>

          <!-- Connector B -> C -->
          <line x1="468" y1="148" x2="488" y2="148" stroke="var(--ink-primary)" stroke-width="1.25" marker-end="url(#{{P}}ga-arrow-tensor)"/>

          <!-- Zone C: Rank-R Programs & Reconstruction Benchmark -->
          <text x="492" y="23" font-family="var(--font-mono)" font-size="8.2" letter-spacing="0.07em" fill="var(--ink-primary)">C · RANK-R FACTOR PROGRAMS</text>

          <rect x="492" y="32" width="254" height="164" rx="4" fill="var(--bg-surface)" stroke="var(--ink-primary)" stroke-width="1.2"/>
          <text x="504" y="49" font-family="var(--font-serif)" font-style="italic" font-size="10.5" fill="var(--ink-secondary)">𝒳  ≈  Σᵣ  aᵣ ⊗ bᵣ ⊗ cᵣ</text>

          <!-- Triad r = 1 -->
          <g transform="translate(510,64)">
            <!-- Gene vector c1 -->
            <rect x="0" y="24" width="12" height="72" rx="1.5" fill="var(--bg-subtle)" stroke="var(--ink-primary)" stroke-width="1.1"/>
            <rect x="0" y="24" width="12" height="18" fill="var(--ink-primary)"/>
            <rect x="0" y="52" width="12" height="12" fill="var(--ink-primary)" opacity="0.5"/>
            <rect x="0" y="76" width="12" height="20" fill="var(--ink-primary)"/>
            <!-- Cell-type vector b1 -->
            <rect x="18" y="13" width="58" height="10" rx="1.5" fill="var(--bg-subtle)" stroke="var(--ink-primary)" stroke-width="1.1"/>
            <rect x="18" y="13" width="28" height="10" fill="var(--ink-primary)"/>
            <rect x="56" y="13" width="12" height="10" fill="var(--ink-primary)" opacity="0.45"/>
            <!-- Donor vector a1 -->
            <polygon points="18,8 34,-4 46,-4 30,8" fill="var(--ink-primary)"/>
            <text x="50" y="2" font-family="var(--font-serif)" font-style="italic" font-size="9" fill="var(--ink-primary)">a₁</text>
            <text x="80" y="21" font-family="var(--font-serif)" font-style="italic" font-size="9" fill="var(--ink-primary)">b₁</text>
            <text x="6" y="108" text-anchor="middle" font-family="var(--font-serif)" font-style="italic" font-size="9" fill="var(--ink-primary)">c₁</text>
            <text x="46" y="108" text-anchor="middle" font-family="var(--font-mono)" font-size="7.4" fill="var(--ink-muted)">r = 1</text>
          </g>

          <text x="606" y="118" text-anchor="middle" font-family="var(--font-serif)" font-size="16" fill="var(--ink-muted)">+</text>

          <!-- Triad r = 2 -->
          <g transform="translate(620,64)">
            <rect x="0" y="24" width="12" height="72" rx="1.5" fill="var(--bg-subtle)" stroke="var(--ink-primary)" stroke-width="1.1"/>
            <rect x="0" y="34" width="12" height="22" fill="url(#{{P}}ga-hatch-dense-tensor)"/>
            <rect x="0" y="68" width="12" height="16" fill="var(--ink-primary)" opacity="0.72"/>
            <rect x="18" y="13" width="58" height="10" rx="1.5" fill="var(--bg-subtle)" stroke="var(--ink-primary)" stroke-width="1.1"/>
            <rect x="36" y="13" width="26" height="10" fill="url(#{{P}}ga-hatch-dense-tensor)"/>
            <polygon points="18,8 34,-4 46,-4 30,8" fill="url(#{{P}}ga-hatch-dense-tensor)" stroke="var(--ink-primary)" stroke-width="1"/>
            <text x="50" y="2" font-family="var(--font-serif)" font-style="italic" font-size="9" fill="var(--ink-secondary)">a₂</text>
            <text x="80" y="21" font-family="var(--font-serif)" font-style="italic" font-size="9" fill="var(--ink-secondary)">b₂</text>
            <text x="6" y="108" text-anchor="middle" font-family="var(--font-serif)" font-style="italic" font-size="9" fill="var(--ink-secondary)">c₂</text>
            <text x="46" y="108" text-anchor="middle" font-family="var(--font-mono)" font-size="7.4" fill="var(--ink-muted)">r = 2</text>
          </g>

          <text x="723" y="118" text-anchor="middle" font-family="var(--font-serif)" font-size="13" fill="var(--ink-muted)">+ … R</text>
          <text x="619" y="187" text-anchor="middle" font-family="var(--font-mono)" font-size="7.2" fill="var(--ink-muted)">Donor profile (a) · Cell type (b) · Gene program (c)</text>

          <!-- Reconstruction Accuracy Benchmark Card -->
          <rect x="492" y="206" width="254" height="100" rx="4" fill="var(--bg-surface)" stroke="var(--rule)" stroke-width="1.15"/>
          <text x="504" y="223" font-family="var(--font-mono)" font-size="7.5" letter-spacing="0.05em" fill="var(--ink-primary)">RECONSTRUCTION ACCURACY</text>
          <text x="734" y="223" text-anchor="end" font-family="var(--font-mono)" font-size="7" fill="var(--ink-muted)">Relative gain</text>

          <text x="504" y="245" font-family="var(--font-mono)" font-size="7.5" fill="var(--ink-muted)">Matrix NMF</text>
          <rect x="574" y="236" width="50" height="12" rx="1.5" fill="var(--bg-subtle)" stroke="var(--rule)" stroke-width="1"/>
          <text x="630" y="245" font-family="var(--font-mono)" font-size="7.4" fill="var(--ink-muted)">1.0×</text>

          <text x="504" y="266" font-family="var(--font-mono)" font-size="7.5" fill="var(--ink-secondary)">Std. NTF</text>
          <rect x="574" y="257" width="74" height="12" rx="1.5" fill="url(#{{P}}ga-hatch-tensor)" stroke="var(--ink-primary)" stroke-width="1"/>
          <text x="654" y="266" font-family="var(--font-mono)" font-size="7.4" fill="var(--ink-secondary)">1.4×</text>

          <text x="504" y="287" font-family="var(--font-mono)" font-size="7.6" font-weight="600" fill="var(--ink-primary)">C-ZIPTF</text>
          <rect x="574" y="278" width="112" height="13" rx="1.5" fill="var(--ink-primary)"/>
          <text x="692" y="287.5" font-family="var(--font-mono)" font-size="7.6" font-weight="600" fill="var(--ink-primary)">up to 2.4×</text>
        </svg>
      `
    },
    spatial: {
      roman: 'III',
      title: 'Spatial Microenvironments & Population Immune Genetics',
      filename: 'chafamo-fig-3-spatial-multiome.svg',
      figLabel: 'Fig. III · Graphical Abstract',
      figKicker: 'Nature 2026 · Nat Comm 2026',
      caption: 'A. Spatial profiling of 31 cell types around binucleated Hodgkin–Reed–Sternberg (HRS) cells pinpoints paracrine IL-13 → IL4R/IL13RA1 survival signaling, validated by CRISPR screens and blocking antibodies. B. A 10M-PBMC paired snATAC/snRNA atlas across 1,108 donors links non-coding immune disease variants (cis-caQTLs) via 496k enhancer–gene loops to target gene regulation (cis-eQTLs).',
      ids: ['nature-2026', 'natcomm-2026', 'abs-blood-2023'],
      svg: `
        <svg class="ga-svg" viewBox="0 0 760 320" role="img" aria-label="Two-panel graphical abstract: Panel A depicts the 31-cell-type spatial niche around a binucleated Hodgkin-Reed-Sternberg cell receiving IL-13 survival signals via IL4R/IL13RA1 validated by CRISPR and blocking antibodies; Panel B depicts a 10M-PBMC paired snATAC and snRNA multiome atlas across 1,108 donors connecting cis-caQTL chromatin peaks to cis-eQTL target genes via 496k enhancer-gene loops">
          <defs>
            <pattern id="{{P}}ga-hatch-spatial" width="5" height="5" patternTransform="rotate(-45)" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="5" stroke="var(--ink-primary)" stroke-opacity="0.2" stroke-width="1"/>
            </pattern>
            <pattern id="{{P}}ga-stipple-spatial" width="4" height="4" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="0.65" fill="var(--ink-primary)" fill-opacity="0.32"/>
            </pattern>
            <marker id="{{P}}ga-arrow-spatial" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M1.2 1.8L8.5 5L1.2 8.2" fill="none" stroke="var(--ink-primary)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </marker>
          </defs>

          <!-- Panel A: Classic Hodgkin Lymphoma Spatial Niche -->
          <text x="14" y="23" font-family="var(--font-mono)" font-size="8.2" letter-spacing="0.07em" fill="var(--ink-primary)">A · HODGKIN LYMPHOMA SPATIAL NICHE</text>
          <text x="14" y="37" font-family="var(--font-mono)" font-size="7.4" fill="var(--ink-muted)">31-cell-type spatial neighborhood · Nat Comm 2026</text>

          <!-- Spatial Voronoi / Concentric Map -->
          <rect x="14" y="46" width="214" height="202" rx="4" fill="var(--bg-surface)" stroke="var(--ink-primary)" stroke-width="1.2"/>
          <g transform="translate(121,140)">
            <!-- Distance rings -->
            <circle cx="0" cy="0" r="80" fill="none" stroke="var(--rule)" stroke-width="0.9" stroke-dasharray="3.5 3"/>
            <circle cx="0" cy="0" r="49" fill="none" stroke="var(--rule-soft)" stroke-width="0.9" stroke-dasharray="2 2"/>
            <text x="0" y="-82" text-anchor="middle" font-family="var(--font-mono)" font-size="6.4" fill="var(--ink-muted)">50 μm</text>
            <text x="-38" y="-42" text-anchor="middle" font-family="var(--font-mono)" font-size="6.2" fill="var(--ink-muted)">20 μm</text>

            <!-- Proximity network lines -->
            <line x1="0" y1="0" x2="46" y2="-38" stroke="var(--rule-soft)" stroke-width="0.9"/>
            <line x1="0" y1="0" x2="58" y2="-4" stroke="var(--rule-soft)" stroke-width="0.9"/>
            <line x1="0" y1="0" x2="-52" y2="-22" stroke="var(--rule-soft)" stroke-width="0.9"/>
            <line x1="0" y1="0" x2="-44" y2="44" stroke="var(--rule-soft)" stroke-width="0.9"/>
            <line x1="0" y1="0" x2="20" y2="58" stroke="var(--rule-soft)" stroke-width="0.9"/>
            <line x1="0" y1="0" x2="54" y2="40" stroke="var(--rule-soft)" stroke-width="0.9"/>

            <!-- Surrounding immune neighborhood cells -->
            <!-- IL-13+ CD4 T cells (solid dark) -->
            <circle cx="48" cy="-38" r="10.5" fill="var(--ink-primary)"/>
            <text x="48" y="-35.5" text-anchor="middle" font-family="var(--font-mono)" font-size="6" fill="var(--ink-inverse)">IL13</text>
            <circle cx="62" cy="-5" r="9.5" fill="var(--ink-primary)"/>
            <text x="62" y="-2.5" text-anchor="middle" font-family="var(--font-mono)" font-size="5.8" fill="var(--ink-inverse)">IL13</text>

            <!-- Macrophages (hatched) -->
            <circle cx="-54" cy="-22" r="10" fill="url(#{{P}}ga-hatch-spatial)" stroke="var(--ink-primary)" stroke-width="1.1"/>
            <circle cx="20" cy="60" r="9.5" fill="url(#{{P}}ga-hatch-spatial)" stroke="var(--ink-primary)" stroke-width="1.1"/>

            <!-- Tregs (stippled) -->
            <circle cx="-46" cy="42" r="8.5" fill="url(#{{P}}ga-stipple-spatial)" stroke="var(--ink-primary)" stroke-width="1.05"/>
            <circle cx="-12" cy="-64" r="8" fill="url(#{{P}}ga-stipple-spatial)" stroke="var(--ink-primary)" stroke-width="1.05"/>

            <!-- B / stromal cells (open) -->
            <circle cx="54" cy="40" r="8" fill="var(--bg-surface)" stroke="var(--ink-primary)" stroke-width="1.05"/>
            <circle cx="-62" cy="12" r="7.5" fill="var(--bg-surface)" stroke="var(--ink-primary)" stroke-width="1.05"/>
            <circle cx="20" cy="-66" r="7.5" fill="var(--bg-surface)" stroke="var(--ink-primary)" stroke-width="1.05"/>
            <circle cx="-16" cy="66" r="7" fill="var(--bg-surface)" stroke="var(--ink-primary)" stroke-width="1.05"/>

            <!-- Central Binucleated HRS Cell ("Owl's-Eye" Morphology) -->
            <circle cx="0" cy="0" r="27" fill="url(#{{P}}ga-hatch-spatial)" stroke="var(--ink-primary)" stroke-width="1.7"/>
            <ellipse cx="-8" cy="-3" rx="7.2" ry="9" fill="var(--bg-surface)" stroke="var(--ink-primary)" stroke-width="1.15"/>
            <ellipse cx="8" cy="-2" rx="7.2" ry="9" fill="var(--bg-surface)" stroke="var(--ink-primary)" stroke-width="1.15"/>
            <circle cx="-8" cy="-3" r="2.4" fill="var(--ink-primary)"/>
            <circle cx="8" cy="-2" r="2.4" fill="var(--ink-primary)"/>
            <rect x="-13" y="10" width="26" height="11" rx="2" fill="var(--bg-surface)" stroke="var(--rule)" stroke-width="0.7"/>
            <text x="0" y="18" text-anchor="middle" font-family="var(--font-mono)" font-size="6.8" fill="var(--ink-primary)">HRS</text>

            <!-- IL4R/IL13RA1 receptor & paracrine arrow -->
            <path d="M19 -19 L25 -25 M23 -28 L25 -25 L28 -23" fill="none" stroke="var(--ink-primary)" stroke-width="1.4" stroke-linecap="round"/>
            <path d="M39 -31 L27 -22" fill="none" stroke="var(--ink-primary)" stroke-width="1.5" marker-end="url(#{{P}}ga-arrow-spatial)"/>
            <path d="M51 -6 L30 -4" fill="none" stroke="var(--ink-primary)" stroke-width="1.25" stroke-dasharray="2.5 1.8" marker-end="url(#{{P}}ga-arrow-spatial)"/>
          </g>

          <!-- Legend strip inside Spatial frame -->
          <circle cx="28" cy="236" r="3.2" fill="var(--ink-primary)"/>
          <text x="35" y="238.5" font-family="var(--font-mono)" font-size="6.7" fill="var(--ink-secondary)">IL-13+ T</text>
          <circle cx="84" cy="236" r="3.4" fill="url(#{{P}}ga-hatch-spatial)" stroke="var(--ink-primary)" stroke-width="0.9"/>
          <text x="91" y="238.5" font-family="var(--font-mono)" font-size="6.7" fill="var(--ink-secondary)">Mac</text>
          <circle cx="122" cy="236" r="3.4" fill="url(#{{P}}ga-stipple-spatial)" stroke="var(--ink-primary)" stroke-width="0.9"/>
          <text x="129" y="238.5" font-family="var(--font-mono)" font-size="6.7" fill="var(--ink-secondary)">Treg</text>
          <circle cx="162" cy="236" r="3.2" fill="var(--bg-surface)" stroke="var(--ink-primary)" stroke-width="0.9"/>
          <text x="169" y="238.5" font-family="var(--font-mono)" font-size="6.7" fill="var(--ink-muted)">Other</text>

          <!-- Mechanism & Validation Column -->
          <rect x="236" y="46" width="132" height="202" rx="4" fill="var(--bg-surface)" stroke="var(--rule)" stroke-width="1.15"/>
          <rect x="268" y="59" width="68" height="19" rx="2.5" fill="var(--ink-primary)"/>
          <text x="302" y="71.5" text-anchor="middle" font-family="var(--font-mono)" font-size="8.2" letter-spacing="0.04em" fill="var(--ink-inverse)">IL-13</text>
          <line x1="302" y1="78" x2="302" y2="96" stroke="var(--ink-primary)" stroke-width="1.25" marker-end="url(#{{P}}ga-arrow-spatial)"/>

          <rect x="246" y="100" width="112" height="39" rx="3.5" fill="var(--bg-subtle)" stroke="var(--ink-primary)" stroke-width="1.15"/>
          <text x="302" y="117" text-anchor="middle" font-family="var(--font-serif)" font-size="10.8" fill="var(--ink-primary)">IL4R / IL13RA1</text>
          <text x="302" y="131" text-anchor="middle" font-family="var(--font-mono)" font-size="6.9" fill="var(--ink-muted)">Receptor on HRS</text>

          <line x1="302" y1="139" x2="302" y2="157" stroke="var(--ink-primary)" stroke-width="1.25" marker-end="url(#{{P}}ga-arrow-spatial)"/>

          <rect x="246" y="161" width="112" height="36" rx="3.5" fill="url(#{{P}}ga-hatch-spatial)" stroke="var(--ink-primary)" stroke-width="1.1"/>
          <text x="302" y="177" text-anchor="middle" font-family="var(--font-serif)" font-size="10.2" fill="var(--ink-primary)">Survival axis</text>
          <text x="302" y="190" text-anchor="middle" font-family="var(--font-mono)" font-size="6.8" fill="var(--ink-secondary)">Tumor persistence</text>

          <line x1="248" y1="208" x2="356" y2="208" stroke="var(--rule-soft)" stroke-width="1"/>
          <text x="248" y="223" font-family="var(--font-mono)" font-size="7.3" fill="var(--ink-primary)">✓ CRISPR KO screen</text>
          <text x="248" y="237" font-family="var(--font-mono)" font-size="7.3" fill="var(--ink-primary)">✓ Blocking antibody</text>

          <!-- Panel A Bottom Strip -->
          <rect x="14" y="258" width="354" height="48" rx="4" fill="var(--bg-subtle)" stroke="var(--rule)" stroke-width="1"/>
          <text x="26" y="277" font-family="var(--font-serif)" font-size="10.8" fill="var(--ink-primary)">Targetable paracrine survival vulnerability</text>
          <text x="26" y="294" font-family="var(--font-mono)" font-size="7.3" fill="var(--ink-muted)">Spatial co-localization sustains malignant HRS niches in vivo</text>

          <!-- Panel Divider -->
          <line x1="380" y1="16" x2="380" y2="306" stroke="var(--rule)" stroke-width="1" stroke-dasharray="3.5 3.5"/>

          <!-- Panel B: 10M-PBMC Population Multiome Atlas -->
          <text x="394" y="23" font-family="var(--font-mono)" font-size="8.2" letter-spacing="0.07em" fill="var(--ink-primary)">B · 10M-PBMC MULTIOME ATLAS</text>
          <text x="394" y="37" font-family="var(--font-mono)" font-size="7.4" fill="var(--ink-muted)">Population immune genetics · Nature 2026</text>

          <!-- Metric Tiles -->
          <rect x="394" y="46" width="112" height="38" rx="4" fill="var(--bg-surface)" stroke="var(--ink-primary)" stroke-width="1.15"/>
          <text x="450" y="64" text-anchor="middle" font-family="var(--font-serif)" font-size="13.5" fill="var(--ink-primary)">1,108</text>
          <text x="450" y="77" text-anchor="middle" font-family="var(--font-mono)" font-size="7" fill="var(--ink-muted)">DONORS</text>

          <rect x="514" y="46" width="112" height="38" rx="4" fill="var(--bg-surface)" stroke="var(--ink-primary)" stroke-width="1.15"/>
          <text x="570" y="64" text-anchor="middle" font-family="var(--font-serif)" font-size="13.5" fill="var(--ink-primary)">10M</text>
          <text x="570" y="77" text-anchor="middle" font-family="var(--font-mono)" font-size="7" fill="var(--ink-muted)">PBMCs</text>

          <rect x="634" y="46" width="112" height="38" rx="4" fill="var(--ink-primary)"/>
          <text x="690" y="63.5" text-anchor="middle" font-family="var(--font-mono)" font-size="8.4" fill="var(--ink-inverse)">snATAC +</text>
          <text x="690" y="76" text-anchor="middle" font-family="var(--font-mono)" font-size="8.4" fill="var(--ink-inverse)">snRNA</text>

          <!-- Genomic Locus & Chromatin Loop Schematic -->
          <rect x="394" y="94" width="352" height="154" rx="4" fill="var(--bg-surface)" stroke="var(--ink-primary)" stroke-width="1.2"/>

          <!-- 3D Enhancer-Promoter Arch -->
          <path d="M472 150 C498 103 594 103 620 155" fill="none" stroke="var(--ink-primary)" stroke-width="1.35" stroke-dasharray="3.5 2.2" marker-end="url(#{{P}}ga-arrow-spatial)"/>
          <rect x="484" y="103" width="126" height="15" rx="2.5" fill="var(--bg-surface)" stroke="var(--rule-soft)" stroke-width="0.9"/>
          <text x="547" y="113" text-anchor="middle" font-family="var(--font-mono)" font-size="7.2" fill="var(--ink-primary)">496k enhancer–gene links</text>

          <!-- DNA Baseline -->
          <line x1="408" y1="191" x2="732" y2="191" stroke="var(--ink-primary)" stroke-width="1.35"/>

          <!-- Left Track: Allelic snATAC Peaks (cis-caQTL) -->
          <path d="M424 191 C442 191 454 148 472 148 C490 148 502 191 520 191 Z" fill="url(#{{P}}ga-hatch-spatial)" stroke="var(--ink-primary)" stroke-width="1.3"/>
          <path d="M436 191 C449 191 458 170 472 170 C486 170 495 191 508 191" fill="none" stroke="var(--ink-secondary)" stroke-width="1.15" stroke-dasharray="2.5 2"/>
          <text x="434" y="150" font-family="var(--font-mono)" font-size="6.8" fill="var(--ink-primary)">Alt</text>
          <text x="441" y="170" font-family="var(--font-mono)" font-size="6.6" fill="var(--ink-muted)">Ref</text>
          <!-- Non-coding GWAS SNP diamond -->
          <polygon points="472,184 478,191 472,198 466,191" fill="var(--ink-primary)"/>
          <text x="472" y="213" text-anchor="middle" font-family="var(--font-mono)" font-size="8.2" fill="var(--ink-primary)">cis-caQTL</text>
          <text x="472" y="226" text-anchor="middle" font-family="var(--font-mono)" font-size="7.1" fill="var(--ink-muted)">338k chromatin peaks</text>

          <!-- Right Track: Target Gene TSS + Exons + Allelic Expression (cis-eQTL) -->
          <path d="M620 191 L620 164 L642 164" fill="none" stroke="var(--ink-primary)" stroke-width="1.35" marker-end="url(#{{P}}ga-arrow-spatial)"/>
          <rect x="624" y="185" width="18" height="12" rx="1.5" fill="var(--ink-primary)"/>
          <rect x="650" y="185" width="13" height="12" rx="1.5" fill="var(--ink-primary)"/>
          <rect x="671" y="185" width="21" height="12" rx="1.5" fill="var(--ink-primary)"/>
          <text x="658" y="213" text-anchor="middle" font-family="var(--font-mono)" font-size="8.2" fill="var(--ink-primary)">cis-eQTL</text>
          <text x="658" y="226" text-anchor="middle" font-family="var(--font-mono)" font-size="7.1" fill="var(--ink-muted)">51k immune genes</text>

          <!-- Mini Allelic Expression Bar Inset -->
          <line x1="702" y1="181" x2="736" y2="181" stroke="var(--rule)" stroke-width="0.9"/>
          <rect x="706" y="168" width="11" height="13" rx="1" fill="url(#{{P}}ga-hatch-spatial)" stroke="var(--ink-primary)" stroke-width="0.9"/>
          <rect x="721" y="152" width="11" height="29" rx="1" fill="var(--ink-primary)"/>
          <text x="719" y="146" text-anchor="middle" font-family="var(--font-mono)" font-size="6.6" fill="var(--ink-muted)">RNA</text>

          <!-- Panel B Bottom Strip -->
          <rect x="394" y="258" width="352" height="48" rx="4" fill="var(--bg-subtle)" stroke="var(--rule)" stroke-width="1"/>
          <text x="406" y="277" font-family="var(--font-serif)" font-size="10.8" fill="var(--ink-primary)">Variant-to-function in immune disease</text>
          <text x="406" y="294" font-family="var(--font-mono)" font-size="7.3" fill="var(--ink-muted)">Non-coding GWAS SNP → Chromatin peak → Target gene expression</text>
        </svg>
      `
    }
  };

  function getTrackSvg(key, prefix = 'inline-') {
    const track = RESEARCH_TRACKS[key];
    return track ? track.svg.replace(/\{\{P\}\}/g, prefix) : '';
  }

  let activeFilter = 'all';
  let query = '';
  const openAuthors = new Set();
  const openDrawers = new Map();
  const openTracks = new Set();

  const feedEl = document.getElementById('publications-feed');
  const searchEl = document.getElementById('pub-search-input');
  const filterBtns = document.querySelectorAll('.seg-btn');

  function renderTrackDrawer(key) {
    const track = RESEARCH_TRACKS[key];
    const drawer = document.getElementById(`track-drawer-${key}`);
    if (!track || !drawer) return;

    const pubs = track.ids
      .map((id) => PUBLICATIONS.find((p) => p.id === id))
      .filter(Boolean);

    const papersHtml = pubs.map((p) => {
      const primaryUrl = p.doi || p.pubmed || p.code;
      const titleHtml = primaryUrl
        ? `<a href="${primaryUrl}" target="_blank" rel="noopener noreferrer" data-paper-preview="${p.id}" data-preview-compact="1">${p.title}</a>`
        : `<span data-paper-preview="${p.id}" data-preview-compact="1" tabindex="0">${p.title}</span>`;
      const badgeHtml = p.badge ? `<span class="pub-badge">${p.badge}</span>` : '';
      const links = [];
      if (p.doi) links.push(`<a href="${p.doi}" target="_blank" rel="noopener noreferrer">DOI ↗</a>`);
      if (p.pubmed) links.push(`<a href="${p.pubmed}" target="_blank" rel="noopener noreferrer">PubMed ↗</a>`);
      if (p.code) links.push(`<a href="${p.code}" target="_blank" rel="noopener noreferrer">Code ↗</a>`);

      return `
        <li class="track-paper-row">
          <span class="track-paper-yr">${p.year}</span>
          <div class="track-paper-main">
            <p class="track-paper-title">${titleHtml}</p>
            <div class="track-paper-meta">
              <em>${p.venue}</em>
              ${badgeHtml}
            </div>
          </div>
          ${links.length ? `<div class="track-paper-links">${links.join('')}</div>` : ''}
        </li>
      `;
    }).join('');

    drawer.innerHTML = `
      <figure class="ga-figure">
        <div class="ga-head">
          <span class="ga-label">${track.figLabel}</span>
          <div class="ga-head-right">
            <span class="ga-kicker">${track.figKicker}</span>
            <button type="button" class="ga-expand-btn" data-ga-expand="${key}" aria-label="Expand ${track.figLabel}">Expand ⤢</button>
          </div>
        </div>
        <div class="ga-svg-wrap" data-ga-expand="${key}" role="button" tabindex="0" aria-label="Open full-screen plate for ${track.figLabel}" title="Click to expand archival plate">${getTrackSvg(key, 'inline-')}</div>
        <figcaption class="ga-caption">${track.caption}</figcaption>
      </figure>
      <div class="track-papers">
        <div class="track-papers-head">
          <span class="track-papers-label">Related Papers &amp; Talks</span>
          <span class="track-papers-label">${pubs.length} entries</span>
        </div>
        <ul class="track-papers-list">${papersHtml}</ul>
      </div>
    `;
  }

  document.querySelectorAll('[data-track-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.trackToggle;
      const card = btn.closest('.track-item');
      const drawer = document.getElementById(`track-drawer-${key}`);
      if (!drawer) return;

      const isOpen = openTracks.has(key);
      if (isOpen) {
        openTracks.delete(key);
        drawer.hidden = true;
        card?.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
        const lbl = btn.querySelector('.track-toggle-label');
        const glyph = btn.querySelector('.track-toggle-glyph');
        if (lbl) lbl.textContent = 'Graphical abstract & papers';
        if (glyph) glyph.textContent = '+';
      } else {
        openTracks.add(key);
        if (!drawer.innerHTML) renderTrackDrawer(key);
        drawer.hidden = false;
        card?.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
        const lbl = btn.querySelector('.track-toggle-label');
        const glyph = btn.querySelector('.track-toggle-glyph');
        if (lbl) lbl.textContent = 'Hide details';
        if (glyph) glyph.textContent = '−';
      }
    });
  });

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
        renderPublications();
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

  /* Scroll-Spy for Sticky Left Rail & Mobile Strip */
  const sections = document.querySelectorAll('main section[id]');
  const spyLinks = document.querySelectorAll('.rail-nav a[href^="#"], .mobile-nav-strip a[href^="#"]');

  if ('IntersectionObserver' in window && sections.length) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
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

  function renderChessPieceSvg(code) {
    const isWhite = code.startsWith('w');
    const type = code[1];
    const fill = isWhite ? 'var(--piece-w-fill)' : 'var(--piece-b-fill)';
    const stroke = isWhite ? 'var(--piece-w-stroke)' : 'var(--piece-b-stroke)';
    const detail = isWhite ? 'var(--piece-w-stroke)' : 'var(--piece-b-detail)';

    const shapes = {
      k: `<g fill="${fill}" stroke="${stroke}" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">
            <path d="M22.5 11.63V6M20 8h5" fill="none"/>
            <path d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5"/>
            <path d="M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10V37z"/>
            <path d="M11.5 30c5.5-3 15.5-3 21 0M11.5 33.5c5.5-3 15.5-3 21 0M11.5 37c5.5-3 15.5-3 21 0" fill="none" stroke="${detail}" stroke-width="1.35"/>
          </g>`,
      q: `<g fill="${fill}" stroke="${stroke}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="6" cy="12" r="2.1"/>
            <circle cx="14" cy="9" r="2.1"/>
            <circle cx="22.5" cy="8" r="2.1"/>
            <circle cx="31" cy="9" r="2.1"/>
            <circle cx="39" cy="12" r="2.1"/>
            <path d="M9 26c8.5-1.5 21-1.5 27 0l2.5-12.5L31 25l-.3-14.1-5.2 13.6-3-14.5-3 14.5-5.2-13.6L14 25 6.5 13.5 9 26z"/>
            <path d="M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z"/>
            <path d="M11.5 30c3.5-1 18.5-1 22 0M12 33.5c6-1 15-1 21 0" fill="none" stroke="${detail}" stroke-width="1.3"/>
          </g>`,
      r: `<g fill="${fill}" stroke="${stroke}" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">
            <path d="M9 39h27v-3H9v3zM12 36v-4h21v4H12zM11 14V9h4v2h5V9h5v2h5V9h4v5"/>
            <path d="M34 14l-3 3H14l-3-3"/>
            <path d="M31 17v12.5H14V17"/>
            <path d="M31 29.5l1.5 2.5h-20l1.5-2.5"/>
            <path d="M12 35.5h21M13 31.5h19M14 29.5h17M14 16.5h17M11 14h23" fill="none" stroke="${detail}" stroke-width="1.2"/>
          </g>`,
      b: `<g fill="${fill}" stroke="${stroke}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
            <path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.35.49-2.32.47-3-.5 1.35-1.46 3-2 3-2z"/>
            <path d="M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z"/>
            <circle cx="22.5" cy="8" r="2.4"/>
            <path d="M17.5 26h10M15 30h15M22.5 15.5v5M20 18h5" fill="none" stroke="${detail}" stroke-width="1.4"/>
          </g>`,
      n: `<g fill="${fill}" stroke="${stroke}" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">
            <path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21"/>
            <path d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3"/>
            <circle cx="9.5" cy="25.5" r="0.7" fill="${detail}" stroke="${detail}"/>
            <circle cx="15" cy="15.5" r="1" fill="${detail}" stroke="${detail}"/>
            ${isWhite ? '' : '<path d="M24.55 10.4l-.45 1.45.5.15c3.15 1 5.65 2.49 7.9 6.75S35.75 29.06 35.25 39l-.05.5h2.25l.05-.5c.5-10.06-.88-16.85-3.25-21.34-2.37-4.49-5.79-6.64-9.19-7.16l-.51-.1z" fill="#ffffff" stroke="none" opacity="0.25"/>'}
          </g>`,
      p: `<path d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z" fill="${fill}" stroke="${stroke}" stroke-width="1.65" stroke-linecap="round"/>`
    };
    return `<svg class="chess-piece" viewBox="0 0 45 45" aria-hidden="true">${shapes[type] || ''}</svg>`;
  }

  const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];

  const FAVORITE_NOVELS = [
    {
      roman: 'I',
      title: 'Gilead',
      author: 'Marilynne Robinson',
      year: '2004',
      quote: 'There are a thousand thousand reasons to live this life, every one of them sufficient.'
    },
    {
      roman: 'II',
      title: 'The Brothers Karamazov',
      author: 'Fyodor Dostoevsky',
      year: '1880',
      quote: 'Though I may not believe in the order of the universe, yet I love the sticky little leaves as they open in spring.'
    },
    {
      roman: 'III',
      title: 'Beloved',
      author: 'Toni Morrison',
      year: '1987',
      quote: 'You your best thing, Sethe. You are.'
    }
  ];

  let activeEgg = null;
  let novelIdx = 0;
  let classicIdx = 0;
  let chessBoard = { ...CHESS_CLASSICS[0].pieces };
  let chessStep = 0;
  let chessSelected = null;
  let chessSolved = false;
  let chessWaiting = false;
  let chessTimer = null;
  let chessLastMove = [];
  let chessMovesPlayed = [];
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
    chessMovesPlayed = [];
    wrongSq = null;
    chessMessage = classic.prompt;
    renderEgg();
  }

  function renderEgg() {
    if (!eggDrawerEl || !activeEgg) return;

    if (activeEgg === 'novels') {
      const book = FAVORITE_NOVELS[novelIdx];
      const tabsHtml = FAVORITE_NOVELS.map((n, idx) => `
        <button type="button" class="chess-tab ${idx === novelIdx ? 'active' : ''}" data-novel-jump="${idx}" aria-label="Select ${n.title}" aria-pressed="${idx === novelIdx}">${n.roman}</button>
      `).join('');

      const spinesHtml = FAVORITE_NOVELS.map((n, idx) => `
        <button type="button" class="book-spine vol-${idx} ${idx === novelIdx ? 'active' : ''}" data-novel-jump="${idx}" aria-label="Open ${n.title} by ${n.author}" aria-pressed="${idx === novelIdx}">
          <span class="book-spine-roman">${n.roman}</span>
          <span class="book-spine-title">${n.title}</span>
          <span class="book-spine-year">${n.year}</span>
        </button>
      `).join('');

      eggDrawerEl.innerHTML = `
        <div class="egg-header">
          <div class="egg-header-left">
            <span class="egg-title">Bookshelf</span>
            <span class="egg-subtitle">· Three Favorites</span>
          </div>
          <div class="egg-header-right">
            <span class="egg-kbd-hint" aria-hidden="true">← →</span>
            <div class="chess-tabs" role="group" aria-label="Select novel">${tabsHtml}</div>
            <button type="button" class="egg-close" data-egg-close aria-label="Close">×</button>
          </div>
        </div>
        <div class="bookshelf-wrap">
          <div class="bookshelf-stage">
            <div class="bookshelf-spines" role="group" aria-label="Books on shelf">${spinesHtml}</div>
            <div class="bookshelf-ledge" aria-hidden="true"></div>
          </div>
          <div class="novel-folio">
            <div class="novel-folio-top">
              <span class="novel-badge">${book.roman} · ${book.year}</span>
              <div>
                <h3 class="novel-folio-title">${book.title}</h3>
                <p class="novel-folio-author">${book.author}</p>
              </div>
              <blockquote class="novel-epigraph">
                <span class="novel-epigraph-mark" aria-hidden="true">“</span>
                <p class="novel-epigraph-text">${book.quote}</p>
              </blockquote>
            </div>
            <div class="novel-footer">
              <p class="egg-note">Always happy to get a good book recommendation.</p>
              <button type="button" class="rail-btn" data-novel-next>Next book →</button>
            </div>
          </div>
        </div>
      `;
      return;
    }

    if (activeEgg === 'chess') {
      const classic = CHESS_CLASSICS[classicIdx];
      const ranks = classic.side === 'w' ? [8, 7, 6, 5, 4, 3, 2, 1] : [1, 2, 3, 4, 5, 6, 7, 8];
      const fileIdxs = classic.side === 'w' ? [0, 1, 2, 3, 4, 5, 6, 7] : [7, 6, 5, 4, 3, 2, 1, 0];

      let squaresHtml = '';
      ranks.forEach((rank, rIdx) => {
        fileIdxs.forEach((f, cIdx) => {
          const sq = `${FILES[f]}${rank}`;
          const isLight = (rank + f) % 2 === 0;
          const piece = chessBoard[sq] || '';
          const classes = ['chess-sq', isLight ? 'light' : 'dark'];
          if (chessLastMove.includes(sq) && !chessSolved) classes.push('last-move');
          if (chessSelected === sq) classes.push('selected');
          if (chessSolved && chessLastMove.includes(sq)) classes.push('solved');
          if (wrongSq === sq) classes.push('wrong');
          const rankLabel = cIdx === 0 ? `<span class="chess-coord chess-coord-rank">${rank}</span>` : '';
          const fileLabel = rIdx === 7 ? `<span class="chess-coord chess-coord-file">${FILES[f]}</span>` : '';
          squaresHtml += `<button type="button" class="${classes.join(' ')}" data-sq="${sq}" aria-label="${sq}${piece ? ' ' + piece : ''}">${rankLabel}${fileLabel}${piece ? renderChessPieceSvg(piece) : ''}</button>`;
        });
      });

      const tabsHtml = CHESS_CLASSICS.map((c, idx) => `
        <button type="button" class="chess-tab ${idx === classicIdx ? 'active' : ''}" data-chess-jump="${idx}" aria-label="Load ${c.name}" aria-pressed="${idx === classicIdx}">0${idx + 1}</button>
      `).join('');

      const turnBadge = chessSolved
        ? `<span class="chess-turn-pill solved">Completed</span>`
        : `<span class="chess-turn-pill"><span class="chess-turn-swatch ${classic.side === 'b' ? 'black' : ''}"></span>${classic.side === 'w' ? 'White to move' : 'Black to move'}</span>`;

      const movesLogHtml = chessMovesPlayed.length
        ? `<p class="chess-moves-log">${chessMovesPlayed.join('  ')}</p>`
        : '';

      eggDrawerEl.innerHTML = `
        <div class="egg-header">
          <div class="egg-header-left">
            <span class="egg-title">Chess History</span>
          </div>
          <div class="egg-header-right">
            <span class="egg-kbd-hint" aria-hidden="true">← →</span>
            <div class="chess-tabs" role="group" aria-label="Select classic game">${tabsHtml}</div>
            <button type="button" class="egg-close" data-egg-close aria-label="Close">×</button>
          </div>
        </div>
        <div class="chess-wrap">
          <div class="chess-board-frame">
            <div class="chess-board" role="grid" aria-label="Classic chess position board">${squaresHtml}</div>
          </div>
          <div class="chess-side">
            <div class="chess-side-top">
              ${turnBadge}
              <div>
                <h3 class="chess-puzzle-name">${classic.name}</h3>
                <p class="chess-meta">${classic.meta}</p>
              </div>
              ${movesLogHtml}
              <p class="chess-status ${chessSolved ? 'solved' : ''}">${chessMessage}</p>
            </div>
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
    const novelJump = e.target.closest('[data-novel-jump]');
    if (novelJump) {
      novelIdx = Number(novelJump.dataset.novelJump);
      renderEgg();
      return;
    }
    if (e.target.closest('[data-novel-next]')) {
      novelIdx = (novelIdx + 1) % FAVORITE_NOVELS.length;
      renderEgg();
      return;
    }
    const jumpBtn = e.target.closest('[data-chess-jump]');
    if (jumpBtn) {
      resetChess(Number(jumpBtn.dataset.chessJump));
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
        chessMovesPlayed.push(step.san);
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
              chessMovesPlayed.push(step.reply.san);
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

  /* Quiet click-to-copy email controls */
  const COPY_ICON_SVG = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="1.2"/><path d="M10.5 5.5V3.7a1.2 1.2 0 0 0-1.2-1.2H3.7a1.2 1.2 0 0 0-1.2 1.2v5.6a1.2 1.2 0 0 0 1.2 1.2h1.8"/></svg>';
  const CHECK_ICON_SVG = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 8.5 6.5 11.5 12.5 4.5"/></svg>';

  document.querySelectorAll('[data-copy-email]').forEach((btn) => {
    let resetTimer = null;
    btn.addEventListener('click', () => {
      const email = btn.dataset.copyEmail;
      if (!email) return;
      const done = () => {
        if (resetTimer) clearTimeout(resetTimer);
        btn.classList.add('copied');
        if (btn.classList.contains('copy-email-icon')) {
          btn.innerHTML = CHECK_ICON_SVG;
          btn.title = 'Copied!';
        } else {
          btn.textContent = 'Copied ✓';
        }
        resetTimer = setTimeout(() => {
          btn.classList.remove('copied');
          if (btn.classList.contains('copy-email-icon')) {
            btn.innerHTML = COPY_ICON_SVG;
            btn.title = `Copy ${email}`;
          } else {
            btn.textContent = 'Copy';
          }
        }, 1600);
      };

      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(email).then(done).catch(() => {
          fallbackCopy(email);
          done();
        });
      } else {
        fallbackCopy(email);
        done();
      }
    });
  });

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (_) {}
    document.body.removeChild(ta);
  }

  /* Paper / Ink theme toggle */
  const themeBtns = document.querySelectorAll('[data-theme-toggle]');
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme, persist = false) {
    const isDark = theme === 'dark';
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    if (themeMeta) themeMeta.setAttribute('content', isDark ? '#111111' : '#ffffff');
    const label = isDark ? 'Switch to Paper theme' : 'Switch to Ink theme';
    themeBtns.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(isDark));
      btn.setAttribute('aria-label', label);
      btn.title = label;
    });
    if (persist) {
      try { localStorage.setItem('dc-theme', isDark ? 'dark' : 'light'); } catch (_) {}
    }
  }

  applyTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');
  themeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next, true);
    });
  });

  /* Archival Plate Lightbox for Graphical Abstracts (Expand + Download SVG) */
  let lbEl = null;
  let lbActiveKey = null;
  let lbReturnFocus = null;

  function ensureLightboxEl() {
    if (lbEl) return lbEl;
    lbEl = document.createElement('div');
    lbEl.id = 'ga-lightbox';
    lbEl.className = 'ga-lightbox';
    lbEl.setAttribute('role', 'dialog');
    lbEl.setAttribute('aria-modal', 'true');
    lbEl.setAttribute('aria-hidden', 'true');
    lbEl.addEventListener('click', (e) => {
      if (e.target === lbEl || e.target.closest('[data-lb-close]')) {
        closeGaLightbox();
        return;
      }
      const jump = e.target.closest('[data-lb-jump]');
      if (jump) {
        renderGaLightbox(jump.dataset.lbJump);
        return;
      }
      const dl = e.target.closest('[data-lb-download]');
      if (dl) {
        downloadTrackSvg(dl.dataset.lbDownload, dl);
      }
    });
    document.body.appendChild(lbEl);
    return lbEl;
  }

  function renderGaLightbox(key) {
    const track = RESEARCH_TRACKS[key];
    if (!track) return;
    lbActiveKey = key;
    const el = ensureLightboxEl();
    const tabsHtml = TRACK_ORDER.map((k) => {
      const t = RESEARCH_TRACKS[k];
      return `<button type="button" class="chess-tab ${k === key ? 'active' : ''}" data-lb-jump="${k}" aria-label="View ${t.figLabel}" aria-pressed="${k === key}">${t.roman}</button>`;
    }).join('');

    el.setAttribute('aria-label', `${track.figLabel} — ${track.title}`);
    el.innerHTML = `
      <div class="ga-lb-dialog">
        <div class="ga-lb-header">
          <div class="ga-lb-title-group">
            <span class="ga-lb-fig">${track.figLabel}</span>
            <h3 class="ga-lb-title">${track.title}</h3>
          </div>
          <div class="ga-lb-actions">
            <span class="egg-kbd-hint" aria-hidden="true">← →</span>
            <div class="chess-tabs" role="group" aria-label="Switch graphical abstract plate">${tabsHtml}</div>
            <button type="button" class="ga-lb-btn" data-lb-download="${key}">Download SVG ↓</button>
            <button type="button" class="egg-close" data-lb-close aria-label="Close archival plate">×</button>
          </div>
        </div>
        <div class="ga-lb-stage">${getTrackSvg(key, 'lb-')}</div>
        <div class="ga-lb-footer">
          <p class="ga-lb-caption">${track.caption}</p>
          <span class="ga-lb-kicker">${track.figKicker}</span>
        </div>
      </div>
    `;
  }

  function openGaLightbox(key, triggerEl) {
    if (!RESEARCH_TRACKS[key]) return;
    hidePaperPreview(true);
    lbReturnFocus = triggerEl || document.activeElement;
    renderGaLightbox(key);
    const el = ensureLightboxEl();
    el.setAttribute('aria-hidden', 'false');
    el.classList.add('open');
    document.body.style.overflow = 'hidden';
    el.querySelector('[data-lb-close]')?.focus();
  }

  function closeGaLightbox() {
    if (!lbEl || !lbActiveKey) return;
    lbActiveKey = null;
    lbEl.classList.remove('open');
    lbEl.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lbReturnFocus && typeof lbReturnFocus.focus === 'function') {
      lbReturnFocus.focus();
    }
    lbReturnFocus = null;
  }

  function downloadTrackSvg(key, btnEl) {
    const track = RESEARCH_TRACKS[key];
    if (!track) return;
    const cs = getComputedStyle(document.documentElement);
    const getVar = (name, fallback) => cs.getPropertyValue(name).trim() || fallback;
    const bgSurface = getVar('--bg-surface', '#ffffff');

    let markup = getTrackSvg(key, 'exp-').trim();
    markup = markup.replace(/var\((--[a-zA-Z0-9-]+)\)/g, (_, v) => getVar(v, '#111111'));
    markup = markup.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="1520" height="640" ');
    markup = markup.replace('</defs>', `</defs><rect width="760" height="320" fill="${bgSurface}"/>`);

    const blob = new Blob([`<?xml version="1.0" encoding="UTF-8"?>\n${markup}`], {
      type: 'image/svg+xml;charset=utf-8'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = track.filename || `chafamo-${key}.svg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);

    if (btnEl) {
      const prev = btnEl.textContent;
      btnEl.textContent = 'Downloaded ✓';
      setTimeout(() => { btnEl.textContent = prev; }, 1600);
    }
  }

  document.addEventListener('click', (e) => {
    const exp = e.target.closest('[data-ga-expand]');
    if (exp) {
      openGaLightbox(exp.dataset.gaExpand, exp);
    }
  });

  document.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target?.matches?.('.ga-svg-wrap[data-ga-expand]')) {
      e.preventDefault();
      openGaLightbox(e.target.dataset.gaExpand, e.target);
      return;
    }

    if (e.key === 'Escape') {
      hidePaperPreview(true);
      if (lbActiveKey) {
        closeGaLightbox();
        return;
      }
      if (activeEgg) {
        setEgg(null);
      }
      return;
    }

    if (lbActiveKey && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const idx = TRACK_ORDER.indexOf(lbActiveKey);
      const delta = e.key === 'ArrowRight' ? 1 : -1;
      e.preventDefault();
      renderGaLightbox(TRACK_ORDER[(idx + delta + TRACK_ORDER.length) % TRACK_ORDER.length]);
      return;
    }

    if (!activeEgg) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || document.activeElement?.isContentEditable) return;

    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      const delta = e.key === 'ArrowRight' ? 1 : -1;
      e.preventDefault();
      if (activeEgg === 'novels') {
        novelIdx = (novelIdx + delta + FAVORITE_NOVELS.length) % FAVORITE_NOVELS.length;
        renderEgg();
      } else if (activeEgg === 'chess') {
        resetChess(classicIdx + delta);
      }
    }
  });

  /* Interactive Paper Preview on Hover / Keyboard Focus */
  const pubById = new Map(PUBLICATIONS.map((p) => [p.id, p]));
  const canHoverFine = window.matchMedia('(hover: hover) and (pointer: fine)');
  let previewEl = null;
  let previewAnchor = null;
  let previewShowTimer = null;
  let previewHideTimer = null;

  function ensurePreviewEl() {
    if (previewEl) return previewEl;
    previewEl = document.createElement('div');
    previewEl.id = 'paper-preview-card';
    previewEl.className = 'paper-preview';
    previewEl.setAttribute('role', 'tooltip');
    previewEl.setAttribute('aria-hidden', 'true');
    document.body.appendChild(previewEl);
    return previewEl;
  }

  function resolvePreviewTarget(el) {
    if (!el || el.nodeType !== 1) return null;
    const direct = el.closest('[data-paper-preview]');
    if (direct) {
      const id = direct.dataset.paperPreview;
      return pubById.has(id)
        ? { anchor: direct, pub: pubById.get(id), isRow: false, compact: direct.dataset.previewCompact === '1' }
        : null;
    }
    const rowTrigger = el.closest('.pub-trigger[data-toggle-row]');
    if (rowTrigger && rowTrigger.getAttribute('aria-expanded') !== 'true') {
      const id = rowTrigger.dataset.toggleRow;
      return pubById.has(id)
        ? { anchor: rowTrigger, pub: pubById.get(id), isRow: true, compact: true }
        : null;
    }
    return null;
  }

  function renderPreviewContent(target) {
    const { pub, isRow, compact } = target;
    const authorsLine = pub.authorsExtra
      ? `${pub.authorsShort} et al., ${pub.authorsTail}`
      : pub.authorsShort;
    const metaParts = [String(pub.year)];
    if (pub.badge) metaParts.push(pub.badge);
    if (pub.citations) metaParts.push(`Cited by ${pub.citations}`);
    const footLeft = isRow
      ? 'Click row to expand citation & BibTeX'
      : (target.anchor.tagName === 'A' ? 'Opens external paper ↗' : 'Listed in Scholarship below');

    return `
      <div class="paper-preview-head">
        <span class="paper-preview-venue">${escapeHtml(pub.venue)}</span>
        <span class="paper-preview-meta">${escapeHtml(metaParts.join(' · '))}</span>
      </div>
      ${compact ? '' : `<p class="paper-preview-title">${escapeHtml(pub.title)}</p>`}
      <p class="paper-preview-authors">${authorsLine}</p>
      <p class="paper-preview-summary">${escapeHtml(pub.summary)}</p>
      <div class="paper-preview-foot">
        <span>${footLeft}</span>
        <span>${pub.details}</span>
      </div>
    `;
  }

  function positionPreview(anchor) {
    if (!previewEl || !anchor) return;
    const rect = anchor.getBoundingClientRect();
    const cardW = previewEl.offsetWidth || 392;
    const cardH = previewEl.offsetHeight || 180;
    const gap = 10;
    const pad = 12;

    let left = rect.left;
    if (left + cardW > window.innerWidth - pad) {
      left = window.innerWidth - cardW - pad;
    }
    if (left < pad) left = pad;

    const spaceAbove = rect.top - pad;
    const spaceBelow = window.innerHeight - rect.bottom - pad;
    let top;
    if (spaceAbove >= cardH + gap || spaceAbove >= spaceBelow) {
      top = Math.max(pad, rect.top - cardH - gap);
    } else {
      top = Math.min(window.innerHeight - cardH - pad, rect.bottom + gap);
    }

    previewEl.style.left = `${Math.round(left)}px`;
    previewEl.style.top = `${Math.round(top)}px`;
  }

  function showPaperPreview(target) {
    if (!target) return;
    clearTimeout(previewHideTimer);
    const el = ensurePreviewEl();
    previewAnchor = target.anchor;
    el.innerHTML = renderPreviewContent(target);
    el.setAttribute('aria-hidden', 'false');
    el.classList.add('visible');
    positionPreview(target.anchor);
  }

  function hidePaperPreview(immediate = false) {
    clearTimeout(previewShowTimer);
    clearTimeout(previewHideTimer);
    const doHide = () => {
      previewAnchor = null;
      if (!previewEl) return;
      previewEl.classList.remove('visible');
      previewEl.setAttribute('aria-hidden', 'true');
    };
    if (immediate) doHide();
    else previewHideTimer = setTimeout(doHide, 85);
  }

  document.addEventListener('mouseover', (e) => {
    if (!canHoverFine.matches) return;
    const target = resolvePreviewTarget(e.target);
    if (!target) return;
    if (previewAnchor === target.anchor && previewEl?.classList.contains('visible')) {
      clearTimeout(previewHideTimer);
      return;
    }
    clearTimeout(previewShowTimer);
    clearTimeout(previewHideTimer);
    previewShowTimer = setTimeout(() => showPaperPreview(target), 210);
  });

  document.addEventListener('mouseout', (e) => {
    if (!canHoverFine.matches) return;
    const target = resolvePreviewTarget(e.target);
    if (!target) return;
    if (e.relatedTarget && target.anchor.contains(e.relatedTarget)) return;
    hidePaperPreview(false);
  });

  document.addEventListener('focusin', (e) => {
    const target = resolvePreviewTarget(e.target);
    if (!target) return;
    try {
      if (!target.anchor.matches(':focus-visible')) return;
    } catch (_) {
      return;
    }
    clearTimeout(previewShowTimer);
    showPaperPreview(target);
  });

  document.addEventListener('focusout', (e) => {
    if (!previewAnchor) return;
    if (e.relatedTarget && previewAnchor.contains(e.relatedTarget)) return;
    hidePaperPreview(true);
  });

  document.addEventListener('click', () => hidePaperPreview(true), true);
  window.addEventListener('scroll', () => hidePaperPreview(true), { passive: true });
  window.addEventListener('resize', () => hidePaperPreview(true), { passive: true });

  updateCounts();
  renderPublications();
})();
