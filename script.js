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
      doi: 'https://doi.org/10.1007/s44007-025-00149-x',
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
  year    = {2025},
  doi     = {10.1007/s44007-025-00149-x}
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
      doi: 'https://doi.org/10.1093/neuonc/noaf201.0700', pubmed: null, code: null,
      keywords: 'oral presentation sno neuro-oncology glioblastoma car t csf',
      summary: 'Oral talk covering serial CSF and tumor single-cell immune patterns that separate responders from non-responders after bivalent CAR T therapy in recurrent glioblastoma.',
      bibtex: `@inproceedings{chafamo2025sno,
  title     = {Immune remodeling in CSF and tumor predicts response to CAR T therapy in glioblastoma},
  author    = {Chafamo, Daniel and Freeburg, Nelson F and Konanur Gopikrishna, Gayathri and others},
  booktitle = {Society for Neuro-Oncology Annual Meeting (Neuro-Oncology)},
  volume    = {27},
  pages     = {v177},
  year      = {2025},
  doi       = {10.1093/neuonc/noaf201.0700}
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
      doi: 'https://doi.org/10.1093/neuonc/noag189.028', pubmed: null, code: null,
      keywords: 'postmortem glioblastoma oligodendrocytes spatial single-nucleus',
      summary: 'Single-nucleus RNA-seq and Visium HD spatial data from postmortem glioblastoma brains identifying CD44+/MHC-I+ reactive oligodendrocytes near tumors and candidate FGF-FGFR signaling.',
      bibtex: `@article{peng2026oligodendrocytes,
  title   = {Comprehensive whole-brain histopathological and single-cell analysis on postmortem glioblastoma cases reveals spatially dependent reactive oligodendrocytes},
  author  = {Peng, Jacqueline J and others and Chafamo, Daniel and others},
  journal = {Neuro-Oncology},
  volume  = {28},
  year    = {2026},
  doi     = {10.1093/neuonc/noag189.028}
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
      doi: 'https://doi.org/10.1200/JCO.2025.43.16_suppl.102', pubmed: null, code: null,
      keywords: 'asco jco phase 1 clinical trial car t glioblastoma',
      summary: 'ASCO 2025 abstract reporting phase 1 safety, dosing, and early radiographic responses for intracerebroventricular bivalent CAR T cells in recurrent glioblastoma.',
      bibtex: `@article{bagley2025jco,
  title   = {A phase 1 study of intracerebroventricular delivery of bivalent CAR T-cells targeting EGFR and IL-13R$\\alpha$2 in patients with recurrent glioblastoma},
  author  = {Bagley, Stephen J and others and Chafamo, Daniel and others},
  journal = {Journal of Clinical Oncology},
  volume  = {43},
  number  = {16\\_suppl},
  pages   = {102},
  year    = {2025},
  doi     = {10.1200/JCO.2025.43.16_suppl.102}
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
      doi: 'https://doi.org/10.1016/j.jcyt.2025.04.036', pubmed: null, code: null,
      keywords: 'cytotherapy longitudinal car t glioblastoma immune',
      summary: 'Serial single-cell analysis of tumor and immune shifts after intracranial CAR T infusion in recurrent glioblastoma.',
      bibtex: `@article{freeburg2025cytotherapy,
  title   = {Longitudinal evolution of the tumor and immune system after intracranial CAR T-cell therapy in recurrent glioblastoma},
  author  = {Freeburg, Nelson F and Chafamo, Daniel and others},
  journal = {Cytotherapy},
  volume  = {27},
  number  = {5},
  pages   = {e21--e22},
  year    = {2025},
  doi     = {10.1016/j.jcyt.2025.04.036}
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
      doi: 'https://doi.org/10.1016/S0016-5085(25)03513-9', pubmed: null, code: null,
      keywords: 'gastroenterology pancreatic cystic neoplasms hereditary',
      summary: 'Clinical cohort study following pancreatic cystic neoplasm progression in patients with hereditary high-risk pancreatic cancer mutations.',
      bibtex: `@article{goebel2025gastro,
  title   = {Progression of pancreatic cystic neoplasms in patients with a hereditary high-risk mutation associated with pancreatic adenocarcinoma},
  author  = {Goebel, A M and Panchal, S and Chafamo, Daniel and others},
  journal = {Gastroenterology},
  volume  = {169},
  number  = {1},
  pages   = {S--1135},
  year    = {2025},
  doi     = {10.1016/S0016-5085(25)03513-9}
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
      doi: 'https://doi.org/10.1182/blood-2023-185522', pubmed: null, code: null,
      keywords: 'blood ash hodgkin lymphoma spatial niche',
      summary: 'ASH abstract presenting early spatial transcriptomic mapping of the tumor neighborhood in classic Hodgkin lymphoma.',
      bibtex: `@article{shanmugam2023blood,
  title   = {Genome-scale high-resolution spatial mapping of the protumorigenic cellular niche in classic Hodgkin lymphoma},
  author  = {Shanmugam, Vignesh and Tokcan, Neriman and Chafamo, Daniel and others},
  journal = {Blood},
  volume  = {142},
  number  = {Suppl 1},
  pages   = {175},
  year    = {2023},
  doi     = {10.1182/blood-2023-185522}
}`
    }
  ];

  const BIO_SYMBOLS = {"brain":{"vb":"0 0 346.696 244.951","body":"<path fill=\"var(--bg-subtle)\" fill-rule=\"evenodd\" d=\"M250.128 194.442c10.394 9.354 30.382 17.79 41.615 16.91 12.073-.44 27.903-3.118 37.058-12.433 5.436-5.356 8.754-15.11 12.512-21.786 3.318-6.237 4.997-12.433 5.797-19.549.84-5.756 1.679-11.553 1.279-17.749-.44-3.997.8-8.475.4-12.912-.84-8.875-2.919-19.988-6.676-28.423-2.879-6.196-5.797-10.194-7.476-17.31-2.079-8.874-6.236-15.55-12.072-22.665-2.919-3.998-11.673-12.873-14.991-14.232-7.476-9.314-35.779-29.742-48.69-24.425-3.359-10.194-31.222-15.55-39.137-10.194-.84-2.678-6.236-4.917-15.83-6.236-6.237-.44-13.712-.44-17.07 2.239-4.557-1.36-19.548-4.917-25.785 0-6.276-4.917-20.827.879-24.145 6.196-5.437-6.636-22.506-3.118-37.058 5.357-11.672 6.636-24.145 11.992-36.218 21.746-12.072 9.315-23.745 22.667-17.07 27.544-9.593 3.118-9.993 7.115-15.83 17.31-5.396 10.233-7.475 12.472-7.475 12.472-6.676 6.196-15.83 36.857-13.312 44.852-3.758 5.317-9.194 33.3.4 37.778-.4 11.073 12.072 37.297 32.9 41.295 23.306 3.997 37.457 2.238 51.609 4.877 14.15 2.678 37.897 11.553 41.215 7.555 6.236 6.236 42.054 15.11 47.85 10.674 12.513 3.557 47.892 6.636 60.364-10.674 7.915-10.194 14.151-28.423 5.836-38.217z\"/><path fill=\"var(--bg-surface)\" fill-rule=\"evenodd\" d=\"M172.256 5.237c-2.479 0-7.076 0-7.476 3.558-.44 2.678 2.918 7.995 3.718 10.673 2.079 7.556 2.918 15.55 2.918 23.986 0 8.874.84 18.189 1.68 27.103.839 4.438 2.078 9.315 1.638 13.752-.8 7.116-1.639 14.671 0 21.747 0-5.757.84-11.993 1.28-17.75.799-6.196.4-11.113-.44-17.309-.84-9.354-1.64-19.108-2.08-28.423 0-3.118 1.24-6.236.84-9.354-.4-3.518-1.679-7.076-2.478-10.194-.84-4.437-4.597-14.671 0-17.79zm17.589 4.837c5.357 8.875-4.158 18.669-2.479 27.543 1.24 4.877 4.118 9.315 5.357 14.232.44 2.198 0 4.877.44 7.515 0 3.998 1.639 7.995 1.639 11.993 0-8.435.4-16.87-1.24-24.865-.839-3.558-1.638-6.636-2.078-10.194 0-3.558.84-7.116 1.24-11.113.439-3.998 1.678-6.676.439-10.234-.84-1.759-1.24-3.998 0-5.757 1.639-3.997 8.235-2.678 11.953-2.678-2.879-2.199-18.59-3.118-15.271 4.437zm34.939 19.068V18.51c0-1.8 0-5.317 1.279-6.676 3.718-4.437 15.75.92 19.028 3.118-4.557-1.32-13.232-3.998-15.71 2.239-1.28 3.078-.84 6.196-2.079 8.834-1.239 2.239-2.078 2.239-1.679 4.877zm35.019 4.038c.839-3.118 1.279-8.835 4.157-10.154 3.318-1.799 9.154 1.32 12.033 2.638 8.714 3.958 18.269 8.395 24.905 15.87-7.876-5.716-17.43-10.593-26.544-13.67-3.318-1.32-7.875-2.2-10.794.439-.4.44-1.239 1.759-1.679 2.638-.8.92-2.078.44-2.078 2.239zm-22.547 76.314c1.24 2.238 1.24 5.796 1.64 8.475.439 3.118.839 6.675.839 9.794 0 5.316-1.24 11.113-2.479 15.99-1.279 4.477-2.518 8.475-4.597 12.472-2.079 3.998-2.918 8.435-4.997 12.433 1.28-4.438 3.758-6.636 6.676-9.754 4.157-4.917 4.997-12.033 7.076-17.79 2.478-6.236 2.878-13.791 1.239-20.027-.84-4.438-3.758-7.116-4.997-10.674zm24.186-22.147c2.078 7.995 7.075 14.231 10.433 22.227 2.479 6.196 2.479 11.992 1.24 18.628 1.239-3.518 3.717-6.636 4.557-10.194 1.239-5.796-1.24-9.794-3.718-14.23-2.519-3.998-5.437-7.556-8.355-11.074-1.24-2.239-4.997-5.797-4.997-8.475zm5.316 64.841c4.198-7.516 4.598-15.51 12.992-20.388 2.919-1.759 7.076-1.759 10.434-3.518 3.358-1.799 6.276-4.437 9.594-6.236-2.478 2.239-4.157 5.797-7.515 7.995-3.758 3.118-7.915 4.438-12.113 6.636-2.918 1.8-6.676 4.437-9.194 7.556-1.24 2.198-2.918 6.196-3.758 7.955zm68.279-5.357c-5.797 6.236-9.115 11.153-11.593 19.148-1.679 6.237-5.836 16.91-2.918 22.667-1.24-3.558.84-7.556 1.679-11.114 1.239-4.437 2.078-8.874 3.318-12.872 1.239-4.037 4.557-12.032 7.475-14.71zM137.757 22.586c1.239 6.676-2.12 14.232-1.28 20.868.44 6.236 2.519 11.992 2.119 18.189-.44 5.796-2.518 10.673-3.798 15.99-2.118 6.676-2.118 12.432-.84 19.068 0-7.515 1.28-13.312 4.198-19.948 1.68-3.118 1.28-5.756 1.68-9.314 0-2.678.839-4.877 1.678-7.555 2.519-11.114-6.276-25.745-3.358-37.298zM92.744 79.352c-4.557 6.676-4.997 20.468-2.079 27.583 1.24 3.598 4.557 6.676 7.476 8.035 3.318 1.32 8.714 0 11.193 2.199-6.197-1.32-14.911-8.435-16.59-15.55-.84-3.998-.84-8.915-1.24-12.913 0-2.678.84-5.317.84-7.555zM73.515 67.36c-.4 3.557-3.318 7.115-4.557 10.233-1.239 2.239-2.518 4.877-3.318 7.995-2.118 7.116 1.24 12.872 4.997 18.629-3.358-6.636-2.119-12.433-2.119-19.508 0-4.877 1.68-7.556 3.358-11.553zm10.554 88.825c5.837 2.239 22.506-1.359 27.503 2.239 5.397 3.558 5.397 8.435 12.473 11.553 6.676 2.678 8.315 1.759 14.99 6.236 6.237 4.877 11.234 8.875 18.31 11.113 6.676 2.24 17.47 1.32 25.784 3.998-4.957-.88-19.948 1.32-28.303-.88-7.875-2.678-14.151-10.673-18.708-12.032-4.598-1.32-12.913-3.998-16.23-7.556-3.319-3.557-9.155-10.673-11.674-11.113-2.478-.44-18.308-.44-24.145-3.558zm18.269 37.817c5.437-.44 14.151 1.76 19.548 5.277-7.875-7.036-12.033-8.355-17.47-8.355-5.396 0-11.632 1.32-22.026-.44-9.994-1.798-22.067-5.316-27.503-10.633 4.197 7.955 26.664 15.91 47.451 14.151zm15.87 13.232c5.437-1.799 16.67-.88 28.303 4.478 12.073 5.396 26.664 5.836 32.46 10.753zM28.583 115.33c2.118 4.437.44 10.674.88 15.071.399 5.796 3.357 11.553 7.115 15.07-2.519-5.316-4.597-10.193-5.037-15.95-.4-4.437 0-9.314-2.079-13.271zm24.625-61.802c9.194-10.194 18.349-17.31 26.224-21.747 7.915-4.438 38.297-22.227 46.612-20.428-7.076 1.32-34.94 15.99-42.415 20.867-7.515 4.878-27.503 15.99-30.421 21.308zm-7.995 16.55c-4.957 1.798-4.957 3.118-7.476 7.555-2.478 4.437-8.315 16.43-12.432 21.347-4.158 4.877-7.076 12.872-7.516 19.068 2.079-5.756 6.236-10.633 9.594-15.51 3.318-4.917 10.354-15.111 12.433-19.988 2.079-4.917 2.518-10.674 5.397-12.472zm255.365-4.518c1.28 4.877 8.315 9.315 10.833 13.312 3.318 5.797 3.718 9.794 2.879 15.99 3.318-4.437 2.918-9.314 1.279-14.63-1.28-3.558-2.519-6.237-5.437-8.875-2.079-2.239-7.875-5.357-8.275-8.475z\"/><path fill=\"var(--ink-primary)\" fill-opacity=\"0.11\" fill-rule=\"evenodd\" d=\"M212.751 74.075c-.44 6.676 2.918 14.231 3.318 20.867 0 2.679-.84 4.038-.84 6.237-.4 3.118 1.24 3.997 2.08 7.115 2.078 5.797 3.757 12.913 4.597 18.669.4 6.676-1.28 12.912-1.28 19.548 3.758-6.196 4.158-14.67 3.758-21.747-.4-7.555-3.758-12.912-5.397-20.027-1.239-5.757-1.239-11.553-2.078-17.79-.84-4.877-2.919-9.314-4.598-14.231zm47.851 22.626c2.519 5.317 5.437 8.875 6.716 14.632.84 4.437 2.079 9.354 2.079 13.791.4 11.113-3.758 22.187-9.634 31.061 4.597-9.314 7.115-23.945 5.876-34.619-.84-6.236-1.679-13.312-4.197-19.108-2.12-5.317-4.198-9.314-5.477-15.11zm9.954 25.825c.84 5.317 7.915 2.678 11.233 2.238-3.718 1.76-9.994 3.958-11.673 7.916.84-2.2 1.28-4.398 1.68-6.596zm25.064 19.508c-3.317 4.917-7.914 8.475-9.993 13.792 3.358-1.32 7.475.879 10.793 2.198-9.114-2.198-.8-9.754-.4-14.63zm29.183 7.636c0 5.316-1.679 10.633-3.758 15.07-1.679 3.998-2.118 7.556-3.757 11.113-4.198 8.875-18.829 13.272-27.184 11.074 8.355-.44 20.468-4.438 23.826-13.752 2.078-4.877 2.078-8.875 5.436-13.752 2.479-3.557 6.237-6.196 6.237-11.553z\"/><path fill=\"var(--ink-primary)\" fill-opacity=\"0.11\" fill-rule=\"evenodd\" d=\"M244.412 184.128c9.554 0 17.07-3.997 24.145-11.073 4.158-3.997 6.636-8.395 9.554-13.272 2.919-5.756 6.676-15.07 12.473-17.75-11.633 2.68-16.23 16.87-23.306 24.826-7.036 7.076-15.79 12.392-25.784 9.314-4.158-1.799-6.237-5.317-9.555-7.555-.84-.44-6.276-2.639-5.436 1.799.44 1.759 7.515 4.437 9.154 5.756 2.918 3.078 4.597 7.516 8.355 9.275zm-10.953-65.6c1.639 12.872-2.919 28.383-9.155 39.496-2.478 4.438-.4 10.634-4.997 10.194-4.557-.44-11.633-7.076-15.79-9.314-8.755-3.998-17.07-5.757-26.224-9.315-6.237-2.198-14.552-4.437-19.948-8.874-4.997-3.998-8.755-9.754-14.552-12.872-3.358-1.32-7.075-2.24-10.433-3.558 7.515 1.319 16.23 1.799 22.466 5.756 5.437 3.998 10.834 7.556 17.07 10.234 8.715 3.998 17.47 6.636 26.184 10.194 7.515 3.558 21.227 7.115 26.224-2.639 1.24-1.799.84-3.997 1.24-6.236.839-3.118 2.518-4.877 3.757-7.555 2.079-4.438 5.797-11.513 4.158-16.87zM121.486 94.063c3.358-.44 4.598-3.118 5.837-5.836 0 5.396 2.079 10.313 2.878 15.67-1.24-4.477-3.318-7.156-7.435-8.475z\"/><path fill=\"var(--ink-primary)\" fill-opacity=\"0.11\" fill-rule=\"evenodd\" d=\"M160.263 5.557c2.478 4.477 4.157 11.153 5.397 16.03 1.679 5.317 2.118 11.553 2.518 17.35.84 9.753 1.24 19.548 2.918 29.342 1.24 7.995 0 14.67-.84 22.226-1.238 10.674 2.08 19.988 1.68 30.222 0 2.678-.4 6.676-.4 8.435 0-12.433-7.515-22.667-8.355-35.099-.44-7.995 7.516-26.704-2.119-30.701 4.598-5.317 2.959-12.873 2.519-19.988-.4-4.438.44-14.671-5.437-16.03 2.119-2.639 3.758-19.988-.84-20.428zm27.423 5.037c2.479 8.474-2.478 15.55-3.318 23.106-.84 6.676 4.158 12.872 5.397 19.108.84 3.558 0 7.555.4 11.113.44 3.558 1.679 6.636 2.078 9.754.84 5.357 2.879 15.55 1.24 20.868 1.239-5.317-.4-11.074-2.079-15.99-1.24-3.518-3.718-5.757-4.118-8.875 0-2.199 1.24-5.317 1.24-7.995 0-1.76-.84-3.998-1.24-6.197-.839-2.678-1.678-6.676-4.557-7.555 2.479-3.118 1.24-5.797-.44-8.875-2.478-3.997-3.317-4.477-1.638-8.914 2.478-6.636 5.796-11.993 7.035-19.548zm25.744-3.198c9.675.919 4.638 16.07 5.477 21.826 1.68-5.756-.4-16.47-4.597-20.028zM71.996 144.792c7.076 6.196 12.913 7.076 22.067 7.516 6.276.44 14.99.44 19.988 4.877-2.079-3.078-3.318-7.516-2.878-11.074.8 12.393-43.334-6.236-48.77-4.437zm46.212 14.032c4.598 8.954 9.195 9.834 15.83 10.713 6.677.92 6.677 3.558 12.913 8.915 6.236 5.357 12.073 7.595 23.306 8.475 11.273.92 13.751-1.76 26.224 8.914-2.878-4.437-12.872-12.472-19.548-13.352-6.676-.919-14.991 0-19.988-3.557-4.997-3.598-12.073-8.955-17.91-10.714-5.836-1.799-17.469-4.477-20.827-9.394zm-71.636 10.633c6.276 6.276 14.59 14.312 33.34 17.43 18.748 3.118 24.984.44 29.981 1.799-10.793-2.239-24.984-3.118-32.9-6.237-7.915-3.158-27.063-10.273-30.421-12.992zm67.798 20.548c5.437 3.118 17.55 15.07 41.735 22.626 24.186 7.516 22.507.44 27.903 2.199-6.236-1.32-24.185-1.76-38.336-8.395-14.192-6.676-27.544-15.071-31.301-16.43zm101.3 3.997c-4.158 3.958-6.237 4.398-11.674 5.277 3.358-.44 7.516 1.76 10.874 2.159-2.119-1.28-1.68-4.797.8-5.677zm-20.868 25.345c-4.557-1.32-10.354-3.518-14.951-2.199 4.157 1.32 5.836 4.398 9.154 6.117-.839-.84-1.239-2.159-1.679-3.038.84-.88 2.519-.88 3.758-.88zM40.695 166.5c1.24 3.557 5.437 5.756 8.355 7.994-2.918 0-6.676 1.32-8.794 3.518 2.518-1.759 1.279-3.957.84-6.636zm-22.106-31.982c2.958-.879 5.876.88 8.395 2.639-1.28-4.877.8-10.194-.84-14.631.4 4.437-1.679 9.754-5.876 10.673zm53.327-66.719c-3.318 7.555-8.754 14.671-10.393 22.706-1.24 7.556 7.475 15.55-.44 22.666 2.079-5.316.44-8.874-1.639-13.791-3.358-6.676-3.358-10.674-.44-17.79 2.918-7.995 12.073-11.113 15.39-18.708zm21.268-26.104c-2.08 7.075 1.639 10.633 3.717 16.43 1.64 4.437-3.717 14.191-5.396 18.628-5.797 12.873-6.636 19.109-2.08 33.3-3.717-6.636-4.556-15.51-4.117-23.066.4-6.236 4.118-10.673 5.397-16.43 1.639-5.796 2.039-7.115.8-12.432-.8-5.357.44-11.993 1.239-16.91z\"/><path fill=\"var(--bg-surface)\" fill-rule=\"evenodd\" d=\"M95.302 41.215c-.44 6.276 2.918 14.711 9.554 12.512-4.157-.44-9.554-7.595-8.714-12.032z\"/><path fill=\"var(--ink-primary)\" fill-opacity=\"0.11\" fill-rule=\"evenodd\" d=\"M126.483 35.938c2.479 3.558 3.318 8.435 4.118 12.433.84 4.437 2.878 7.995 2.478 11.992-.4 11.074-6.596 20.428-12.392 28.823.44-4.437 4.557-9.754 5.796-13.752 1.64-4.437 3.718-10.194 4.118-15.51.44-4.438-1.64-8.435-2.039-13.312-.44-3.118-1.679-7.556-1.679-10.674zm-1.639-8.954c4.158 1.319 6.237 7.595 7.036 11.593.84-1.76.44-4.917.84-7.156.4-2.199 1.639-4.917 1.239-7.156-.84 3.158-.84 6.276-4.557 4.478zm73.716 16.909c2.478-3.078 7.875-3.997 11.633-3.557 4.557 0 7.035 2.678 9.114 7.115 2.079 3.958 4.158 8.395 7.076 12.393 2.079 2.638 4.557 5.756 7.036 8.395-2.879-1.32-6.197-7.956-7.876-11.074-2.478-4.837-2.078-10.593-5.396-14.151-7.476-8.435-17.43-6.636-22.867 2.199zm31.26-5.316c1.28.92 3.758.92 4.598 1.799.8.879 1.24 3.957 1.639 4.837 1.24 3.557 2.918 5.316 5.397 7.515 2.518 1.799 5.836 3.998 7.915 7.076 2.039 3.118.4 6.196.8 9.714 0-2.199-1.24-4.397-2.879-6.156-2.079-2.679-4.157-4.438-5.836-7.516-2.08-3.558-5.797-5.317-7.476-8.395-1.24-2.238-.8-4.877-1.639-6.636z\"/><path fill=\"var(--bg-surface)\" fill-rule=\"evenodd\" d=\"M215.67 77.193c3.357 6.676 3.757 14.232 4.157 21.787.44 4.437 2.079 11.553 4.157 15.55-1.639-4.876-1.239-11.992-1.639-17.309-.84-3.997-1.679-7.995-2.518-11.553-.4-3.118-2.878-5.357-2.878-7.995zm21.986-33.819c2.518 7.155 12.153 12.512 17.99 15.19zm-38.376 3.158c3.357-2.639 8.794-5.317 12.991-3.078 4.158 1.759 7.516 9.234 9.155 14.071-3.758-3.957-4.597-10.993-10.434-12.312-3.758-.88-7.515.44-10.873 1.319z\"/><path fill=\"var(--ink-primary)\" fill-opacity=\"0.11\" fill-rule=\"evenodd\" d=\"M307.614 111.892c-.4 2.159-1.64 3.878-2.879 5.597 1.64-.84 2.879-.84 4.478 0-.8-.84-1.6-2.119-1.2-3.438zm-60.844 77.713c3.758 5.317 27.104 19.948 43.734 20.388 16.67 0 32.06-6.636 37.897-12.393 5.836-6.196 9.154-18.628 14.151-25.744-3.717 3.558-10.393 13.312-12.872 17.75-2.518 4.436-16.67 10.633-24.185 12.432-7.476 1.319-25.385 3.078-35.818-3.558-10.794-7.076-8.315-11.953-7.476-13.312.84-1.76-6.676 6.676-15.43 4.437z\"/><path fill=\"var(--bg-surface)\" fill-rule=\"evenodd\" d=\"M270.596 179.851c6.636-5.796 9.154-8.955 11.193-15.67z\"/><path fill=\"var(--ink-primary)\" fill-opacity=\"0.11\" fill-rule=\"evenodd\" d=\"M244.812 190.804c4.997 5.357 9.954 9.794 5.796 23.546-4.157 14.191-11.633 23.106-20.388 25.744-8.754 3.119-31.62 5.317-42.894 1.36-4.157-1.36-8.314 2.638-19.148 0 4.997-1.36 14.591-4.478 21.667-4.478 7.475 0 23.306 1.36 39.136-10.633 15.83-11.993 24.146-20.868 15.83-35.539zM45.213 217.948c9.594 2.678 27.103 3.118 37.937 3.118 10.793 0 19.148 2.638 26.623 5.317 7.116 2.678 18.35 5.756 22.907 5.317-6.237-1.76-24.546-9.315-30.382-11.993-5.836-2.639-19.988-3.558-27.503-3.558-7.076.48-23.306 3.118-29.582 1.799z\"/><path fill=\"var(--ink-primary)\" fill-opacity=\"0.11\" fill-rule=\"evenodd\" d=\"M139.875 233.099c5.437 3.518 27.464 9.674 35.379 9.234 7.875-.44 6.236-4.397 6.236-4.397-5.836-.44-32.86.44-41.615-4.837z\"/><path fill=\"var(--bg-surface)\" fill-rule=\"evenodd\" d=\"M140.995 132.2c10.033.48 16.71 12.472 25.464 16.47 5.837 3.118 12.113 4.037 18.389 6.236 7.475 3.118 14.151 7.116 20.827 11.113-2.918-4.877-14.151-5.756-19.588-7.555-6.676-2.199-13.791-3.118-20.467-6.236-5.837-2.639-9.595-7.995-14.592-12.433-2.518-2.238-5.836-6.676-9.594-6.676z\"/><path fill=\"var(--ink-primary)\" fill-opacity=\"0.11\" fill-rule=\"evenodd\" d=\"M297.62 70.477c4.197 2.679 7.955 9.794 9.634 14.232 2.518 6.676.84 9.794-2.079 15.99 4.197-9.754-1.679-26.224-8.435-33.34zm15.51 29.343c5.797 2.198 7.476 7.555 9.554 12.912 2.08 4.917 4.158 9.354 2.919 15.15 2.478-6.675-.84-19.588-4.558-25.384-3.757-5.357-8.754-4.477-10.433-11.633 0 2.239-.4 6.276-.84 8.035z\"/><path fill=\"var(--ink-primary)\" fill-opacity=\"0.22\" fill-rule=\"evenodd\" d=\"M154.866 136.277c2.079 4.877 9.954 8.875 14.112 11.114 6.236 2.638 12.472 3.997 19.148 5.316 12.472 3.119 22.426 12.873 34.1 17.31 1.239-1.759 1.638-3.518 2.878-5.317-2.879 2.679-4.957 1.8-7.876 0-1.679-.44-2.918-.88-4.157-2.198-1.24-.92-1.68-3.558-2.918-4.478-.84-.44-2.479 0-3.318-.44-2.08 0-4.158-.879-5.837-1.758-3.718-.88-5.796-3.558-9.154-5.317-2.879-1.8-7.875-2.239-11.193-3.118-3.358-.88-6.676-2.239-9.994-3.118-7.476-1.76-12.073-6.676-18.31-10.234zm54.087 107.855c11.234-.88 31.581-.44 40.296-24.865-1.24 4.477-19.108 23.986-40.296 24.865zm47.891-55.966c-2.078 1.799-5.396 1.36-7.915 1.799 2.519 6.636 10.394 7.955 15.35 11.473-2.877-.44-6.635-3.958-9.114-6.156-2.078-1.8-4.157-6.197.84-5.757zm-28.742-16.31c5.396 3.078 9.154 6.596 14.151 10.114 4.557 3.478 12.473 1.319 16.19-2.199-5.396 2.199-11.633 3.518-17.03 0-4.597-3.078-7.475-7.915-13.751-7.915z\"/><path fill=\"none\" stroke=\"var(--ink-primary)\" stroke-width=\"2.00\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M250.128 194.442c10.394 9.354 30.382 17.79 41.615 16.91 12.073-.44 27.903-3.118 37.058-12.433 5.436-5.356 8.754-15.11 12.512-21.786 3.318-6.237 4.997-12.433 5.797-19.549.84-5.756 1.679-11.553 1.279-17.749-.44-3.997.8-8.475.4-12.912-.84-8.875-2.919-19.988-6.676-28.423-2.879-6.196-5.797-10.194-7.476-17.31-2.079-8.874-6.236-15.55-12.072-22.665-2.919-3.998-11.673-12.873-14.991-14.232-7.476-9.314-35.779-29.742-48.69-24.425-3.359-10.194-31.222-15.55-39.137-10.194-.84-2.678-6.236-4.917-15.83-6.236-6.237-.44-13.712-.44-17.07 2.239-4.557-1.36-19.548-4.917-25.785 0-6.276-4.917-20.827.879-24.145 6.196-5.437-6.636-22.506-3.118-37.058 5.357-11.672 6.636-24.145 11.992-36.218 21.746-12.072 9.315-23.745 22.667-17.07 27.544-9.593 3.118-9.993 7.115-15.83 17.31-5.396 10.233-7.475 12.472-7.475 12.472-6.676 6.196-15.83 36.857-13.312 44.852-3.758 5.317-9.194 33.3.4 37.778-.4 11.073 12.072 37.297 32.9 41.295 23.306 3.997 37.457 2.238 51.609 4.877 14.15 2.678 37.897 11.553 41.215 7.555 6.236 6.236 42.054 15.11 47.85 10.674 12.513 3.557 47.892 6.636 60.364-10.674 7.915-10.194 14.151-28.423 5.836-38.217\"/><path fill=\"none\" stroke=\"var(--ink-primary)\" stroke-width=\"2.00\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M128.202 122.846c6.276 2.678 12.513 3.118 17.91 7.155 5.836 4.438 10.433 9.754 16.67 13.312 13.311 8.035 29.541 8.915 42.454 17.39 10.433 7.555 23.305 12.432 32.9 21.347 3.318 3.118 7.915 8.874 12.472 12.432M160.982 5.557c2.519 7.115 7.516 16.91 7.516 29.782 0 12.912 1.24 19.108 1.679 27.583.84 8.435 2.918 14.631 1.24 21.747-1.68 7.115-.4 32.46 5.396 46.651M187.247 5.557c3.757 7.115 0 16.91-2.08 23.585-2.518 7.995 0 11.553 3.319 18.23 2.518 5.796 1.679 8.914 2.079 15.59.44 6.196 2.918 11.993 3.357 17.79.8 8.434 2.879 12.432-3.757 17.309\"/><path fill=\"none\" stroke=\"var(--ink-primary)\" stroke-width=\"2.00\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M194.802 91.904c1.28 2.199 2.518 3.958 4.157 5.277m-3.278-49.73c5.397-6.236 13.312-10.713 20.348-4.477 3.318 3.118 5.797 9.354 8.315 13.792 3.318 5.356 7.436 8.914 10.754 13.791m-5.837-32.42c2.958 3.078 7.595 3.078 9.674-.92m11.673 33.66c.84-3.078.84-6.596 0-10.154 3.758 1.36 7.915 3.998 11.193 1.8\"/><path fill=\"none\" stroke=\"var(--ink-primary)\" stroke-width=\"2.00\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M234.298 40.256c2.958 10.273 10.873 13.831 16.31 20.947m-17.07 46.692c7.076 8.434 2.08 31.98-.839 42.214-1.639 5.757-9.594 16.43-9.594 20.388m18.708 15.91c12.513 4.877 28.303-9.314 34.54-18.629 5.396-7.115 12.912-27.983 22.866-28.462\"/><path fill=\"none\" stroke=\"var(--ink-primary)\" stroke-width=\"2.00\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M281.79 158.464c8.354-5.317 17.908 9.714 24.145 1.759\"/><path fill=\"none\" stroke=\"var(--ink-primary)\" stroke-width=\"2.00\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M299.219 162.502c3.837 1.319 6.396 4.837 4.277 8.794M210.632 67.919c.4 9.794 11.194 32.38-1.679 38.137\"/><path fill=\"none\" stroke=\"var(--ink-primary)\" stroke-width=\"2.00\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M213.99 101.179c3.758 11.553 14.152 35.498 2.519 46.132\"/><path fill=\"none\" stroke=\"var(--ink-primary)\" stroke-width=\"2.00\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M220.626 140.195c0 2.678 1.2 4.877 2.799 6.636m32.22-65.321c3.758 13.353 12.033 25.345 13.712 39.537 2.039 13.352-2.079 25.784-9.115 36.418\"/><path fill=\"none\" stroke=\"var(--ink-primary)\" stroke-width=\"2.00\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M268.917 137.477c2.918-4.438 5.437-6.636 9.994-9.315 4.997-2.638 9.954-2.638 14.95-4.437 6.677-2.638 10.395-6.196 12.873-12.872\"/><path fill=\"none\" stroke=\"var(--ink-primary)\" stroke-width=\"2.00\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M301.777 118.408c2.918-.92 5.837-.92 8.315.92M94.783 38.097c-3.758 3.118-2.08 17.35 2.118 20.028 3.318 2.198 14.991-4.917 14.192 3.078\"/><path fill=\"none\" stroke=\"var(--ink-primary)\" stroke-width=\"2.00\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M97.78 58.565c0 8.914-6.196 15.55-9.114 23.545-2.918 7.995-2.478 19.548.84 27.544 4.957 13.751 24.465 7.555 33.98 15.51m12.592-103.057c0 7.115-2.08 12.472-2.519 19.108-.84 7.555 3.758 15.11 2.519 23.586-1.24 6.636-6.277 11.553-6.716 18.189-.84 7.555 1.679 16.03 2.518 23.545\"/><path fill=\"none\" stroke=\"var(--ink-primary)\" stroke-width=\"2.00\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M118.528 93.503c4.198-1.759 11.353-11.073 12.153-15.99m-8.795-48.77c5.437.48 10.474 10.713 11.273 16.47m-72.916 96.261c8.755 2.239 15.431 9.355 24.586 11.593 9.594 2.239 20.827-1.319 28.742 3.118 4.597 2.679 6.236 6.676 9.994 9.794 4.997 4.438 11.673 3.558 16.67 7.556 6.676 5.357 10.394 9.794 18.749 11.553 8.714 2.238 18.309.48 27.063 4.037 5.397 1.76 9.155 6.676 14.152 9.794 6.676 3.998 15.83 2.2 21.227 6.197M42.414 166.02c5.437 7.555 16.27 15.55 24.585 18.228 6.237 1.76 12.913 3.078 19.149 4.438 7.076.88 13.751-.92 20.387 0 8.355.44 13.752 7.075 20.428 11.073 9.994 6.676 19.148 10.194 29.942 12.872 4.597 1.32 10.833 4.437 15.83 3.998 5.437 0 7.516-2.239 12.912-.44 6.237 1.759 11.234 3.078 17.47 3.078\"/><path fill=\"none\" stroke=\"var(--ink-primary)\" stroke-width=\"2.00\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M196.8 196.161c3.359.88 9.635 1.28 12.993 0 2.918-1.28 3.758-4.317 6.676-4.317m-104.577-47.172c1.68 4.877 2.119 10.674 5.437 14.631M40.256 180.65c1.279-6.156 6.276-5.716 11.273-5.716m-24.985-55.606c1.679 4.917-.44 10.233.84 15.55 1.279 4.877 4.197 8.875 6.715 13.312m-4.717-7.995c-2.039-3.038-5.317-5.237-9.434-5.677m54.127-70.277c-3.318 8.475-10.873 16.91-11.713 26.264-.84 7.556 4.637 13.792 7.116 18.669\"/><path fill=\"none\" stroke=\"var(--ink-primary)\" stroke-width=\"2.00\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M64.52 100.699c1.24 5.357.4 9.354-3.797 11.993m226.023-54.127c8.795 5.796 32.98 30.66 20.068 42.214 7.076-6.236 13.752 5.756 15.83 11.513 1.28 3.558 3.758 8.435 3.758 11.553 0 3.558-4.157 9.314-4.157 10.194\"/><path fill=\"none\" stroke=\"var(--ink-primary)\" stroke-width=\"2.00\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M325.922 126.523c.44 2.199 1.64 3.958 3.278 5.677M46.572 66.56c5.876 3.078 5.876 3.518 7.515 8.315m83.63-63.962c-2 2.719-1.6 3.598-1.6 5.837m83.71-7.196c2.079 4.957 2.478 12.992.84 21.027m38.296-10.633c.84 5.756-2.199 6.636-1.759 12.792m50.01 11.193c1.679 5.757-2.159 11.513 0 16.79m-16.31-5.836c0 4.037 2.118 8.954 5.037 11.193m-7.516 124.405c3.758 2.638 12.073-.92 15.83-2.679 7.516-3.118 13.313-6.676 15.391-15.59 1.28-4.877 3.358-8.875 5.437-13.752 1.24-4.477 1.639-9.794 1.639-14.271\"/><path fill=\"none\" stroke=\"var(--ink-primary)\" stroke-width=\"2.00\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M318.887 174.814c-1.28 4.917-3.838 12.472 0 16.47m6.716-34.619c.84-1.759 1.279-3.518 2.518-5.317 2.039-2.198 4.557-3.518 6.596-5.317m-162.861-33.339c0 6.196 2.159 12.432-.88 18.149m-56.606 75.634c3.758-3.998 12.073-3.078 16.67-1.76 2.52.44 4.998 1.32 7.476 1.76m32.46 10.633c5.437.88 10.034 3.079 15.031 6.157\"/>"},"tcell":{"vb":"0 0 123.931 126.992","body":"<path fill=\"var(--ink-primary)\" fill-opacity=\"0.15\" fill-rule=\"evenodd\" d=\"M33.14 10.753c-16.39 10.114-18.71 18.11-25.585 35.26C1.48 61.682 3.518 81.63 10.993 96.341c14.072 28.223 55.767 40.495 81.63 24.865 30.782-18.43 46.293-69.358 17.27-98.5C99.82 12.591 87.187 7.674 74.235 4.916 54.127.6 44.613 4.317 33.14 10.753z\"/><path fill=\"var(--ink-primary)\" fill-opacity=\"0.28\" fill-rule=\"evenodd\" d=\"M39.416 20.268c-14.391 7.995-18.149 23.945-20.148 35.338-3.478 20.868-.6 40.216 18.15 51.569 9.474 5.517 29.342 11.033 40.295 7.995 13.832-3.997 21.587-15.35 29.062-26.424 8.355-12.272 11.513-24.265 6.636-41.455-3.757-12.872-12.072-25.184-24.185-29.462-21.027-7.395-32.26-6.436-49.81 2.439z\"/><path fill=\"var(--ink-primary)\" fill-opacity=\"0.28\" fill-rule=\"evenodd\" d=\"M24.185 85.388c2.879 17.19 18.43 21.507 30.822 25.505 13.511 3.957 25.584 2.758 36.538-7.076 17.549-16.59 30.181-53.727 9.194-71.557 1.999 10.154 6.036 21.507 1.719 31.661-1.999 4.597-6.036 8.875-9.474 12.553-4.038 4.317-6.037 8.914-9.515 13.232-5.476 7.355-17.829 10.713-26.743 10.114-8.075-.32-12.953-3.678-18.989-7.356-3.478-2.479-9.514-1.24-11.233-5.837z\"/><path fill=\"var(--ink-primary)\" fill-opacity=\"0.08\" fill-rule=\"evenodd\" d=\"M54.447 18.149c-8.075 3.998-14.391 6.156-20.428 13.232-7.475 8.915-12.392 22.426-10.953 34.699 2.319-12.273 6.356-26.424 16.43-33.46 2.279-1.559 5.437-2.158 7.476-3.718 2.278-2.158 2.278-4.277 4.597-6.116 3.438-3.398 15.55-3.078 19.548-4.637-2.559-1.24-14.072-.6-16.67.64z\"/><path fill=\"var(--ink-primary)\" fill-opacity=\"0.28\" fill-rule=\"evenodd\" d=\"M40.655 120.727c.32 0 .6.28 1.16.28 12.072 5.556 38.256 11.353 58.964-7.956 21.587-19.987 29.342-58.044 17.27-74.634 5.476 15.99 5.476 54.047-24.746 74.634-12.632 6.117-24.145 15.631-52.648 7.676z\"/><path fill=\"var(--ink-primary)\" fill-opacity=\"0.08\" fill-rule=\"evenodd\" d=\"M24.185 19.468c-8.355 7.356-11.233 18.11-13.831 25.465C5.477 57.205-.04 85.388 22.466 108.055c-5.476-6.437-16.99-33.38-10.953-53.008 6.356-19.628 4.917-27.584 12.672-35.579z\"/><path fill=\"var(--ink-primary)\" fill-opacity=\"0.28\" fill-rule=\"evenodd\" d=\"M120.287 79.592c-2.279 7.995-13.752 42.934-47.97 46.612 7.754-1.2 36.497-13.792 47.97-46.612z\"/><path fill=\"var(--ink-primary)\" fill-opacity=\"0.48\" fill-rule=\"evenodd\" d=\"M52.968 109.294c12.073 4.277 22.146 4.277 32.78-1.84 10.314-6.435 16.07-15.03 20.388-23.905 3.997-8.874 7.435-19.308 5.716-27.303 0 4.917-8.035 26.984-14.071 34.979-6.037 7.955-21.547 18.069-26.984 18.668-5.157.32-14.95.92-17.83-.6z\"/><path fill=\"none\" stroke=\"var(--ink-primary)\" stroke-width=\"1.66\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M39.416 20.268c-14.391 7.995-18.149 23.945-20.148 35.338-3.478 20.868-.6 40.216 18.15 51.569 9.474 5.517 29.342 11.033 40.295 7.995 13.832-3.997 21.587-15.35 29.062-26.424 8.355-12.272 11.513-24.265 6.636-41.455-3.757-12.872-12.072-25.184-24.185-29.462-21.027-7.395-32.26-6.436-49.81 2.439\"/><path fill=\"none\" stroke=\"var(--ink-primary)\" stroke-width=\"1.66\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M33.1 10.753c-16.39 9.835-18.709 18.11-25.585 35.02-6.356 15.67-4.037 35.937 3.438 50.689 14.112 27.943 55.807 40.215 81.67 24.864 30.782-18.428 46.293-69.397 17.27-98.9C99.82 12.273 87.187 7.676 74.235 4.917 54.087.6 44.333 3.997 33.1 10.753\"/><path fill=\"var(--bg-surface)\" fill-opacity=\"0.88\" fill-rule=\"evenodd\" d=\"M33.94 21.667c0-2.798 2.238-5.077 4.916-5.077 2.719 0 4.917 2.279 4.917 5.077 0 2.838-2.198 5.077-4.917 5.077-2.678 0-4.917-2.239-4.917-5.077zm9.514-3.877c0-1 .84-1.84 1.839-1.84 1.039 0 1.838.84 1.838 1.84 0 1.039-.8 1.838-1.838 1.838-1 0-1.84-.8-1.84-1.839zm-12.313 7.635c0-.96.76-1.8 1.68-1.8.959 0 1.678.84 1.678 1.8 0 .999-.72 1.799-1.679 1.799-.92 0-1.679-.8-1.679-1.8z\"/>"},"tcellDark":{"vb":"0 0 123.931 126.992","body":"<path fill=\"var(--ink-primary)\" fill-opacity=\"0.46\" fill-rule=\"evenodd\" d=\"M33.14 10.753c-16.39 10.114-18.71 18.11-25.585 35.26C1.48 61.682 3.518 81.63 10.993 96.341c14.072 28.223 55.767 40.495 81.63 24.865 30.782-18.43 46.293-69.358 17.27-98.5C99.82 12.591 87.187 7.674 74.235 4.916 54.127.6 44.613 4.317 33.14 10.753z\"/><path fill=\"var(--ink-primary)\" fill-opacity=\"0.46\" fill-rule=\"evenodd\" d=\"M39.416 20.268c-14.391 7.995-18.149 23.945-20.148 35.338-3.478 20.868-.6 40.216 18.15 51.569 9.474 5.517 29.342 11.033 40.295 7.995 13.832-3.997 21.587-15.35 29.062-26.424 8.355-12.272 11.513-24.265 6.636-41.455-3.757-12.872-12.072-25.184-24.185-29.462-21.027-7.395-32.26-6.436-49.81 2.439z\"/><path fill=\"var(--ink-primary)\" fill-opacity=\"0.72\" fill-rule=\"evenodd\" d=\"M24.185 85.388c2.879 17.19 18.43 21.507 30.822 25.505 13.511 3.957 25.584 2.758 36.538-7.076 17.549-16.59 30.181-53.727 9.194-71.557 1.999 10.154 6.036 21.507 1.719 31.661-1.999 4.597-6.036 8.875-9.474 12.553-4.038 4.317-6.037 8.914-9.515 13.232-5.476 7.355-17.829 10.713-26.743 10.114-8.075-.32-12.953-3.678-18.989-7.356-3.478-2.479-9.514-1.24-11.233-5.837z\"/><path fill=\"var(--ink-primary)\" fill-opacity=\"0.24\" fill-rule=\"evenodd\" d=\"M54.447 18.149c-8.075 3.998-14.391 6.156-20.428 13.232-7.475 8.915-12.392 22.426-10.953 34.699 2.319-12.273 6.356-26.424 16.43-33.46 2.279-1.559 5.437-2.158 7.476-3.718 2.278-2.158 2.278-4.277 4.597-6.116 3.438-3.398 15.55-3.078 19.548-4.637-2.559-1.24-14.072-.6-16.67.64z\"/><path fill=\"var(--ink-primary)\" fill-opacity=\"0.46\" fill-rule=\"evenodd\" d=\"M40.655 120.727c.32 0 .6.28 1.16.28 12.072 5.556 38.256 11.353 58.964-7.956 21.587-19.987 29.342-58.044 17.27-74.634 5.476 15.99 5.476 54.047-24.746 74.634-12.632 6.117-24.145 15.631-52.648 7.676z\"/><path fill=\"var(--ink-primary)\" fill-opacity=\"0.24\" fill-rule=\"evenodd\" d=\"M24.185 19.468c-8.355 7.356-11.233 18.11-13.831 25.465C5.477 57.205-.04 85.388 22.466 108.055c-5.476-6.437-16.99-33.38-10.953-53.008 6.356-19.628 4.917-27.584 12.672-35.579z\"/><path fill=\"var(--ink-primary)\" fill-opacity=\"0.72\" fill-rule=\"evenodd\" d=\"M120.287 79.592c-2.279 7.995-13.752 42.934-47.97 46.612 7.754-1.2 36.497-13.792 47.97-46.612z\"/><path fill=\"var(--ink-primary)\" fill-opacity=\"0.72\" fill-rule=\"evenodd\" d=\"M52.968 109.294c12.073 4.277 22.146 4.277 32.78-1.84 10.314-6.435 16.07-15.03 20.388-23.905 3.997-8.874 7.435-19.308 5.716-27.303 0 4.917-8.035 26.984-14.071 34.979-6.037 7.955-21.547 18.069-26.984 18.668-5.157.32-14.95.92-17.83-.6z\"/><path fill=\"none\" stroke=\"var(--ink-primary)\" stroke-width=\"1.54\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M39.416 20.268c-14.391 7.995-18.149 23.945-20.148 35.338-3.478 20.868-.6 40.216 18.15 51.569 9.474 5.517 29.342 11.033 40.295 7.995 13.832-3.997 21.587-15.35 29.062-26.424 8.355-12.272 11.513-24.265 6.636-41.455-3.757-12.872-12.072-25.184-24.185-29.462-21.027-7.395-32.26-6.436-49.81 2.439\"/><path fill=\"none\" stroke=\"var(--ink-primary)\" stroke-width=\"1.54\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M33.1 10.753c-16.39 9.835-18.709 18.11-25.585 35.02-6.356 15.67-4.037 35.937 3.438 50.689 14.112 27.943 55.807 40.215 81.67 24.864 30.782-18.428 46.293-69.397 17.27-98.9C99.82 12.273 87.187 7.676 74.235 4.917 54.087.6 44.333 3.997 33.1 10.753\"/><path fill=\"var(--ink-inverse)\" fill-opacity=\"0.85\" fill-rule=\"evenodd\" d=\"M33.94 21.667c0-2.798 2.238-5.077 4.916-5.077 2.719 0 4.917 2.279 4.917 5.077 0 2.838-2.198 5.077-4.917 5.077-2.678 0-4.917-2.239-4.917-5.077zm9.514-3.877c0-1 .84-1.84 1.839-1.84 1.039 0 1.838.84 1.838 1.84 0 1.039-.8 1.838-1.838 1.838-1 0-1.84-.8-1.84-1.839zm-12.313 7.635c0-.96.76-1.8 1.68-1.8.959 0 1.678.84 1.678 1.8 0 .999-.72 1.799-1.679 1.799-.92 0-1.679-.8-1.679-1.8z\"/>"},"nk":{"vb":"0 0 112.403 125.707","body":"<path fill=\"var(--ink-primary)\" fill-opacity=\"0.17\" fill-rule=\"evenodd\" d=\"M4.118 70.517c.4 30.622 27.063 59.044 52.488 58.605 25.424-.88 44.613-15.55 50.01-27.983 5.836-12.433 7.915-30.622 7.115-40.856C110.813 32.74 99.14 16.75 74.955 8.755 51.209.76.76 3.878 4.118 70.517z\"/><path fill=\"var(--ink-primary)\" fill-opacity=\"0.34\" fill-rule=\"evenodd\" d=\"M78.632 26.904c4.598 7.115 8.315 13.352 9.595 21.826 1.239 7.556 2.878 12.433 5.796 19.109 4.157 9.354 7.475 18.669 2.918 28.902-3.757 7.996-21.627 16.47-29.542 17.35-9.114 1.32-4.957-7.995-13.312-12.433z\"/><path fill=\"var(--ink-primary)\" fill-opacity=\"0.09\" fill-rule=\"evenodd\" d=\"M11.593 72.356C8.235 8.875 55.326 6.196 78.233 13.752c3.757 1.319 9.594 4.877 12.472 6.636-4.557-3.518-10.394-6.636-17.07-8.875C50.73 3.958 3.238 7.076 6.596 70.118c0 21.746 13.752 42.174 30.821 51.049-13.751-10.194-25.424-30.622-25.824-48.81z\"/><path fill=\"var(--ink-primary)\" fill-opacity=\"0.34\" fill-rule=\"evenodd\" d=\"M111.572 60.803c-2.918-25.744-13.751-40.855-36.258-48.37-.84 0-1.239-.48-1.679-.48 17.91 7.995 23.346 23.106 25.825 45.772.84 9.754 2.918 27.503-2.079 39.056-2.479 4.877-6.236 10.234-12.472 15.111-8.755 6.676-22.507 11.113-36.258 11.113-3.318.44-6.237 0-9.595-.919 5.837 3.118 12.113 4.437 17.95 4.437 24.145-.88 42.454-15.51 47.89-27.063 5.397-11.993 7.476-28.863 6.676-38.657z\"/><path fill=\"var(--ink-primary)\" fill-opacity=\"0.34\" fill-rule=\"evenodd\" d=\"M54.527 16.83C33.3 14.59 9.954 41.215 13.312 69.638c3.318 28.383 28.703 57.205 58.285 45.252 34.938-13.751 19.987-43.933 15.79-53.247-4.157-9.754 2.918-41.255-32.86-44.813z\"/><path fill=\"var(--ink-primary)\" fill-opacity=\"0.52\" fill-rule=\"evenodd\" d=\"M86.188 63.002c-3.358-7.995 1.239-32.42-21.667-39.536 15.83 7.115 12.472 23.985 14.591 33.34 1.24 5.756 1.64 19.508-.84 30.621-1.279 7.995-1.678 15.55-14.99 20.867-8.355 3.558-16.23 3.558-23.346.92 9.194 5.756 19.988 7.955 31.66 3.518 32.46-12.873 18.31-40.856 14.592-49.73z\"/><path fill=\"var(--ink-primary)\" fill-opacity=\"0.72\" fill-rule=\"evenodd\" d=\"M71.517 112.732c32.54-12.873 18.389-40.816 14.63-49.69-2.078-5.317-1.278-17.31-6.275-27.104 2.518 4.917 4.197 17.35 3.757 25.745-.84 7.995 9.595 26.224 0 39.096-9.994 12.392-12.112 11.953-12.112 11.953z\"/><path fill=\"var(--ink-primary)\" fill-opacity=\"0.17\" fill-rule=\"evenodd\" d=\"M25.345 74.555C22.426 47.89 35.778 17.709 55.846 19.468c2.918.44 6.236.44-1.679-.44C34.1 17.23 11.953 43.014 15.311 69.678c1.679 13.791 9.194 28.423 20.068 36.857-5.877-9.314-7.956-16.87-10.034-31.98z\"/><path fill=\"var(--ink-primary)\" fill-opacity=\"0.09\" fill-rule=\"evenodd\" d=\"M45.772 19.948c-17.07 3.997-33.34 26.664-30.421 49.73a55.75 55.75 0 0 0 6.276 19.508C14.95 75.434 16.19 31.06 45.772 19.948z\"/><path fill=\"var(--ink-primary)\" fill-opacity=\"0.52\" fill-rule=\"evenodd\" d=\"M57.045 126.523c24.186-.88 42.495-15.55 47.931-27.063 5.397-12.033 7.476-28.903 6.676-38.657-1.679-15.55-6.276-27.103-14.59-35.578 9.553 13.352 17.469 49.77 2.917 74.674-14.59 24.426-34.179 24.865-42.934 26.624z\"/><path fill=\"var(--ink-primary)\" fill-opacity=\"0.95\" fill-rule=\"evenodd\" d=\"M89.506 51.649c0-.84.6-1.56 1.279-1.56.72 0 1.28.72 1.28 1.56 0 .88-.56 1.559-1.28 1.559-.68 0-1.28-.68-1.28-1.56zm5.037 10.034c0-.96.84-1.76 1.839-1.76 1.039 0 1.838.8 1.838 1.76 0 .999-.799 1.759-1.838 1.759-1 0-1.84-.76-1.84-1.76zm5.837 28.782c0-.96.759-1.759 1.678-1.759.96 0 1.68.8 1.68 1.76 0 .999-.72 1.758-1.68 1.758-.92 0-1.679-.76-1.679-1.759zm-11.674 19.189c0-.96.84-1.76 1.84-1.76 1.038 0 1.838.8 1.838 1.76 0 .999-.8 1.758-1.839 1.758-1 0-1.839-.76-1.839-1.758zm-13.352 8.394c0-.999.84-1.838 1.84-1.838 1.039 0 1.838.84 1.838 1.838 0 1.04-.8 1.84-1.839 1.84-1 0-1.839-.8-1.839-1.84zm-44.932-5.996c0-.84.64-1.519 1.399-1.519.8 0 1.399.68 1.399 1.52 0 .839-.6 1.518-1.4 1.518-.759 0-1.398-.68-1.398-1.519zm64.92-14.272c0-.559.48-1.079 1-1.079.56 0 .999.52.999 1.08 0 .6-.44 1.08-1 1.08-.52 0-.999-.48-.999-1.08zm9.994-18.628c0-.56.48-1.08 1-1.08.56 0 .999.52.999 1.08 0 .6-.44 1.08-1 1.08-.52 0-.999-.48-.999-1.08zM97.9 76.314c0-.48.36-.88.8-.88.48 0 .8.4.8.88 0 .52-.32.88-.8.88-.44 0-.8-.36-.8-.88zm-72.995 27.743c0-.32.28-.64.6-.64.36 0 .6.32.6.64 0 .36-.24.64-.6.64-.32 0-.6-.28-.6-.64zm17.509 13.712c0-.56.52-1.08 1.08-1.08.6 0 1.079.52 1.079 1.08 0 .6-.48 1.079-1.08 1.079-.559 0-1.079-.48-1.079-1.08zm8.316 5.196c0-.48.32-.919.679-.919.4 0 .68.44.68.92 0 .52-.28.919-.68.919-.36 0-.68-.4-.68-.92zm43.813-47.571c0-.72.64-1.319 1.399-1.319.8 0 1.399.6 1.399 1.32 0 .759-.6 1.319-1.4 1.319-.759 0-1.398-.56-1.398-1.32zm5.837-25.064c0-.6.479-1.12.999-1.12.56 0 .999.52.999 1.12 0 .64-.44 1.119-1 1.119-.52 0-.999-.48-.999-1.12zm-9.675-15.751c0-.72.52-1.36 1.08-1.36.599 0 1.079.64 1.079 1.36 0 .76-.48 1.36-1.08 1.36-.56 0-1.079-.6-1.079-1.36zm12.472 37.058c0-.56.52-1.08 1.08-1.08.6 0 1.08.52 1.08 1.08 0 .6-.48 1.079-1.08 1.079-.56 0-1.08-.48-1.08-1.08zM76.234 16.79c0-.44.4-.84.84-.84.479 0 .839.4.839.84 0 .48-.36.84-.84.84-.44 0-.84-.36-.84-.84zm7.835 12.632c0-.36.32-.68.64-.68.36 0 .64.32.64.68 0 .4-.28.68-.64.68-.32 0-.64-.28-.64-.68zm16.311 13.832c0-.36.279-.68.559-.68.32 0 .56.32.56.68 0 .4-.24.68-.56.68-.28 0-.56-.28-.56-.68zm2.478 15.99c0-.36.28-.68.6-.68.36 0 .599.32.599.68 0 .4-.24.68-.6.68-.32 0-.6-.28-.6-.68zM99.02 65.88a.7.7 0 0 1 .68-.68c.4 0 .68.32.68.68 0 .4-.28.68-.68.68-.36 0-.68-.28-.68-.68zm-8.315-9.794c0-.32.32-.64.68-.64.4 0 .68.32.68.64 0 .36-.28.64-.68.64-.36 0-.68-.28-.68-.64zM60.723 14.271c0-.32.32-.64.68-.64.4 0 .68.32.68.64 0 .36-.28.64-.68.64-.36 0-.68-.28-.68-.64zm10.474-.839c0-.36.28-.68.6-.68.36 0 .6.32.6.68 0 .4-.24.68-.6.68-.32 0-.6-.28-.6-.68zm4.157 7.156c0-.32.28-.64.6-.64.36 0 .6.32.6.64 0 .36-.24.64-.6.64-.32 0-.6-.28-.6-.64zm15.031 2.198c0-.36.28-.68.56-.68.32 0 .56.32.56.68 0 .4-.24.68-.56.68-.28 0-.56-.28-.56-.68zm1.12 21.987c0-.44.4-.84.839-.84.48 0 .84.4.84.84 0 .48-.36.84-.84.84-.44 0-.84-.36-.84-.84zm-22.467 73.955c0-.36.4-.68.84-.68.48 0 .84.32.84.68 0 .4-.36.68-.84.68-.44 0-.84-.28-.84-.68z\"/><path fill=\"none\" stroke=\"var(--ink-primary)\" stroke-width=\"1.92\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M4.118 70.517c.4 30.622 27.063 59.044 52.488 58.605 25.424-.88 44.613-15.55 50.01-27.983 5.836-12.433 7.915-30.622 7.115-40.856C110.813 32.74 99.14 16.75 74.955 8.755 51.209.76.76 3.878 4.118 70.517\"/><path fill=\"none\" stroke=\"var(--ink-primary)\" stroke-width=\"1.92\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M54.527 16.83C33.3 14.59 9.954 41.215 13.312 69.638c3.318 28.383 28.703 57.205 58.285 45.252 34.938-13.751 19.987-43.933 15.79-53.247-4.157-9.754 2.918-41.255-32.86-44.813\"/><path fill=\"var(--bg-surface)\" fill-opacity=\"0.85\" fill-rule=\"evenodd\" d=\"M19.428 33.22c-.84-3.118.44-6.716 3.758-7.596 2.958-1.359 6.276.44 7.116 3.558 1.239 3.118-.4 6.716-3.318 8.035-2.959.88-6.277-.879-7.556-3.997zm10.954-8.875c-.44-1.319 0-2.198 1.279-2.638.84-.48 2.079 0 2.518 1.319.4.88-.44 2.199-1.279 2.638-1.24.44-2.518 0-2.518-1.319zM16.55 40.775c-.44-.88 0-2.238 1.28-2.678.839-.48 2.078 0 2.518 1.36.4.879 0 2.238-1.28 2.677-.839.44-2.078 0-2.518-1.359z\"/>"},"macrophage":{"vb":"0 0 149.972 161.802","body":"<path fill=\"var(--ink-primary)\" fill-opacity=\"0.13\" fill-rule=\"evenodd\" d=\"M146.471 110.693c-2.318-2.838-3.957-5.677-7.315-8.515-2-1.439-.64-4.637 1.359-6.756 5.636-8.515.32-16.71.32-23.066 0-3.917-5.317-14.231-9.674-22.027-1-2.118 0-2.838.68-3.198 1.318-.72 2.318-1.439 2.677-2.478 2.32-4.637-2.678-4.637-5.996-3.918-.68 0-2.998.36-3.358-1.399-.64-4.637 1.36-11.393 1.999-15.63.68-4.997.36-9.595-1.999-11.353-1.32-.72-1.639 1.039-1 4.957.68 3.557-2.318 9.594-4.317 7.435-.68-.32-1.319-1.04-2.318-1.4-.36-.719-.36-1.078 0-1.798.32-2.838 3.638-4.957 3.997-7.795 1-4.957-1.998-3.918-3.677-1.08-1.68 2.839-1.68 7.116-4.997 8.555-3.318 1.4-5.997-2.518-8.675-3.917-5.637-2.479-3.998-4.957-3.318-8.156 1-3.557 4.677-6.755 1.679-7.475-2.679-1.08-4.677 8.875-5.997 10.993-1.319 2.159-4.996.36-12.672-1.759-7.635-1.759-15.31.72-19.628 2.12-4.677 1.078-3.998 0-5.676-.68-2-1.08-3.318-4.997-4.318-5.357-1.36-.36-2.678 1.799-1.679 3.558 1.32 1.799 3.998 3.917.68 5.676-3.358 2.159-6.676 3.558-9.994 3.558-3.318 0-6.676-4.597-8.315-5.317-1.999-.72-2.359-2.838-3.358-2.118-1.32.32-1 3.877 1.679 5.316 2.998 1.04 6.676 2.479 2.678 7.796-1.359 1.798-3.358 7.115-9.354 7.475-5.996.36-16.63-9.234-12.992.36 1 2.838 5.357 2.838 3.678 7.076-1.32 3.198-4.997 2.478-7.316 1.798-.68 4.238 4.637 3.199 2.319 7.436-2.319 3.918-9.675-1.08-10.674 3.918-1 3.917 4.357 1.758 6.356 3.557 2.319 1.76 4.637 3.518 3.318 7.436-3.678 14.551-1.319 23.066 1.68 35.498 3.317 13.872 7.315 21.307 7.994 24.506 1 3.198-1 4.957-1.998 8.155-1.36 3.198-1.68 6.036.64 7.475 2.358 1.4 1.678-5.677 1.678-8.515 0-3.198 2.319-2.158 3.998 1.04 1.679 3.198 2.678 4.997 4.317 6.036 1.36 1.08 0 4.997 0 7.835 0 2.479-3.638 7.076-2.319 8.875 1 2.119 2.32-.36 3.678-3.918 1.64-3.917 3.638-8.155 5.637-4.597 1.679 3.518 3.678 3.518 10.673 4.597 7.316.72 9.635 6.396 13.992 8.515 4.317 2.479 10.633.72 16.63-2.119 9.994-5.316 27.983-34.099 31.66-25.904 1.64 2.838 5.317 12.752 7.636 13.472 8.355 2.838.68-9.594-1.999-13.832-2.638-4.277-2.998-5.317-1.639-7.115 3.318-4.238 8.635 3.198 9.994 6.396 1.64 3.198 5.996 3.198 9.994 4.277 4.317.68 8.315 4.237 8.635 2.119.36-2.119-2.639-4.278-8.315-6.037-5.317-2.118-2.678-1.798-3.678-4.957-1-3.198-2.998-1.798-5.636-2.518-2.679-.68-8.675-7.076-6.357-9.914.68-.72 3.998-.72 7.996 3.558 2.998 2.119 4.997 6.716 9.354 5.317.64-3.558-10.354-11.354-7.356-14.911 3.358-3.558 4.358-.72 8.675.68 3.998 1.438 4.997 3.197 7.995 6.395 2.639 3.198 2.998 6.037 3.638 3.558 1-2.838.36-4.957-1.999-7.795z\"/><path fill=\"var(--ink-primary)\" fill-opacity=\"0.13\" fill-rule=\"evenodd\" d=\"M44.253 46.092c-17.67 2.519-22.706 22.426-20.667 38.777 1 7.795 2.998 17.03 6.636 24.145 3.997 7.475 11.673 11.033 18.349 15.27 8.315 6.077 16.67 12.793 27.023 7.116 11.313-6.036 15.31-20.587 21.667-30.9 3.998-6.397 10.634-11.754 3.638-18.51-4.997-4.957-14.991-3.198-21.307-5.676-2.998-1.08-7.676-2.119-9.035-6.037-2.638-5.676.68-7.115-5.317-12.432-5.996-6.036-12.672-10.674-20.987-11.753z\"/><path fill=\"var(--bg-surface)\" fill-opacity=\"0.92\" fill-rule=\"evenodd\" d=\"M48.89 26.104C29.942 32.86 6.276 62.042 17.95 102.538c-2.68-9.594-2-54.007 30.94-76.434z\"/><path fill=\"var(--ink-primary)\" fill-opacity=\"0.22\" fill-rule=\"evenodd\" d=\"M38.896 144.153c5.997 4.277 13.992 6.396 20.348 10.313 6.636 3.878 11.313.68 17.31-3.557 5.996-4.278 10.993-9.595 16.63-13.872 5.356-3.878 7.995-9.234 12.672-13.152 1.32-1.04 4.317-1.4 5.676-2.479 1.64-2.118.64-4.957 2.639-7.075 3.997-4.637 8.355.68 11.673-5.357 1.679-2.838 1-3.918 3.318-6.396 1.999-1.76 4.677-2.838 6.316-5.677 3.997-6.036 2.678-16.71 1.679-23.785-1-7.836-3.998-16.71-10.634-21.347 5.317 13.152 10.314 30.221-1 42.294-4.676 4.957-12.352 7.116-17.349 11.713-5.636 4.997-9.634 11.393-13.631 17.79-3.998 6.715-8.675 10.633-14.991 14.91-3.678 2.838-7.995 8.155-11.993 9.954-4.317 1.759-10.314-.72-14.311-1.44-4.358-.719-10.354-1.398-13.672-4.276z\"/><path fill=\"var(--ink-primary)\" fill-opacity=\"0.45\" fill-rule=\"evenodd\" d=\"M27.543 87.907c3.038 14.231 2.359 17.43 10.354 24.905 7.995 7.115 17.35 11.753 24.345 15.67 6.996 3.878 14.352-.72 18.989-6.756 4.677-6.076 8.355-17.07 14.67-24.185-5.316 5.676-12.991 20.987-23.985 24.185-11.353 3.558-14.99-1.08-23.026-6.436-10.673-7.435-18.309-14.191-21.347-27.383z\"/><path fill=\"var(--bg-surface)\" fill-opacity=\"0.92\" fill-rule=\"evenodd\" d=\"M62.562 59.604c1.36 2.159 2.678 4.997 3.358 7.116 1.679 4.997 2.319 9.634 9.674 12.112 9.315 3.198 18.31 2.839 18.31 2.839-7.996 1.079-17.67 1.758-22.987-1.44-4.997-3.557-7.356-15.99-8.355-20.627z\"/><path fill=\"none\" stroke=\"var(--ink-primary)\" stroke-width=\"1.79\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M146.511 110.693c-2.358-2.838-3.997-5.677-7.315-8.195-2.359-1.76-.68-4.957 1.319-7.076 5.636-8.515.32-16.71.32-23.066 0-3.917-5.317-14.231-9.994-22.027-.64-2.118.36-2.838 1-3.198.998-.72 1.998-1.439 2.677-2.478 2.32-4.637-2.678-4.637-5.996-3.918-.68 0-2.998.36-3.318-1.399-.68-4.637 1.32-11.393 1.999-15.63.64-4.997.32-9.595-1.999-11.353-1.36-.72-1.679 1.039-1 4.957.64 3.557-2.358 9.594-4.357 7.435-.64-.32-1.319-1.04-2.638-1.4v-1.798c.64-2.838 3.638-4.957 4.317-7.795.68-4.598-1.998-3.918-3.997-.72-1.68 2.479-1.32 6.756-4.677 8.195-3.318 1.4-5.997-2.518-8.635-3.917-5.677-2.479-3.998-4.957-3.358-8.156.68-3.557 4.357-6.396 1.679-7.475-2.679-1.08-4.677 8.875-5.997 10.993-1.678 2.159-4.996.36-12.672-1.759-7.635-1.759-15.31.72-19.948 2.12-4.357 1.078-3.678.359-5.356-.68-2-1.08-3.318-4.997-4.638-5.357-1-.36-2.358 1.799-1.359 3.558 1.36 1.799 3.678 3.917.68 6.036-3.318 1.799-6.996 3.198-9.994 3.198-3.318 0-6.676-4.597-8.675-5.317-1.639-.72-1.999-2.838-2.998-2.118-1.32.32-1 4.237 1.679 5.316 2.998 1.4 6.676 2.479 2.678 7.796-1.359 1.798-3.678 7.115-9.674 7.475-5.676.36-16.31-8.875-12.672.36 1 2.838 5.357 2.838 3.678 7.076-1.32 3.198-4.997 2.478-7.676 1.798-.32 4.238 4.997 3.199 2.679 7.436-2.319 3.918-9.675-1.08-10.994 3.918-.68 3.917 4.318 1.758 6.676 3.557 1.999 1.76 4.637 3.518 3.318 7.436-3.678 14.551-1.319 23.066 1.68 35.498 3.317 13.872 7.315 21.307 7.994 24.506.64 3.198-1 4.957-2.358 8.155-1 3.198-1.64 6.036.68 7.475 2.318 1.4 1.998-5.677 1.998-8.515 0-2.838 2.319-2.158 3.998 1.04 1.679 3.198 2.678 4.997 3.997 6.036 1.68 1.44 0 4.997 0 7.835 0 2.479-3.318 7.076-2.318 9.235 1.319 1.759 2.318-.72 3.997-4.278 1.64-3.917 3.638-8.155 5.317-4.597 1.999 3.518 3.678 3.518 10.993 4.597 7.316.72 9.315 6.396 13.992 8.875 4.317 2.119 10.633.36 16.31-2.479 10.314-5.316 28.303-34.099 31.98-25.904 1.68 2.838 5.317 12.752 7.676 13.472 8.315 2.838.64-9.235-2.359-13.832-2.638-4.277-2.638-5.317-1.319-7.115 3.318-3.918 8.315 3.198 9.994 6.396 1.32 3.198 5.996 3.198 9.994 4.277 4.317.68 8.315 4.237 8.675 2.119.32-2.119-2.679-4.278-8.355-6.037-5.317-2.118-2.639-1.798-3.638-4.957-1-2.878-2.998-1.798-5.676-2.518-2.679-.68-8.675-7.076-6.317-9.914.64-.72 3.638-.72 7.636 3.558 3.358 2.119 5.356 6.716 9.354 5.317 1-3.558-9.994-11.354-6.996-14.911 2.998-3.558 4.318-.72 8.315.68 4.318 1.438 5.317 3.197 8.315 6.395 2.679 3.198 2.998 6.037 3.678 3.558.64-2.838.32-4.957-1.999-7.795\"/><path fill=\"none\" stroke=\"var(--ink-primary)\" stroke-width=\"0.90\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M44.213 45.772C26.543 47.931 21.547 68.16 23.546 84.51c1 7.835 2.998 17.07 6.676 23.785 3.677 7.836 11.313 11.393 17.989 15.63 8.675 5.717 16.67 12.433 27.303 7.117 10.994-6.037 15.35-20.588 21.667-30.902 3.678-6.396 10.314-11.713 3.318-18.468-4.997-4.957-14.631-3.558-21.307-5.677-2.998-1.08-7.316-2.479-8.995-6.036-2.318-5.677.68-7.116-4.997-12.433-6.316-6.036-12.672-10.673-20.987-11.753\"/><path fill=\"var(--bg-surface)\" fill-opacity=\"0.92\" fill-rule=\"evenodd\" d=\"M30.262 57.765c-2.679-2.479-3.038-7.116-.68-10.314 2.678-2.838 6.996-3.198 9.674-.68 2.679 2.839 2.998 7.436.68 10.274-2.679 3.198-6.996 3.198-9.674.72zm13.991-8.595c-1.679-1.399-1.679-3.877-.32-5.277 1.32-1.799 3.638-1.799 4.997-.36 1.64 1.4 1.96 3.878.32 5.277-1.319 1.76-3.678 1.76-4.997.36zM23.945 64.201c-1.359-1.08-1.359-2.878-.36-4.317 1-1.08 2.999-1.48 3.998-.36 1.32 1.44 1.32 3.238.36 4.317-1 1.44-2.998 1.44-3.998.36z\"/>"},"bcell":{"vb":"0 0 121.701 118.186","body":"<path fill=\"var(--ink-primary)\" fill-opacity=\"0.15\" fill-rule=\"evenodd\" d=\"M33.7 13.792C13.552 22.986.6 52.368 5.796 72.916c6.596 26.624 38.817 46.212 63.002 48.69 18.669 1.8 32.78-3.398 43.694-20.547 8.635-13.752 12.352-30.302 11.513-46.852C121.686 17.79 83.749.92 53.528 7.356c-7.476 1.559-12.953 3.397-19.828 6.436z\"/><path fill=\"var(--ink-primary)\" fill-opacity=\"0.28\" fill-rule=\"evenodd\" d=\"M29.302 26.984C22.946 31.86 17.23 39.816 15.79 45.333c-1.439 5.836-3.198 15.91-1.439 22.026 1.44 5.197 6.037 10.434 10.354 12.553 4.277 2.158 9.194 3.677 12.353 7.635 3.437 3.678 4.877 8.595 8.354 12.552 8.915 9.794 21.268 11.313 33.34 9.515 21.867-2.759 37.937-24.186 33.06-47.132-1.16-5.197 1.16-7.675 1.44-12.552.599-5.197-2.879-8.875-5.757-12.553-6.596-8.235-7.196-16.19-18.669-18.668-8.355-1.52-18.109-4.278-26.744-4.598-3.757 0-7.195.92-10.953.92-4.597 0-6.596.32-10.034 3.678-3.758 3.078-9.234 6.436-11.793 8.275z\"/><path fill=\"var(--ink-primary)\" fill-opacity=\"0.08\" fill-rule=\"evenodd\" d=\"M13.472 73.795c-4.877-19.268 6.876-46.212 25.864-54.767 6.037-3.078 11.233-4.597 18.11-6.116 10.353-2.159 21.586-1.559 31.9 2.119-11.473-5.197-24.425-6.436-36.218-3.958-7.196 1.52-12.073 3.358-18.39 6.117C15.75 25.744 3.959 53.008 8.876 71.956c4.877 19.628 24.425 35.219 43.693 41.935-17.55-7.635-34.779-22.027-39.096-40.096z\"/><path fill=\"var(--ink-primary)\" fill-opacity=\"0.28\" fill-rule=\"evenodd\" d=\"M120.887 55.207c-1.16-16.55-10.074-28.783-21.867-36.139 9.194 7.676 15.83 18.39 16.67 32.46.88 15.591-2.599 30.902-10.634 43.734-10.074 15.91-23.346 20.828-40.615 18.989-10.354-.92-22.426-5.197-32.82-12.233 11.553 8.875 25.624 14.671 37.737 15.91 17.55 1.8 30.501-3.397 40.575-19.308 8.075-12.832 11.793-28.143 10.954-43.413z\"/><path fill=\"var(--ink-primary)\" fill-opacity=\"0.28\" fill-rule=\"evenodd\" d=\"M31.94 77.433c13.512 2.159 15.231 22.067 28.743 26.064 14.072 3.958 24.385 4.558 35.898-5.516 10.914-9.794 10.634-24.506 10.914-37.977 0-6.436 2.558-10.434-.6-16.87-2.278-4.877-7.155-9.794-9.754-14.391 0 4.597 2.319 9.194 2.599 14.111.56 6.716-.28 13.152-1.72 19.588-3.157 13.152-1.439 22.666-15.51 27.863-3.758 1.24-9.194 4.917-13.232 4.278-5.437-.6-7.755-7.956-11.753-11.633-6.916-5.797-18.669-3.958-24.985-5.517z\"/><path fill=\"var(--ink-primary)\" fill-opacity=\"0.08\" fill-rule=\"evenodd\" d=\"M18.349 62.562c-1.76-18.709 7.755-30.342 25.305-39.856 9.194-5.237 11.193-3.678 21.546-3.358 7.476.6 11.793.92 17.83 4.278-14.951-5.517-30.182 1.239-43.414 7.955-9.194 4.917-21.267 15.95-20.148 29.782z\"/><path fill=\"var(--ink-primary)\" fill-opacity=\"0.48\" fill-rule=\"evenodd\" d=\"M79.952 100.54c19.588-7.077 26.184-19.989 27.623-27.984-1.44 17.51-6.316 26.104-26.464 32.26-20.468 6.437-28.263-4.277-33.74-15.03 6.916 6.755 17.59 15.67 32.58 10.753z\"/><path fill=\"var(--ink-primary)\" fill-opacity=\"0.28\" fill-rule=\"evenodd\" d=\"M119.887 63.761c-.56 11.313-6.596 51.689-39.656 53.808 9.515-3.358 31.901-12.832 39.656-53.808z\"/><path fill=\"none\" stroke=\"var(--ink-primary)\" stroke-width=\"1.66\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M33.7 13.472C13.272 22.986.6 52.048 5.796 72.876c6.596 26.664 38.817 46.252 63.002 48.73 18.669 1.8 32.78-3.677 43.694-20.827 8.635-13.512 12.352-30.022 11.513-46.572C121.686 17.47 83.749.6 53.528 7.036c-7.476 1.839-12.953 3.398-19.828 6.436\"/><path fill=\"none\" stroke=\"var(--ink-primary)\" stroke-width=\"1.66\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M29.302 26.984C22.946 31.86 17.23 39.816 15.79 45.333c-1.439 5.836-3.198 15.91-1.439 22.026 1.44 5.197 6.037 10.434 10.354 12.553 4.277 2.158 9.194 3.677 12.353 7.635 3.437 3.678 4.877 8.595 8.354 12.552 8.915 9.794 21.268 11.313 33.34 9.515 21.867-2.759 37.937-24.186 33.06-47.132-1.16-5.197 1.16-7.675 1.44-12.552.599-5.197-2.879-8.875-5.757-12.553-6.596-8.235-7.196-16.19-18.669-18.668-8.355-1.52-18.109-4.278-26.744-4.598-3.757 0-7.195.92-10.953.92-4.597 0-6.596.32-10.034 3.678-3.758 3.078-9.234 6.436-11.793 8.275\"/><path fill=\"var(--bg-surface)\" fill-opacity=\"0.88\" fill-rule=\"evenodd\" d=\"M31.221 23.026c0-2.878 2.159-5.237 4.757-5.237 2.639 0 4.757 2.359 4.757 5.237 0 2.918-2.118 5.237-4.757 5.237-2.598 0-4.757-2.319-4.757-5.237zm9.514-3.918c0-.959.8-1.798 1.76-1.798.999 0 1.758.839 1.758 1.798 0 1-.76 1.8-1.759 1.8-.96 0-1.759-.8-1.759-1.8zm-12.632 7.636c0-1 .8-1.84 1.759-1.84 1 0 1.759.84 1.759 1.84 0 1.04-.76 1.839-1.76 1.839-.959 0-1.758-.8-1.758-1.84z\"/>"},"cancer":{"vb":"0 0 143.131 156.283","body":"<path fill=\"var(--ink-primary)\" fill-opacity=\"0.28\" fill-rule=\"evenodd\" d=\"M90.345 155.266c14.591.88 25.425-16.43 35.419-26.664 9.994-9.754 16.67-17.75 18.349-37.257 2.878-25.745-5.037-45.293-16.67-59.484-6.676-7.995-16.67-7.995-25.025-12.873C96.182 15.431 86.588.76 69.118 1.24 62.442 3 56.606 12.752 50.37 14.991c-11.273 4.437-21.666 2.638-28.742 10.633-9.594 10.674-14.591 35.979-16.67 46.612-4.197 15.55 11.233 23.986 17.47 38.177 5.436 11.993-.8 28.423 8.354 34.62 18.31 13.311 50.41 9.353 59.564 10.233z\"/><path fill=\"var(--ink-primary)\" fill-opacity=\"0.28\" fill-rule=\"evenodd\" d=\"M99.02 132.72c8.355-.88 12.912-9.794 18.349-24.905 3.318-6.676 7.475-19.109 4.157-27.544-2.918-7.115-5.396-9.794-13.352-14.231-2.078-1.36-12.072-11.593-17.469-13.352-8.355-1.799-9.594-.44-18.349.88-13.352-.88-26.264 8.914-27.503 19.588-.44 5.316 3.758 11.113 4.157 15.99 0 5.317-4.157 10.234-4.157 13.792-.44 6.236.84 12.872 6.236 18.229 4.997 4.437 13.752 15.11 22.946 15.11 9.155 1.76 19.588-2.678 24.985-3.557z\"/><path fill=\"var(--ink-primary)\" fill-opacity=\"0.78\" fill-rule=\"evenodd\" d=\"M93.184 125.524c8.354-.88 12.912-9.754 18.348-24.865 3.318-6.676 7.476-19.108 4.158-27.543-2.918-7.116-5.397-9.794-13.352-14.232-2.079-1.319-12.073-11.553-17.47-13.312-8.354-1.799-9.594-.44-18.348.88-13.352-.88-26.264 8.874-27.504 19.548-.44 5.317 3.758 11.113 4.158 15.99 0 5.317-4.158 10.234-4.158 13.792-.44 6.196.84 12.872 6.237 18.189 4.997 4.437 13.751 15.11 22.946 15.11 9.154 1.76 19.588-2.678 24.985-3.557z\"/><path fill=\"var(--ink-primary)\" fill-opacity=\"0.15\" fill-rule=\"evenodd\" d=\"M67.36 5.197C63.6 8.275 59.443 14.95 54.006 17.629c-6.236 2.639-13.312 3.518-19.588 5.317-13.352 3.558-16.67 17.31-21.267 29.742-3.318 9.314-9.594 23.066-3.758 32.38 8.755 13.312 20.428 21.308 20.428 39.536 0 3.518-.4 7.516-.4 11.514 7.915.879 4.158-26.624 3.758-31.062-.44-6.196-2.079-8.435-5.837-12.432-3.757-3.998-9.594-10.194-4.997-15.071 3.758-3.998 10.834-2.239 11.673-9.794.84-5.757-4.597-11.993-4.997-17.75-.84-9.753 8.315-22.186 16.23-11.552 4.198 4.917 4.198 4.917 10.434 3.997 5.437-.88 14.991 1.8 17.51-3.997 2.918-6.636-2.919-13.312-2.919-19.069.4-5.317 7.916-7.555 11.274-4.437 5.836 4.877-.44 31.061 11.673 18.189 7.475-8.435 15.39 5.796 18.748 12.432 2.479 4.438 3.318 8.875 7.915 10.194 4.598 1.36 5.837.48 9.994 3.998 5.837 5.357 11.273 10.673 10.434 19.548 3.318-12.872-4.158-28.423-10.833-38.617-5.437-7.555-11.673-12.872-20.868-15.11-3.718-.88-5.397-2.2-8.755-4.438-5.396-3.518-7.915-7.995-12.912-11.953C83.63 6.516 71.957.28 67.76 4.277z\"/><path fill=\"var(--ink-primary)\" fill-opacity=\"0.08\" fill-rule=\"evenodd\" d=\"M17.79 95.342c-3.359-3.078-6.677-5.756-8.356-8.395-3.358-4.917-2.918-7.555-2.078-13.791.839-7.076 2.478-11.513 4.997-18.19 2.078-6.635 4.157-15.95 7.515-22.186 5.836-11.073 15.43-11.073 26.704-13.312 2.478-.44 4.997-.44 7.515-1.319 2.918-1.32 6.636-5.757 8.755-8.435 4.997-5.317 5.836-7.116 12.912-5.756 2.079.44 6.676 2.198 7.915 3.557-7.915 0-14.151-.48-19.588 6.197-1.679 2.198-3.758 5.316-4.597 7.995-.84 3.078-.4 6.196-3.318 7.995-2.918 1.32-7.116-.48-10.034-.92-3.318-.879-7.076-1.319-10.833-.879-5.837.44-8.755 3.558-11.274 8.435-3.757 6.236-6.676 14.191-4.597 21.307.84 3.118 3.758 6.196.84 8.875-2.079 2.198-5.837 1.319-7.915 3.558-7.116 6.636 1.678 19.508 5.436 25.264z\"/><path fill=\"var(--ink-primary)\" fill-opacity=\"0.28\" fill-rule=\"evenodd\" d=\"M85.708 48.61c-8.315-3.557-11.233-.44-16.27 0-5.397.92-10.394.92-15.39 3.119-7.076 2.678-12.113 8.475-10.434 16.03 1.239 4.877 3.358 7.995 2.918 13.312-.4 4.437-2.479 7.995-3.318 12.432-1.28 4.917-1.28 9.794.84 13.792 1.638 3.558 4.557 6.236 7.475 8.435-4.997-7.076-4.557-9.754-.4-15.111 2.479-2.638 6.676-.44 8.755-3.558 2.478-3.078-4.598-9.314-4.997-12.432-.44-5.317 4.557-7.116 2.918-12.433-.44-2.238-2.519-5.796.4-7.115 4.157-2.24 3.757 4.877 4.597 6.676 4.157 8.434 9.554-.92 13.312-3.119 7.915-4.917 8.355 6.197 12.113 10.234 6.236 5.757 8.714-4.477 12.912-6.676 4.557-2.678 7.475-1.799 9.154 3.558.4-9.794-4.997-11.553-11.233-16.03-3.358-2.199-7.116-8.435-13.352-11.113z\"/><path fill=\"var(--ink-primary)\" fill-opacity=\"0.78\" fill-rule=\"evenodd\" d=\"M54.887 119.288c6.676 3.997 9.994 8.435 17.909 7.115 4.597-.44 8.755-2.678 12.912-3.557 3.358-.88 7.516 0 10.434-1.32 5.836-3.118 7.915-11.553 10.393-16.87 3.758-7.995 8.315-15.99 4.997-24.904-2.078 2.678.44 8.914-2.478 12.472-4.198 5.757-9.994-.48-14.191 2.639-3.318 2.678-.4 8.874-1.64 12.432-2.518 5.796-4.996 3.558-9.154 5.357-3.358 1.759-1.679 3.558-3.758 6.636-2.078 2.678-6.676 3.118-9.994 3.118-4.597.44-9.594-.88-14.151-2.679z\"/><path fill=\"var(--ink-primary)\" fill-opacity=\"0.08\" fill-rule=\"evenodd\" d=\"M44.053 61.083c-2.118 4.877.8 9.354 1.64 14.231.839 2.679 1.279 4.877.439 7.996-.84 3.557-2.079 7.995-3.358 11.553 1.68-3.079 2.519-7.116 5.037-9.755 3.318-3.997 1.24-7.555-.84-11.593-.839-1.319-1.279-2.198 0-3.997 1.24-1.32 2.08-.44 3.758-.88 3.718-.88.4-7.555 2.079-10.673 1.639-2.239 6.236-4.437 9.154-3.558 3.358 1.32 1.28 7.995 6.277 4.437 1.639-1.319 2.918-3.118 3.757-4.877 1.24-2.238 2.08-2.678 4.158-3.558 2.079-1.319 3.758-3.557 6.236-1.798-2.918-3.558-9.554-.44-13.312.48-2.918.439-8.355.439-11.273 1.318-2.519.44-8.755 3.119-10.833 4.877z\"/><path fill=\"var(--ink-primary)\" fill-opacity=\"0.28\" fill-rule=\"evenodd\" d=\"M38.257 144.672c9.594 5.317 18.349 6.197 29.142 5.757 11.673-.44 26.224 5.756 34.979-3.998 4.157-4.877 7.915-10.633 12.472-15.55 4.158-4.438 9.595-6.636 13.752-11.074 5.397-5.796 7.915-14.231 9.994-22.226 1.24-4.877 2.878-23.506-4.997-23.986.8 7.556 6.636 13.792-.44 19.988-4.557 3.998-13.711 1.36-15.79 7.556-2.519 6.676 7.875 11.113-2.079 16.43-2.518 1.319-6.276.44-8.355 2.238-2.918 2.639-1.639 5.757-2.918 8.875-4.557 12.872-22.866 14.631-33.26 11.553-7.915-2.239-11.273 0-18.349 3.518-4.157 1.799-8.315 3.558-12.472.92z\"/><path fill=\"var(--ink-primary)\" fill-opacity=\"0.78\" fill-rule=\"evenodd\" d=\"M74.075 150.469c6.676.88 15.031 2.198 21.707.44 6.636-2.24 9.554-8.915 14.591-13.792 4.997-4.877 10.834-8.875 15.83-13.752 6.676-6.676 9.994-13.791 12.473-23.146-4.997 9.355-7.915 18.669-17.47 23.586-3.357 1.759-7.515 2.199-10.433 4.877-2.519 2.239-3.318 4.877-4.997 7.555-5.437 7.556-14.192 17.31-24.185 14.232z\"/><path fill=\"none\" stroke=\"var(--ink-primary)\" stroke-width=\"1.92\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M90.345 155.266c14.591.88 25.425-16.43 35.419-26.664 9.994-9.754 16.67-17.75 18.349-37.257 2.878-25.745-5.037-45.293-16.67-59.484-6.676-7.995-16.67-7.995-25.025-12.873C96.182 15.431 86.588.76 69.118 1.24 62.442 3 56.606 12.752 50.37 14.991c-11.273 4.437-21.666 2.638-28.742 10.633-9.594 10.674-14.591 35.979-16.67 46.612-4.197 15.55 11.233 23.986 17.47 38.177 5.436 11.993-.8 28.423 8.354 34.62 18.31 13.311 50.41 9.353 59.564 10.233\"/><path fill=\"none\" stroke=\"var(--bg-surface)\" stroke-width=\"1.92\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M93.184 125.524c8.354-.88 12.912-9.754 18.348-24.865 3.318-6.676 7.476-19.108 4.158-27.543-2.918-7.116-5.397-9.794-13.352-14.232-2.079-1.319-12.073-11.553-17.47-13.312-8.354-1.799-9.594-.44-18.348.88-13.352-.88-26.264 8.874-27.504 19.548-.44 5.317 3.758 11.113 4.158 15.99 0 5.317-4.158 10.234-4.158 13.792-.44 6.196.84 12.872 6.237 18.189 4.997 4.437 13.751 15.11 22.946 15.11 9.154 1.76 19.588-2.678 24.985-3.557\"/><path fill=\"var(--bg-surface)\" fill-opacity=\"0.88\" fill-rule=\"evenodd\" d=\"M38.257 56.246c0-3.198 2.438-5.837 5.397-5.837 2.998 0 5.396 2.639 5.396 5.837 0 3.238-2.398 5.836-5.396 5.836-2.959 0-5.397-2.598-5.397-5.836zM48.73 48.01c0-2.038 1.52-3.757 3.318-3.757 1.84 0 3.318 1.72 3.318 3.758 0 2.079-1.479 3.758-3.318 3.758-1.798 0-3.318-1.68-3.318-3.758zM36.098 66.68a2.935 2.935 0 0 1 2.918-2.919 2.909 2.909 0 0 1 2.919 2.919 2.884 2.884 0 0 1-2.919 2.918 2.909 2.909 0 0 1-2.918-2.918z\"/>"},"hrs":{"vb":"0 0 143.131 156.283","body":"<path fill=\"var(--ink-primary)\" fill-opacity=\"0.28\" fill-rule=\"evenodd\" d=\"M90.345 155.266c14.591.88 25.425-16.43 35.419-26.664 9.994-9.754 16.67-17.75 18.349-37.257 2.878-25.745-5.037-45.293-16.67-59.484-6.676-7.995-16.67-7.995-25.025-12.873C96.182 15.431 86.588.76 69.118 1.24 62.442 3 56.606 12.752 50.37 14.991c-11.273 4.437-21.666 2.638-28.742 10.633-9.594 10.674-14.591 35.979-16.67 46.612-4.197 15.55 11.233 23.986 17.47 38.177 5.436 11.993-.8 28.423 8.354 34.62 18.31 13.311 50.41 9.353 59.564 10.233z\"/><path fill=\"var(--ink-primary)\" fill-opacity=\"0.28\" fill-rule=\"evenodd\" d=\"M99.02 132.72c8.355-.88 12.912-9.794 18.349-24.905 3.318-6.676 7.475-19.109 4.157-27.544-2.918-7.115-5.396-9.794-13.352-14.231-2.078-1.36-12.072-11.593-17.469-13.352-8.355-1.799-9.594-.44-18.349.88-13.352-.88-26.264 8.914-27.503 19.588-.44 5.316 3.758 11.113 4.157 15.99 0 5.317-4.157 10.234-4.157 13.792-.44 6.236.84 12.872 6.236 18.229 4.997 4.437 13.752 15.11 22.946 15.11 9.155 1.76 19.588-2.678 24.985-3.557z\"/><path fill=\"var(--ink-primary)\" fill-opacity=\"0.15\" fill-rule=\"evenodd\" d=\"M67.36 5.197C63.6 8.275 59.443 14.95 54.006 17.629c-6.236 2.639-13.312 3.518-19.588 5.317-13.352 3.558-16.67 17.31-21.267 29.742-3.318 9.314-9.594 23.066-3.758 32.38 8.755 13.312 20.428 21.308 20.428 39.536 0 3.518-.4 7.516-.4 11.514 7.915.879 4.158-26.624 3.758-31.062-.44-6.196-2.079-8.435-5.837-12.432-3.757-3.998-9.594-10.194-4.997-15.071 3.758-3.998 10.834-2.239 11.673-9.794.84-5.757-4.597-11.993-4.997-17.75-.84-9.753 8.315-22.186 16.23-11.552 4.198 4.917 4.198 4.917 10.434 3.997 5.437-.88 14.991 1.8 17.51-3.997 2.918-6.636-2.919-13.312-2.919-19.069.4-5.317 7.916-7.555 11.274-4.437 5.836 4.877-.44 31.061 11.673 18.189 7.475-8.435 15.39 5.796 18.748 12.432 2.479 4.438 3.318 8.875 7.915 10.194 4.598 1.36 5.837.48 9.994 3.998 5.837 5.357 11.273 10.673 10.434 19.548 3.318-12.872-4.158-28.423-10.833-38.617-5.437-7.555-11.673-12.872-20.868-15.11-3.718-.88-5.397-2.2-8.755-4.438-5.396-3.518-7.915-7.995-12.912-11.953C83.63 6.516 71.957.28 67.76 4.277z\"/><path fill=\"var(--ink-primary)\" fill-opacity=\"0.08\" fill-rule=\"evenodd\" d=\"M17.79 95.342c-3.359-3.078-6.677-5.756-8.356-8.395-3.358-4.917-2.918-7.555-2.078-13.791.839-7.076 2.478-11.513 4.997-18.19 2.078-6.635 4.157-15.95 7.515-22.186 5.836-11.073 15.43-11.073 26.704-13.312 2.478-.44 4.997-.44 7.515-1.319 2.918-1.32 6.636-5.757 8.755-8.435 4.997-5.317 5.836-7.116 12.912-5.756 2.079.44 6.676 2.198 7.915 3.557-7.915 0-14.151-.48-19.588 6.197-1.679 2.198-3.758 5.316-4.597 7.995-.84 3.078-.4 6.196-3.318 7.995-2.918 1.32-7.116-.48-10.034-.92-3.318-.879-7.076-1.319-10.833-.879-5.837.44-8.755 3.558-11.274 8.435-3.757 6.236-6.676 14.191-4.597 21.307.84 3.118 3.758 6.196.84 8.875-2.079 2.198-5.837 1.319-7.915 3.558-7.116 6.636 1.678 19.508 5.436 25.264z\"/><path fill=\"var(--ink-primary)\" fill-opacity=\"0.28\" fill-rule=\"evenodd\" d=\"M38.257 144.672c9.594 5.317 18.349 6.197 29.142 5.757 11.673-.44 26.224 5.756 34.979-3.998 4.157-4.877 7.915-10.633 12.472-15.55 4.158-4.438 9.595-6.636 13.752-11.074 5.397-5.796 7.915-14.231 9.994-22.226 1.24-4.877 2.878-23.506-4.997-23.986.8 7.556 6.636 13.792-.44 19.988-4.557 3.998-13.711 1.36-15.79 7.556-2.519 6.676 7.875 11.113-2.079 16.43-2.518 1.319-6.276.44-8.355 2.238-2.918 2.639-1.639 5.757-2.918 8.875-4.557 12.872-22.866 14.631-33.26 11.553-7.915-2.239-11.273 0-18.349 3.518-4.157 1.799-8.315 3.558-12.472.92z\"/><path fill=\"var(--ink-primary)\" fill-opacity=\"0.78\" fill-rule=\"evenodd\" d=\"M74.075 150.469c6.676.88 15.031 2.198 21.707.44 6.636-2.24 9.554-8.915 14.591-13.792 4.997-4.877 10.834-8.875 15.83-13.752 6.676-6.676 9.994-13.791 12.473-23.146-4.997 9.355-7.915 18.669-17.47 23.586-3.357 1.759-7.515 2.199-10.433 4.877-2.519 2.239-3.318 4.877-4.997 7.555-5.437 7.556-14.192 17.31-24.185 14.232z\"/><path fill=\"none\" stroke=\"var(--ink-primary)\" stroke-width=\"1.92\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M90.345 155.266c14.591.88 25.425-16.43 35.419-26.664 9.994-9.754 16.67-17.75 18.349-37.257 2.878-25.745-5.037-45.293-16.67-59.484-6.676-7.995-16.67-7.995-25.025-12.873C96.182 15.431 86.588.76 69.118 1.24 62.442 3 56.606 12.752 50.37 14.991c-11.273 4.437-21.666 2.638-28.742 10.633-9.594 10.674-14.591 35.979-16.67 46.612-4.197 15.55 11.233 23.986 17.47 38.177 5.436 11.993-.8 28.423 8.354 34.62 18.31 13.311 50.41 9.353 59.564 10.233\"/><ellipse cx=\"72\" cy=\"80\" rx=\"35\" ry=\"27\" transform=\"rotate(32 72 80)\" fill=\"var(--bg-surface)\" fill-opacity=\"0.34\"/><g transform=\"translate(53 64) rotate(-26)\"><path d=\"M-14 -17 C-4 -23 12 -18 15 -5 C17 5 11 11 10 17 C8 23 -4 23 -12 15 C-19 7 -21 -11 -14 -17 Z\" fill=\"var(--bg-subtle)\" stroke=\"var(--ink-primary)\" stroke-width=\"2.1\" stroke-linejoin=\"round\"/><path d=\"M-11 -13 C-3 -18 9 -14 11 -4 C13 4 8 9 7 14 C6 18 -3 18 -9 12 C-15 5 -16 -8 -11 -13 Z\" fill=\"var(--ink-primary)\" fill-opacity=\"0.16\"/><path d=\"M-14 -10 C-12 -16 -3 -19 4 -17\" fill=\"none\" stroke=\"var(--ink-primary)\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-opacity=\"0.55\"/><path d=\"M-12 13 C-6 19 3 20 8 16\" fill=\"none\" stroke=\"var(--ink-primary)\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-opacity=\"0.5\"/><ellipse cx=\"-1.5\" cy=\"-1\" rx=\"5.2\" ry=\"3.9\" fill=\"var(--ink-primary)\" stroke=\"var(--bg-surface)\" stroke-width=\"1.3\"/></g><g transform=\"translate(90 95) rotate(-20)\"><path d=\"M-14 -16 C-5 -22 12 -18 16 -4 C19 8 12 19 1 21 C-9 22 -15 14 -14 6 C-13 -1 -19 -11 -14 -16 Z\" fill=\"var(--bg-subtle)\" stroke=\"var(--ink-primary)\" stroke-width=\"2.1\" stroke-linejoin=\"round\"/><path d=\"M-11 -12 C-4 -17 9 -14 12 -3 C14 6 9 15 1 16 C-7 17 -11 11 -10 5 C-10 -1 -14 -8 -11 -12 Z\" fill=\"var(--ink-primary)\" fill-opacity=\"0.16\"/><path d=\"M-6 -18 C3 -20 11 -15 14 -7\" fill=\"none\" stroke=\"var(--ink-primary)\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-opacity=\"0.55\"/><path d=\"M-11 14 C-4 20 6 20 12 13\" fill=\"none\" stroke=\"var(--ink-primary)\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-opacity=\"0.5\"/><ellipse cx=\"1.5\" cy=\"1.5\" rx=\"5.0\" ry=\"3.8\" fill=\"var(--ink-primary)\" stroke=\"var(--bg-surface)\" stroke-width=\"1.3\"/></g><path d=\"M64 76 C70 81 73 84 78 88\" fill=\"none\" stroke=\"var(--ink-primary)\" stroke-width=\"1.35\" stroke-opacity=\"0.55\" stroke-linecap=\"round\"/>"},"antibody":{"vb":"0 0 70.072 83.452","body":"<path fill=\"var(--bg-surface)\" fill-rule=\"evenodd\" d=\"m7.675 82.11 33.62-46.292h2.159l25.144-3.478-1.159-6.995-24.985 3.478v-1.16L39.136 2.16H32.66l3.318 26.664v3.517L2.158 77.633l5.517 4.477z\"/><path fill=\"none\" stroke=\"var(--bg-surface)\" stroke-width=\"2.29\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m7.675 82.11 33.62-46.292h2.159l25.144-3.478-1.159-6.995-24.985 3.478v-1.16L39.136 2.16H32.66l3.318 26.664v3.517L2.158 77.633l5.517 4.477z\"/><path fill=\"none\" stroke=\"var(--ink-primary)\" stroke-width=\"4.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m7.675 82.11 33.66-46.292M35.978 32.3 2.158 77.633m40.296-49.97L39.176 2.16m-6.556-.001 3.358 26.624m7.516 7.035L68.598 32.3\"/><path fill=\"none\" stroke=\"var(--ink-primary)\" stroke-width=\"4.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m67.48 25.265-25.026 3.518\"/>"}};

  function buildBioDefs(keys, prefix) {
    return keys.map((k) => {
      const s = BIO_SYMBOLS[k];
      return s ? `<symbol id="${prefix}sym-${k}" viewBox="${s.vb}">${s.body}</symbol>` : '';
    }).join('');
  }

  const TRACK_ORDER = ['cart', 'tensor', 'spatial'];

  const RESEARCH_TRACKS = {
    cart: {
      roman: 'I',
      title: 'Endogenous Immune Dynamics in Cellular Immunotherapy',
      filename: 'chafamo-fig-1-car-t-remodeling.svg',
      figLabel: 'Fig. I · Graphical Abstract',
      figKicker: 'Cell 2026 · Nat Med 2025',
      caption: 'A. Intracerebroventricular bivalent EGFR/IL-13Rα2 CAR T infusion in recurrent glioblastoma with serial CSF and tumor profiling. B. Infused CAR T cells engage dual antigens and activate across patients. C. Clinical outcomes diverge in the endogenous host immune compartment: early cytotoxic CD56dim CD16+ NK expansion in responders versus clonal FOXP3+ Tregs and baseline scavenger myeloid states in non-responders. Icons adapted from Servier Medical Art (CC BY).',
      ids: ["cell-2026", "natmed-2025", "talk-sno-2025", "abs-asco-2025", "abs-cyto-2025", "abs-no-2026"],
      symbols: ['brain', 'tcellDark', 'tcell', 'nk', 'macrophage', 'cancer', 'antibody'],
      svg: `
        <svg class="ga-svg" viewBox="0 0 760 320" role="img" aria-label="Graphical abstract showing ICV bivalent EGFR/IL-13Ra2 CAR T therapy in recurrent glioblastoma, uniform CAR T activation across patients, and divergent host immunity with early cytotoxic NK expansion in responders versus clonal Tregs and baseline scavenger myeloid cells in non-responders">
          <defs>
            {{DEFS}}
            <pattern id="{{P}}ga-hatch-cart" width="5" height="5" patternTransform="rotate(-45)" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="5" stroke="var(--ink-primary)" stroke-opacity="0.2" stroke-width="1"/>
            </pattern>
            <pattern id="{{P}}ga-hatch-dense-cart" width="3.5" height="3.5" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="3.5" stroke="var(--ink-primary)" stroke-opacity="0.34" stroke-width="0.95"/>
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
          <!-- Anatomical Lateral Brain (Servier Medical Art, monochrome) -->
          <use href="#{{P}}sym-brain" x="34" y="47" width="142" height="100"/>
          <!-- Stippled rGBM tumor focus inside right parietal-occipital lobe -->
          <ellipse cx="136" cy="86" rx="15" ry="11" fill="url(#{{P}}ga-hatch-dense-cart)" stroke="var(--ink-primary)" stroke-width="1.2" stroke-dasharray="2.5 1.8"/>
          <line x1="148" y1="78" x2="170" y2="54" stroke="var(--ink-primary)" stroke-width="0.9"/>
          <text x="172" y="52.5" font-family="var(--font-mono)" font-size="7.2" font-weight="600" fill="var(--ink-primary)">rGBM</text>
          <!-- Ommaya reservoir & ICV ventricular catheter -->
          <path d="M78 46 C78 40 90 40 90 46 Z" fill="var(--ink-primary)"/>
          <line x1="84" y1="46" x2="101" y2="85" stroke="var(--bg-surface)" stroke-width="3.2" stroke-linecap="round"/>
          <line x1="84" y1="46" x2="101" y2="85" stroke="var(--ink-primary)" stroke-width="1.7" stroke-linecap="round"/>
          <circle cx="101" cy="85" r="2.3" fill="var(--ink-primary)"/>
          <text x="73" y="45.5" text-anchor="end" font-family="var(--font-mono)" font-size="7.2" fill="var(--ink-muted)">ICV</text>

          <text x="110" y="159" text-anchor="middle" font-family="var(--font-serif)" font-size="11.5" fill="var(--ink-primary)">Bivalent CAR T Infusion</text>
          <text x="110" y="172" text-anchor="middle" font-family="var(--font-mono)" font-size="7.8" fill="var(--ink-muted)">EGFR / IL-13Rα2 · Ventricular</text>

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
          <text x="26" y="280" font-family="var(--font-mono)" font-size="7.8" fill="var(--ink-primary)">scRNA-seq · paired TCR / BCR</text>
          <text x="26" y="294" font-family="var(--font-mono)" font-size="7.2" fill="var(--ink-muted)">Longitudinal CSF &amp; tumor tissue</text>

          <!-- Connector A -> B -->
          <line x1="206" y1="152" x2="228" y2="152" stroke="var(--ink-primary)" stroke-width="1.25" marker-end="url(#{{P}}ga-arrow-cart)"/>

          <!-- Zone B: Infused CAR T Compartment -->
          <text x="232" y="23" font-family="var(--font-mono)" font-size="8.2" letter-spacing="0.07em" fill="var(--ink-primary)">B · INFUSED CAR T</text>
          <rect x="232" y="32" width="174" height="274" rx="4" fill="var(--bg-surface)" stroke="var(--ink-primary)" stroke-width="1.2"/>
          <rect x="236" y="36" width="166" height="266" rx="2.5" fill="none" stroke="var(--rule-soft)" stroke-width="0.9"/>

          <!-- Dual-target CAR T & Glioma Immunological Synapse -->
          <use href="#{{P}}sym-tcellDark" x="242" y="66" width="54" height="55"/>
          <text x="269" y="133" text-anchor="middle" font-family="var(--font-mono)" font-size="7.2" font-weight="600" fill="var(--ink-primary)">CAR T</text>

          <!-- Target Glioma Cell (drawn before antigen stalks so membrane stalks anchor cleanly) -->
          <use href="#{{P}}sym-cancer" x="342" y="63" width="54" height="59"/>
          <text x="369" y="133" text-anchor="middle" font-family="var(--font-mono)" font-size="7.2" fill="var(--ink-secondary)">Glioma</text>

          <!-- Upper EGFR CAR transmembrane stalk + intracellular signaling domain + antigen stalk -->
          <line x1="286" y1="83.7" x2="306.5" y2="83.7" stroke="var(--ink-primary)" stroke-width="1.45" stroke-linecap="round"/>
          <circle cx="284.5" cy="83.7" r="2" fill="var(--bg-surface)" stroke="var(--ink-primary)" stroke-width="1.1"/>
          <g transform="translate(316,83) rotate(45)">
            <use href="#{{P}}sym-antibody" x="-8" y="-10" width="16" height="19"/>
          </g>
          <line x1="335" y1="83.5" x2="348.5" y2="83.5" stroke="var(--ink-primary)" stroke-width="1.4" stroke-linecap="round"/>
          <circle cx="332" cy="83.5" r="3.1" fill="var(--bg-surface)" stroke="var(--ink-primary)" stroke-width="1.25"/>
          <text x="319" y="66" text-anchor="middle" font-family="var(--font-mono)" font-size="6.8" fill="var(--ink-secondary)">EGFR</text>

          <!-- Lower IL-13Ra2 CAR transmembrane stalk + intracellular signaling domain + antigen stalk -->
          <line x1="284" y1="105.7" x2="306.5" y2="105.7" stroke="var(--ink-primary)" stroke-width="1.45" stroke-linecap="round"/>
          <circle cx="282.5" cy="105.7" r="2" fill="var(--bg-surface)" stroke="var(--ink-primary)" stroke-width="1.1"/>
          <g transform="translate(316,105) rotate(45)">
            <use href="#{{P}}sym-antibody" x="-8" y="-10" width="16" height="19"/>
          </g>
          <line x1="336" y1="105.5" x2="349.5" y2="105.5" stroke="var(--ink-primary)" stroke-width="1.4" stroke-linecap="round"/>
          <polygon points="329.5,105.5 336.5,102 336.5,109" fill="var(--ink-primary)"/>
          <text x="319" y="125" text-anchor="middle" font-family="var(--font-mono)" font-size="6.8" fill="var(--ink-secondary)">IL-13Rα2</text>

          <text x="319" y="153" text-anchor="middle" font-family="var(--font-serif)" font-size="11" fill="var(--ink-primary)">Dual-target engagement</text>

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

          <!-- Cytotoxic NK cells (crisp granular morphology) attacking tumor -->
          <g>
            <use href="#{{P}}sym-nk" x="459" y="68" width="42" height="47"/>
            <use href="#{{P}}sym-nk" x="477" y="106" width="29" height="32"/>
            <!-- Released lytic granules -->
            <circle cx="508" cy="91" r="1.9" fill="var(--ink-primary)"/>
            <circle cx="516" cy="96" r="1.7" fill="var(--ink-primary)"/>
            <circle cx="511" cy="104" r="1.6" fill="var(--ink-secondary)"/>
            <circle cx="521" cy="103" r="1.9" fill="var(--ink-primary)"/>
            <line x1="504" y1="99" x2="531" y2="105" stroke="var(--ink-primary)" stroke-width="1.15" marker-end="url(#{{P}}ga-arrow-cart)"/>
            <!-- Lysing target tumor cell -->
            <g opacity="0.72">
              <use href="#{{P}}sym-cancer" x="536" y="79" width="46" height="50"/>
            </g>
            <circle cx="559" cy="104" r="23" fill="none" stroke="var(--ink-primary)" stroke-width="1" stroke-dasharray="3 2.5"/>
            <circle cx="585" cy="92" r="1.8" fill="var(--ink-muted)"/>
            <circle cx="587" cy="111" r="1.5" fill="var(--ink-muted)"/>
          </g>
          <text x="460" y="152" font-family="var(--font-mono)" font-size="7.4" fill="var(--ink-secondary)">CD56<tspan dy="-2.5" font-size="5.6">dim</tspan><tspan dy="2.5">CD16</tspan><tspan dy="-2.5" font-size="5.6">+</tspan><tspan dy="2.5"> NK · PRF1 / GZMB</tspan></text>

          <!-- Mini NK kinetic plot (Responders vs Non-responders baseline) -->
          <rect x="606" y="68" width="128" height="72" rx="3" fill="var(--bg-subtle)" stroke="var(--rule-soft)" stroke-width="1"/>
          <text x="615" y="81" font-family="var(--font-serif)" font-size="9.5" fill="var(--ink-primary)">Early NK surge</text>
          <line x1="615" y1="124" x2="703" y2="124" stroke="var(--rule)" stroke-width="0.9"/>
          <path d="M617 124 L617 120 C634 118 646 89 669 87 C684 86 694 93 702 96 L702 124 Z" fill="url(#{{P}}ga-hatch-cart)"/>
          <path d="M617 120 C634 118 646 89 669 87 C684 86 694 93 702 96" fill="none" stroke="var(--ink-primary)" stroke-width="1.6"/>
          <path d="M617 120 C642 119 674 121 702 120" fill="none" stroke="var(--ink-muted)" stroke-width="1.15" stroke-dasharray="3 2"/>
          <text x="705" y="98" font-family="var(--font-mono)" font-size="5.9" font-weight="600" fill="var(--ink-primary)">Resp.</text>
          <text x="705" y="121.5" font-family="var(--font-mono)" font-size="5.8" fill="var(--ink-muted)">Non-r.</text>
          <text x="660" y="135" text-anchor="middle" font-family="var(--font-mono)" font-size="6.8" fill="var(--ink-muted)">D0 → D7 → D14</text>

          <!-- Lower Card: Non-Responders -->
          <rect x="448" y="176" width="298" height="130" rx="4" fill="var(--bg-surface)" stroke="var(--rule)" stroke-width="1.2" stroke-dasharray="4 2.5"/>
          <rect x="460" y="187" width="104" height="16" rx="2.5" fill="var(--bg-subtle)" stroke="var(--rule)" stroke-width="1"/>
          <text x="512" y="198" text-anchor="middle" font-family="var(--font-mono)" font-size="7.5" letter-spacing="0.05em" fill="var(--ink-secondary)">NON-RESPONDERS</text>
          <text x="734" y="198" text-anchor="end" font-family="var(--font-mono)" font-size="7.5" fill="var(--ink-muted)">Progression / resistance</text>

          <!-- Left sub-diagram: Clonal Treg Expansion -->
          <g>
            <path d="M482 238 L511 224 L509 256 Z" fill="none" stroke="var(--rule)" stroke-width="0.9" stroke-dasharray="2 1.5"/>
            <use href="#{{P}}sym-tcell" x="467" y="222" width="29" height="30"/>
            <use href="#{{P}}sym-tcell" x="498" y="209" width="28" height="29"/>
            <use href="#{{P}}sym-tcell" x="495" y="242" width="28" height="29"/>
            <line x1="530" y1="241" x2="554" y2="241" stroke="var(--ink-primary)" stroke-width="1.3" marker-end="url(#{{P}}ga-inhibit-cart)"/>
            <g opacity="0.62">
              <use href="#{{P}}sym-tcell" x="560" y="226" width="29" height="30"/>
            </g>
            <text x="574" y="264" text-anchor="middle" font-family="var(--font-mono)" font-size="6.4" fill="var(--ink-muted)">Teff</text>
            <text x="460" y="285" font-family="var(--font-serif)" font-size="10.2" fill="var(--ink-primary)">Clonal FOXP3<tspan dy="-3" font-size="7.2">+</tspan><tspan dy="3"> Tregs</tspan></text>
            <text x="460" y="297" font-family="var(--font-mono)" font-size="7.2" fill="var(--ink-muted)">Shared TCR expansion</text>
          </g>

          <line x1="600" y1="212" x2="600" y2="296" stroke="var(--rule-soft)" stroke-width="1"/>

          <!-- Right sub-diagram: Baseline Scavenger Myeloid (intact ruffled Servier Macrophage) -->
          <g>
            <use href="#{{P}}sym-macrophage" x="641" y="206" width="60" height="65"/>
            <text x="612" y="285" font-family="var(--font-serif)" font-size="10.2" fill="var(--ink-primary)">Scavenger myeloid</text>
            <text x="612" y="297" font-family="var(--font-mono)" font-size="7.2" fill="var(--ink-muted)">Baseline (t<tspan dy="2" font-size="5.6">0</tspan><tspan dy="-2">) niche state</tspan></text>
          </g>
        </svg>
`
    },
    tensor: {
      roman: 'II',
      title: 'Higher-Order Tensor Models for Clinical Genomics',
      filename: 'chafamo-fig-2-cziptf-scbtf.svg',
      figLabel: 'Fig. II · Graphical Abstract',
      figKicker: 'BMC Bioinf 2024 · La Mat 2025',
      caption: 'A. Single-cell cohorts form a three-way sparse count tensor (donors × cell types × genes) with excess structural and technical zeros. B. C-ZIPTF models the zero-inflated Poisson distribution directly without flattening and aggregates multiple restarts via consensus alignment (scBTF). C. Output rank-R triads link donor profiles, cell types, and gene programs with up to 2.4× higher reconstruction accuracy. Cell icons adapted from Servier Medical Art (CC BY).',
      ids: ["bmc-2024", "lamat-2025", "abs-siam-2025"],
      symbols: ['tcell', 'nk', 'bcell', 'macrophage'],
      svg: `
        <svg class="ga-svg" viewBox="0 0 760 320" role="img" aria-label="Graphical abstract showing a 3D zero-inflated single-cell count tensor of donors by cell types by genes, the C-ZIPTF zero-inflated Poisson tensor factorization model with consensus aggregation across restarts, and output rank-R donor, cell-type, and gene programs achieving up to 2.4x reconstruction accuracy">
          <defs>
            {{DEFS}}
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

          <polygon points="48,64 86,38 202,38 164,64" fill="var(--bg-subtle)" stroke="var(--ink-primary)" stroke-width="1.2" stroke-linejoin="round"/>
          <polygon points="164,64 202,38 202,148 164,174" fill="var(--bg-subtle)" stroke="var(--ink-primary)" stroke-width="1.2" stroke-linejoin="round"/>
          <rect x="48" y="64" width="116" height="110" fill="var(--bg-surface)" stroke="var(--ink-primary)" stroke-width="1.35"/>

          <!-- Front face grid (Genes K x Cell Types J) -->
          <line x1="77" y1="64" x2="77" y2="174" stroke="var(--rule-soft)" stroke-width="1"/>
          <line x1="106" y1="64" x2="106" y2="174" stroke="var(--rule-soft)" stroke-width="1"/>
          <line x1="135" y1="64" x2="135" y2="174" stroke="var(--rule-soft)" stroke-width="1"/>
          <line x1="48" y1="91.5" x2="164" y2="91.5" stroke="var(--rule-soft)" stroke-width="1"/>
          <line x1="48" y1="119" x2="164" y2="119" stroke="var(--rule-soft)" stroke-width="1"/>
          <line x1="48" y1="146.5" x2="164" y2="146.5" stroke="var(--rule-soft)" stroke-width="1"/>

          <!-- Receding Cell-Type & Gene grid lines -->
          <line x1="77" y1="64" x2="115" y2="38" stroke="var(--rule-soft)" stroke-width="0.9"/>
          <line x1="106" y1="64" x2="144" y2="38" stroke="var(--rule-soft)" stroke-width="0.9"/>
          <line x1="135" y1="64" x2="173" y2="38" stroke="var(--rule-soft)" stroke-width="0.9"/>
          <line x1="164" y1="91.5" x2="202" y2="65.5" stroke="var(--rule-soft)" stroke-width="0.9"/>
          <line x1="164" y1="119" x2="202" y2="93" stroke="var(--rule-soft)" stroke-width="0.9"/>
          <line x1="164" y1="146.5" x2="202" y2="120.5" stroke="var(--rule-soft)" stroke-width="0.9"/>

          <!-- Donor-mode (I) depth-slice planes across top & right faces -->
          <line x1="60.7" y1="55.3" x2="176.7" y2="55.3" stroke="var(--rule)" stroke-width="0.85"/>
          <line x1="176.7" y1="55.3" x2="176.7" y2="165.3" stroke="var(--rule)" stroke-width="0.85"/>
          <line x1="73.3" y1="46.7" x2="189.3" y2="46.7" stroke="var(--rule)" stroke-width="0.85"/>
          <line x1="189.3" y1="46.7" x2="189.3" y2="156.7" stroke="var(--rule)" stroke-width="0.85"/>

          <!-- Sparse non-zero count entries on receding top & right donor slices -->
          <ellipse cx="81.5" cy="51" rx="3.4" ry="1.8" transform="rotate(-12 81.5 51)" fill="var(--ink-primary)" fill-opacity="0.78"/>
          <ellipse cx="123.2" cy="42.3" rx="3.0" ry="1.6" transform="rotate(-12 123.2 42.3)" fill="var(--ink-secondary)" fill-opacity="0.62"/>
          <ellipse cx="155.8" cy="59.7" rx="3.5" ry="1.9" transform="rotate(-12 155.8 59.7)" fill="var(--ink-primary)" fill-opacity="0.82"/>
          <ellipse cx="170.3" cy="73.5" rx="1.9" ry="3.2" transform="rotate(18 170.3 73.5)" fill="var(--ink-secondary)" fill-opacity="0.66"/>
          <ellipse cx="183" cy="92.2" rx="2.2" ry="3.7" transform="rotate(18 183 92.2)" fill="var(--ink-primary)" fill-opacity="0.82"/>
          <ellipse cx="195.7" cy="111.1" rx="1.8" ry="3.0" transform="rotate(18 195.7 111.1)" fill="var(--ink-secondary)" fill-opacity="0.6"/>
          <ellipse cx="170.3" cy="155.9" rx="2.1" ry="3.4" transform="rotate(18 170.3 155.9)" fill="var(--ink-primary)" fill-opacity="0.76"/>

          <!-- Front slice counts & structural/dropout zeros -->
          <circle cx="62.5" cy="77.8" r="4.8" fill="var(--ink-primary)"/>
          <text x="91.5" y="81" text-anchor="middle" font-family="var(--font-mono)" font-size="8.8" fill="var(--ink-muted)" opacity="0.55">0</text>
          <circle cx="120.5" cy="77.8" r="3.2" fill="var(--ink-secondary)"/>
          <text x="149.5" y="81" text-anchor="middle" font-family="var(--font-mono)" font-size="8.8" fill="var(--ink-muted)" opacity="0.55">0</text>

          <text x="62.5" y="108.5" text-anchor="middle" font-family="var(--font-mono)" font-size="8.8" fill="var(--ink-muted)" opacity="0.55">0</text>
          <circle cx="91.5" cy="105.2" r="5.3" fill="var(--ink-primary)"/>
          <text x="120.5" y="108.5" text-anchor="middle" font-family="var(--font-mono)" font-size="8.8" fill="var(--ink-muted)" opacity="0.55">0</text>
          <text x="149.5" y="108.5" text-anchor="middle" font-family="var(--font-mono)" font-size="8.8" fill="var(--ink-muted)" opacity="0.55">0</text>

          <text x="62.5" y="136" text-anchor="middle" font-family="var(--font-mono)" font-size="8.8" fill="var(--ink-muted)" opacity="0.55">0</text>
          <text x="91.5" y="136" text-anchor="middle" font-family="var(--font-mono)" font-size="8.8" fill="var(--ink-muted)" opacity="0.55">0</text>
          <circle cx="120.5" cy="132.8" r="3.6" fill="var(--ink-secondary)"/>
          <circle cx="149.5" cy="132.8" r="5" fill="var(--ink-primary)"/>

          <circle cx="62.5" cy="160.2" r="3" fill="var(--ink-secondary)"/>
          <text x="91.5" y="163.5" text-anchor="middle" font-family="var(--font-mono)" font-size="8.8" fill="var(--ink-muted)" opacity="0.55">0</text>
          <circle cx="120.5" cy="160.2" r="4.6" fill="var(--ink-primary)"/>
          <text x="149.5" y="163.5" text-anchor="middle" font-family="var(--font-mono)" font-size="8.8" fill="var(--ink-muted)" opacity="0.55">0</text>

          <!-- Biological Cell-Type Icons along Cell Types (J) -->
          <use href="#{{P}}sym-tcell" x="54.5" y="177" width="16" height="16"/>
          <use href="#{{P}}sym-nk" x="83.5" y="176.5" width="16" height="17"/>
          <use href="#{{P}}sym-bcell" x="112.5" y="177" width="16" height="16"/>
          <use href="#{{P}}sym-macrophage" x="141" y="176" width="17" height="18"/>

          <!-- Isometric depth arrow for Donors (I) -->
          <line x1="41" y1="59" x2="77" y2="34.4" stroke="var(--ink-secondary)" stroke-width="1.05" marker-end="url(#{{P}}ga-arrow-tensor)"/>
          <text x="28" y="119" text-anchor="middle" transform="rotate(-90 28 119)" font-family="var(--font-mono)" font-size="8" fill="var(--ink-secondary)">Genes (K)</text>
          <text x="106" y="205" text-anchor="middle" font-family="var(--font-mono)" font-size="7.8" fill="var(--ink-secondary)">Cell Types (J)</text>
          <text x="145" y="32" text-anchor="middle" font-family="var(--font-mono)" font-size="7.8" fill="var(--ink-secondary)">Samples / Donors (I)</text>

          <!-- Zero-Inflated Histogram Inset -->
          <rect x="14" y="214" width="214" height="92" rx="4" fill="var(--bg-surface)" stroke="var(--rule)" stroke-width="1.1"/>
          <text x="25" y="229" font-family="var(--font-mono)" font-size="7.4" letter-spacing="0.05em" fill="var(--ink-primary)">ZERO-INFLATED COUNTS</text>
          <text x="218" y="229" text-anchor="end" font-family="var(--font-mono)" font-size="7" fill="var(--ink-muted)">No flattening</text>
          <line x1="28" y1="282" x2="214" y2="282" stroke="var(--rule)" stroke-width="1"/>
          <rect x="38" y="239" width="18" height="43" rx="1" fill="var(--ink-primary)"/>
          <text x="62" y="250" font-family="var(--font-serif)" font-style="italic" font-size="9.5" fill="var(--ink-primary)">π · δ<tspan dy="2.5" font-size="7">0</tspan></text>
          <rect x="84" y="265" width="14" height="17" rx="1" fill="url(#{{P}}ga-hatch-tensor)" stroke="var(--ink-primary)" stroke-width="0.9"/>
          <rect x="103" y="258" width="14" height="24" rx="1" fill="url(#{{P}}ga-hatch-tensor)" stroke="var(--ink-primary)" stroke-width="0.9"/>
          <rect x="122" y="263" width="14" height="19" rx="1" fill="url(#{{P}}ga-hatch-tensor)" stroke="var(--ink-primary)" stroke-width="0.9"/>
          <rect x="141" y="271" width="14" height="11" rx="1" fill="url(#{{P}}ga-hatch-tensor)" stroke="var(--ink-primary)" stroke-width="0.9"/>
          <rect x="160" y="276" width="14" height="6" rx="1" fill="url(#{{P}}ga-hatch-tensor)" stroke="var(--ink-primary)" stroke-width="0.9"/>
          <rect x="179" y="279" width="14" height="3" rx="1" fill="url(#{{P}}ga-hatch-tensor)" stroke="var(--ink-primary)" stroke-width="0.9"/>
          <path d="M84 267 C98 251 116 251 132 261 C150 271 170 277 196 280" fill="none" stroke="var(--ink-primary)" stroke-width="1.15" stroke-dasharray="2.5 2"/>
          <text x="158" y="255" font-family="var(--font-serif)" font-style="italic" font-size="9.5" fill="var(--ink-secondary)">Pois(λ)</text>
          <text x="47" y="295" text-anchor="middle" font-family="var(--font-mono)" font-size="7.2" fill="var(--ink-primary)">0</text>
          <text x="138" y="295" text-anchor="middle" font-family="var(--font-mono)" font-size="7.2" fill="var(--ink-muted)">1   2   3   4   5+  UMI</text>

          <line x1="228" y1="148" x2="248" y2="148" stroke="var(--ink-primary)" stroke-width="1.25" marker-end="url(#{{P}}ga-arrow-tensor)"/>

          <!-- Zone B: C-ZIPTF Model & Consensus -->
          <text x="252" y="23" font-family="var(--font-mono)" font-size="8.2" letter-spacing="0.07em" fill="var(--ink-primary)">B · PROBABILISTIC MODEL</text>

          <rect x="252" y="32" width="216" height="136" rx="4" fill="var(--bg-surface)" stroke="var(--ink-primary)" stroke-width="1.35"/>
          <rect x="252" y="32" width="216" height="24" rx="4" fill="var(--ink-primary)"/>
          <rect x="252" y="50" width="216" height="6" fill="var(--ink-primary)"/>
          <text x="264" y="47.5" font-family="var(--font-mono)" font-size="9" letter-spacing="0.06em" fill="var(--ink-inverse)">C-ZIPTF</text>
          <text x="456" y="47.5" text-anchor="end" font-family="var(--font-mono)" font-size="7.2" fill="var(--ink-inverse)" opacity="0.78">ZERO-INFLATED POISSON</text>

          <!-- Native SVG tspan subscripts (100% crisp cross-platform math typography) -->
          <text x="360" y="81" text-anchor="middle" font-family="var(--font-serif)" font-style="italic" font-size="10.8" fill="var(--ink-primary)">X<tspan dy="2.5" font-size="7.2">ijk</tspan><tspan dy="-2.5"> ~ π · δ</tspan><tspan dy="2.5" font-size="7.2">0</tspan><tspan dy="-2.5"> + (1 − π) · Pois(λ</tspan><tspan dy="2.5" font-size="7.2">ijk</tspan><tspan dy="-2.5">)</tspan></text>
          <text x="360" y="103" text-anchor="middle" font-family="var(--font-serif)" font-style="italic" font-size="10.8" fill="var(--ink-secondary)">λ<tspan dy="2.5" font-size="7.2">ijk</tspan><tspan dy="-2.5"> = Σ</tspan><tspan dy="2.5" font-size="7.2">r</tspan><tspan dy="-2.5"> a</tspan><tspan dy="2.5" font-size="7.2">ir</tspan><tspan dy="-2.5"> · b</tspan><tspan dy="2.5" font-size="7.2">jr</tspan><tspan dy="-2.5"> · c</tspan><tspan dy="2.5" font-size="7.2">kr</tspan></text>

          <line x1="266" y1="118" x2="454" y2="118" stroke="var(--rule-soft)" stroke-width="1"/>
          <text x="360" y="136" text-anchor="middle" font-family="var(--font-mono)" font-size="7.6" fill="var(--ink-primary)">Separates dropout zeros (π)</text>
          <text x="360" y="151" text-anchor="middle" font-family="var(--font-mono)" font-size="7.6" fill="var(--ink-muted)">from true expression rate (λ)</text>

          <line x1="360" y1="168" x2="360" y2="184" stroke="var(--ink-primary)" stroke-width="1.2" marker-end="url(#{{P}}ga-arrow-tensor)"/>

          <!-- Consensus Aggregation Box (Two-step K-means Cluster/Align -> Median) -->
          <rect x="252" y="188" width="216" height="118" rx="4" fill="var(--bg-surface)" stroke="var(--rule)" stroke-width="1.15"/>
          <text x="261" y="205" font-family="var(--font-mono)" font-size="7.6" letter-spacing="0.05em" fill="var(--ink-primary)">CONSENSUS AGGREGATION (scBTF)</text>

          <rect x="261" y="216" width="42" height="17" rx="2.5" fill="var(--bg-subtle)" stroke="var(--rule)" stroke-width="1"/>
          <text x="282" y="227.5" text-anchor="middle" font-family="var(--font-mono)" font-size="7" fill="var(--ink-secondary)">Run 1</text>
          <rect x="261" y="239" width="42" height="17" rx="2.5" fill="var(--bg-subtle)" stroke="var(--rule)" stroke-width="1"/>
          <text x="282" y="250.5" text-anchor="middle" font-family="var(--font-mono)" font-size="7" fill="var(--ink-secondary)">Run 2</text>
          <rect x="261" y="262" width="42" height="17" rx="2.5" fill="var(--bg-subtle)" stroke="var(--rule)" stroke-width="1" stroke-dasharray="2.5 2"/>
          <text x="282" y="273.5" text-anchor="middle" font-family="var(--font-mono)" font-size="7" fill="var(--ink-muted)">Run M</text>

          <path d="M303 224.5 C311 224.5 311 247.5 317 247.5" fill="none" stroke="var(--ink-secondary)" stroke-width="0.95"/>
          <line x1="303" y1="247.5" x2="317" y2="247.5" stroke="var(--ink-primary)" stroke-width="1.05"/>
          <path d="M303 270.5 C311 270.5 311 247.5 317 247.5" fill="none" stroke="var(--ink-secondary)" stroke-width="0.95"/>

          <rect x="317" y="229" width="44" height="37" rx="3" fill="var(--bg-subtle)" stroke="var(--ink-primary)" stroke-width="1.15"/>
          <text x="339" y="245.5" text-anchor="middle" font-family="var(--font-mono)" font-size="7.1" font-weight="600" fill="var(--ink-primary)">Align</text>
          <text x="339" y="257.5" text-anchor="middle" font-family="var(--font-mono)" font-size="6" fill="var(--ink-muted)">K-means</text>

          <line x1="361" y1="247.5" x2="372" y2="247.5" stroke="var(--ink-primary)" stroke-width="1.15" marker-end="url(#{{P}}ga-arrow-tensor)"/>

          <circle cx="386.5" cy="247.5" r="12.5" fill="var(--bg-surface)" stroke="var(--ink-primary)" stroke-width="1.25"/>
          <circle cx="386.5" cy="247.5" r="8.5" fill="url(#{{P}}ga-hatch-tensor)" stroke="var(--rule)" stroke-width="0.8"/>
          <text x="386.5" y="250.3" text-anchor="middle" font-family="var(--font-mono)" font-size="6.8" fill="var(--ink-primary)">med</text>

          <line x1="399" y1="247.5" x2="410" y2="247.5" stroke="var(--ink-primary)" stroke-width="1.15" marker-end="url(#{{P}}ga-arrow-tensor)"/>

          <rect x="412" y="224" width="48" height="47" rx="3.5" fill="var(--ink-primary)"/>
          <text x="436" y="244" text-anchor="middle" font-family="var(--font-serif)" font-size="9.6" fill="var(--ink-inverse)">Stable</text>
          <text x="436" y="258" text-anchor="middle" font-family="var(--font-mono)" font-size="7.1" fill="var(--ink-inverse)" opacity="0.85">Factors</text>

          <text x="360" y="295" text-anchor="middle" font-family="var(--font-mono)" font-size="7.1" fill="var(--ink-muted)">Clusters restarts · median-aggregates factors</text>

          <line x1="468" y1="148" x2="488" y2="148" stroke="var(--ink-primary)" stroke-width="1.25" marker-end="url(#{{P}}ga-arrow-tensor)"/>

          <!-- Zone C: Rank-R Programs & Reconstruction Benchmark -->
          <text x="492" y="23" font-family="var(--font-mono)" font-size="8.2" letter-spacing="0.07em" fill="var(--ink-primary)">C · RANK-R FACTOR PROGRAMS</text>

          <rect x="492" y="32" width="254" height="164" rx="4" fill="var(--bg-surface)" stroke="var(--ink-primary)" stroke-width="1.2"/>
          <text x="504" y="49" font-family="var(--font-serif)" font-style="italic" font-size="10.5" fill="var(--ink-secondary)">X  ≈  Σ<tspan dy="2.5" font-size="7.2">r</tspan><tspan dy="-2.5">  a</tspan><tspan dy="2.5" font-size="7.2">r</tspan><tspan dy="-2.5"> ⊗ b</tspan><tspan dy="2.5" font-size="7.2">r</tspan><tspan dy="-2.5"> ⊗ c</tspan><tspan dy="2.5" font-size="7.2">r</tspan></text>

          <g transform="translate(510,64)">
            <rect x="0" y="24" width="12" height="72" rx="1.5" fill="var(--bg-subtle)" stroke="var(--ink-primary)" stroke-width="1.1"/>
            <rect x="0" y="24" width="12" height="18" fill="var(--ink-primary)"/>
            <rect x="0" y="52" width="12" height="12" fill="var(--ink-primary)" opacity="0.5"/>
            <rect x="0" y="76" width="12" height="20" fill="var(--ink-primary)"/>
            <rect x="18" y="13" width="58" height="10" rx="1.5" fill="var(--bg-subtle)" stroke="var(--ink-primary)" stroke-width="1.1"/>
            <rect x="18" y="13" width="28" height="10" fill="var(--ink-primary)"/>
            <rect x="56" y="13" width="12" height="10" fill="var(--ink-primary)" opacity="0.45"/>
            <!-- Segmented isometric donor vector a1 -->
            <polygon points="18,8 25,3 36,3 29,8" fill="var(--ink-primary)"/>
            <polygon points="25,3 32,-2 43,-2 36,3" fill="var(--bg-subtle)"/>
            <polygon points="32,-2 39,-7 50,-7 43,-2" fill="var(--ink-primary)" opacity="0.48"/>
            <polygon points="18,8 39,-7 50,-7 29,8" fill="none" stroke="var(--ink-primary)" stroke-width="1.05" stroke-linejoin="round"/>
            <line x1="25" y1="3" x2="36" y2="3" stroke="var(--ink-primary)" stroke-width="0.7" stroke-opacity="0.45"/>
            <line x1="32" y1="-2" x2="43" y2="-2" stroke="var(--ink-primary)" stroke-width="0.7" stroke-opacity="0.45"/>
            <text x="54" y="-1" font-family="var(--font-serif)" font-style="italic" font-size="9" fill="var(--ink-primary)">a<tspan dy="2" font-size="6.5">1</tspan></text>
            <text x="80" y="21" font-family="var(--font-serif)" font-style="italic" font-size="9" fill="var(--ink-primary)">b<tspan dy="2" font-size="6.5">1</tspan></text>
            <text x="6" y="108" text-anchor="middle" font-family="var(--font-serif)" font-style="italic" font-size="9" fill="var(--ink-primary)">c<tspan dy="2" font-size="6.5">1</tspan></text>
            <text x="46" y="108" text-anchor="middle" font-family="var(--font-mono)" font-size="7.4" fill="var(--ink-muted)">r = 1</text>
          </g>

          <text x="606" y="118" text-anchor="middle" font-family="var(--font-serif)" font-size="16" fill="var(--ink-muted)">+</text>

          <g transform="translate(620,64)">
            <rect x="0" y="24" width="12" height="72" rx="1.5" fill="var(--bg-subtle)" stroke="var(--ink-primary)" stroke-width="1.1"/>
            <rect x="0" y="34" width="12" height="22" fill="url(#{{P}}ga-hatch-dense-tensor)"/>
            <rect x="0" y="68" width="12" height="16" fill="var(--ink-primary)" opacity="0.72"/>
            <rect x="18" y="13" width="58" height="10" rx="1.5" fill="var(--bg-subtle)" stroke="var(--ink-primary)" stroke-width="1.1"/>
            <rect x="36" y="13" width="26" height="10" fill="url(#{{P}}ga-hatch-dense-tensor)"/>
            <!-- Segmented isometric donor vector a2 -->
            <polygon points="18,8 25,3 36,3 29,8" fill="var(--bg-subtle)"/>
            <polygon points="25,3 32,-2 43,-2 36,3" fill="url(#{{P}}ga-hatch-dense-tensor)"/>
            <polygon points="32,-2 39,-7 50,-7 43,-2" fill="var(--ink-primary)" opacity="0.72"/>
            <polygon points="18,8 39,-7 50,-7 29,8" fill="none" stroke="var(--ink-primary)" stroke-width="1.05" stroke-linejoin="round"/>
            <line x1="25" y1="3" x2="36" y2="3" stroke="var(--ink-primary)" stroke-width="0.7" stroke-opacity="0.45"/>
            <line x1="32" y1="-2" x2="43" y2="-2" stroke="var(--ink-primary)" stroke-width="0.7" stroke-opacity="0.45"/>
            <text x="54" y="-1" font-family="var(--font-serif)" font-style="italic" font-size="9" fill="var(--ink-secondary)">a<tspan dy="2" font-size="6.5">2</tspan></text>
            <text x="80" y="21" font-family="var(--font-serif)" font-style="italic" font-size="9" fill="var(--ink-secondary)">b<tspan dy="2" font-size="6.5">2</tspan></text>
            <text x="6" y="108" text-anchor="middle" font-family="var(--font-serif)" font-style="italic" font-size="9" fill="var(--ink-secondary)">c<tspan dy="2" font-size="6.5">2</tspan></text>
            <text x="46" y="108" text-anchor="middle" font-family="var(--font-mono)" font-size="7.4" fill="var(--ink-muted)">r = 2</text>
          </g>

          <text x="723" y="118" text-anchor="middle" font-family="var(--font-serif)" font-size="13" fill="var(--ink-muted)">+ … R</text>
          <text x="619" y="187" text-anchor="middle" font-family="var(--font-mono)" font-size="7.2" fill="var(--ink-muted)">Donor profile (a) · Cell type (b) · Gene program (c)</text>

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
      title: 'Spatial Tissue Niches & Regulatory Immune Genetics',
      filename: 'chafamo-fig-3-spatial-multiome.svg',
      figLabel: 'Fig. III · Graphical Abstract',
      figKicker: 'Nature 2026 · Nat Comm 2026',
      caption: 'A. Spatial profiling of 31 cell types around binucleated Hodgkin–Reed–Sternberg (HRS) cells pinpoints paracrine IL-13 → IL4R/IL13RA1 survival signaling, validated by CRISPR screens and blocking antibodies. B. A 10M-PBMC paired snATAC/snRNA atlas across 1,108 donors links non-coding immune disease variants (cis-caQTLs) via 496k enhancer–gene loops to target gene regulation (cis-eQTLs). Cell icons adapted from Servier Medical Art (CC BY).',
      ids: ["nature-2026", "natcomm-2026", "abs-blood-2023"],
      symbols: ['hrs', 'tcellDark', 'tcell', 'bcell', 'macrophage', 'antibody'],
      svg: `
        <svg class="ga-svg" viewBox="0 0 760 320" role="img" aria-label="Two-panel graphical abstract: Panel A depicts the 31-cell-type spatial niche around a binucleated Hodgkin-Reed-Sternberg cell receiving IL-13 survival signals via IL4R/IL13RA1 validated by CRISPR and blocking antibodies; Panel B depicts a 10M-PBMC paired snATAC and snRNA multiome atlas across 1,108 donors connecting cis-caQTL chromatin peaks and 119k fine-mapped SNPs to cis-eQTL target expression via 496k enhancer-gene loops">
          <defs>
            {{DEFS}}
            <pattern id="{{P}}ga-hatch-spatial" width="5" height="5" patternTransform="rotate(-45)" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="5" stroke="var(--ink-primary)" stroke-opacity="0.2" stroke-width="1"/>
            </pattern>
            <marker id="{{P}}ga-arrow-spatial" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M1.2 1.8L8.5 5L1.2 8.2" fill="none" stroke="var(--ink-primary)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </marker>
            <marker id="{{P}}ga-inhibit-spatial" viewBox="0 0 8 12" refX="6" refY="6" markerWidth="6" markerHeight="9" orient="auto">
              <line x1="6" y1="1" x2="6" y2="11" stroke="var(--ink-primary)" stroke-width="1.8" stroke-linecap="round"/>
            </marker>
          </defs>

          <!-- Panel A: Classic Hodgkin Lymphoma Spatial Niche -->
          <text x="14" y="23" font-family="var(--font-mono)" font-size="8.2" letter-spacing="0.07em" fill="var(--ink-primary)">A · HODGKIN LYMPHOMA SPATIAL NICHE</text>
          <text x="14" y="37" font-family="var(--font-mono)" font-size="7.4" fill="var(--ink-muted)">31-cell-type spatial neighborhood · Nat Comm 2026</text>

          <rect x="14" y="46" width="214" height="202" rx="4" fill="var(--bg-surface)" stroke="var(--ink-primary)" stroke-width="1.2"/>
          <g transform="translate(121,139)">
            <circle cx="0" cy="0" r="80" fill="none" stroke="var(--rule)" stroke-width="0.9" stroke-dasharray="3.5 3"/>
            <circle cx="0" cy="0" r="49" fill="none" stroke="var(--rule-soft)" stroke-width="0.9" stroke-dasharray="2 2"/>
            <text x="0" y="-81" text-anchor="middle" font-family="var(--font-mono)" font-size="6.4" fill="var(--ink-muted)">50 μm</text>
            <text x="-38" y="-42" text-anchor="middle" font-family="var(--font-mono)" font-size="6.2" fill="var(--ink-muted)">20 μm</text>

            <line x1="0" y1="0" x2="50" y2="-40" stroke="var(--rule-soft)" stroke-width="0.9"/>
            <line x1="0" y1="0" x2="62" y2="-4" stroke="var(--rule-soft)" stroke-width="0.9"/>
            <line x1="0" y1="0" x2="-56" y2="-22" stroke="var(--rule-soft)" stroke-width="0.9"/>
            <line x1="0" y1="0" x2="-48" y2="44" stroke="var(--rule-soft)" stroke-width="0.9"/>
            <line x1="0" y1="0" x2="22" y2="60" stroke="var(--rule-soft)" stroke-width="0.9"/>
            <line x1="0" y1="0" x2="54" y2="42" stroke="var(--rule-soft)" stroke-width="0.9"/>

            <use href="#{{P}}sym-tcellDark" x="38" y="-54" width="26" height="27"/>
            <use href="#{{P}}sym-tcellDark" x="51" y="-17" width="24" height="25"/>
            <use href="#{{P}}sym-macrophage" x="-72" y="-38" width="29" height="31"/>
            <use href="#{{P}}sym-macrophage" x="8" y="45" width="28" height="30"/>
            <use href="#{{P}}sym-tcell" x="-60" y="30" width="23" height="24"/>
            <use href="#{{P}}sym-tcell" x="-24" y="-76" width="22" height="23"/>
            <use href="#{{P}}sym-bcell" x="43" y="30" width="22" height="22"/>
            <use href="#{{P}}sym-bcell" x="-74" y="4" width="21" height="21"/>
            <use href="#{{P}}sym-bcell" x="11" y="-77" width="21" height="21"/>

            <!-- Central Binucleated HRS Cell (Histopathological Reed-Sternberg morphology) -->
            <use href="#{{P}}sym-hrs" x="-30" y="-33" width="60" height="66"/>
            <path d="M-11 22 L-16 32" fill="none" stroke="var(--ink-primary)" stroke-width="0.9" stroke-linecap="round"/>
            <rect x="-29" y="32" width="26" height="11" rx="2" fill="var(--bg-surface)" stroke="var(--ink-primary)" stroke-width="0.85"/>
            <text x="-16" y="39.8" text-anchor="middle" font-family="var(--font-mono)" font-size="6.6" font-weight="600" fill="var(--ink-primary)">HRS</text>

            <path d="M21 -18 L27 -24 M25 -27 L27 -24 L30 -22" fill="none" stroke="var(--ink-primary)" stroke-width="1.45" stroke-linecap="round"/>
            <path d="M40 -34 L29 -23" fill="none" stroke="var(--ink-primary)" stroke-width="1.5" marker-end="url(#{{P}}ga-arrow-spatial)"/>
            <path d="M51 -5 L31 -4" fill="none" stroke="var(--ink-primary)" stroke-width="1.25" stroke-dasharray="2.5 1.8" marker-end="url(#{{P}}ga-arrow-spatial)"/>
          </g>

          <use href="#{{P}}sym-tcellDark" x="20" y="229" width="12" height="12"/>
          <text x="35" y="238" font-family="var(--font-mono)" font-size="6.6" fill="var(--ink-primary)">IL-13<tspan dy="-2.2" font-size="5.2">+</tspan><tspan dy="2.2"> T</tspan></text>
          <use href="#{{P}}sym-macrophage" x="80" y="228" width="13" height="14"/>
          <text x="95" y="238" font-family="var(--font-mono)" font-size="6.6" fill="var(--ink-secondary)">Mac</text>
          <use href="#{{P}}sym-tcell" x="122" y="229" width="12" height="12"/>
          <text x="136" y="238" font-family="var(--font-mono)" font-size="6.6" fill="var(--ink-secondary)">Treg</text>
          <use href="#{{P}}sym-bcell" x="166" y="229" width="12" height="12"/>
          <text x="180" y="238" font-family="var(--font-mono)" font-size="6.6" fill="var(--ink-muted)">B/Oth</text>

          <rect x="236" y="46" width="132" height="202" rx="4" fill="var(--bg-surface)" stroke="var(--rule)" stroke-width="1.15"/>

          <!-- Paracrine niche-to-pathway zoom callout (IL-13+ T -> HRS synapse to IL-13 cascade) -->
          <rect x="141" y="84.5" width="46" height="36" rx="5.5" fill="none" stroke="var(--ink-primary)" stroke-width="0.95" stroke-dasharray="2.5 1.8"/>
          <path d="M188.5 94 C214 94 218 64 269 64" fill="none" stroke="var(--bg-surface)" stroke-width="3.4"/>
          <circle cx="187" cy="94" r="1.8" fill="var(--ink-primary)"/>
          <path d="M187 94 C214 94 218 64 269 64" fill="none" stroke="var(--ink-primary)" stroke-width="1.15" stroke-dasharray="3 2" marker-end="url(#{{P}}ga-arrow-spatial)"/>

          <rect x="273" y="55" width="58" height="18" rx="2.5" fill="var(--ink-primary)"/>
          <text x="302" y="67" text-anchor="middle" font-family="var(--font-mono)" font-size="8.2" letter-spacing="0.04em" fill="var(--ink-inverse)">IL-13</text>
          <line x1="302" y1="73" x2="302" y2="98.5" stroke="var(--ink-primary)" stroke-width="1.25" marker-end="url(#{{P}}ga-arrow-spatial)"/>

          <!-- Active antibody blockade inhibiting IL-13 -> IL4R/IL13RA1 -->
          <line x1="324" y1="85.5" x2="307.5" y2="85.5" stroke="var(--ink-primary)" stroke-width="1.35" marker-end="url(#{{P}}ga-inhibit-spatial)"/>
          <use href="#{{P}}sym-antibody" x="326.5" y="79" width="11" height="13"/>
          <text x="340" y="88" font-family="var(--font-mono)" font-size="6.8" font-weight="600" fill="var(--ink-primary)">Ab</text>

          <rect x="246" y="102" width="112" height="38" rx="3.5" fill="var(--bg-subtle)" stroke="var(--ink-primary)" stroke-width="1.15"/>
          <text x="302" y="118.5" text-anchor="middle" font-family="var(--font-serif)" font-size="10.8" fill="var(--ink-primary)">IL4R / IL13RA1</text>
          <text x="302" y="132" text-anchor="middle" font-family="var(--font-mono)" font-size="6.9" fill="var(--ink-muted)">Receptor on HRS</text>

          <line x1="302" y1="140" x2="302" y2="158" stroke="var(--ink-primary)" stroke-width="1.25" marker-end="url(#{{P}}ga-arrow-spatial)"/>

          <rect x="246" y="162" width="112" height="35" rx="3.5" fill="url(#{{P}}ga-hatch-spatial)" stroke="var(--ink-primary)" stroke-width="1.1"/>
          <text x="302" y="177.5" text-anchor="middle" font-family="var(--font-serif)" font-size="10.2" fill="var(--ink-primary)">Survival axis</text>
          <text x="302" y="190" text-anchor="middle" font-family="var(--font-mono)" font-size="6.8" fill="var(--ink-secondary)">Tumor persistence</text>

          <line x1="248" y1="207" x2="356" y2="207" stroke="var(--rule-soft)" stroke-width="1"/>
          <text x="248" y="222" font-family="var(--font-mono)" font-size="7.2" fill="var(--ink-primary)">✓ CRISPR KO screen</text>
          <use href="#{{P}}sym-antibody" x="247" y="228" width="11" height="13"/>
          <text x="261" y="237.5" font-family="var(--font-mono)" font-size="7.2" fill="var(--ink-primary)">Blocking Ab (⊣)</text>

          <rect x="14" y="258" width="354" height="48" rx="4" fill="var(--bg-subtle)" stroke="var(--rule)" stroke-width="1"/>
          <text x="26" y="277" font-family="var(--font-serif)" font-size="10.8" fill="var(--ink-primary)">Targetable paracrine survival vulnerability</text>
          <text x="26" y="294" font-family="var(--font-mono)" font-size="7.3" fill="var(--ink-muted)">Spatial co-localization sustains malignant HRS niches in vivo</text>

          <line x1="380" y1="16" x2="380" y2="306" stroke="var(--rule)" stroke-width="1" stroke-dasharray="3.5 3.5"/>

          <!-- Panel B: 10M-PBMC Population Multiome Atlas -->
          <text x="394" y="23" font-family="var(--font-mono)" font-size="8.2" letter-spacing="0.07em" fill="var(--ink-primary)">B · 10M-PBMC MULTIOME ATLAS</text>
          <text x="394" y="37" font-family="var(--font-mono)" font-size="7.4" fill="var(--ink-muted)">Population immune genetics · Nature 2026</text>

          <rect x="394" y="46" width="106" height="38" rx="4" fill="var(--bg-surface)" stroke="var(--ink-primary)" stroke-width="1.15"/>
          <text x="447" y="64" text-anchor="middle" font-family="var(--font-serif)" font-size="13.5" fill="var(--ink-primary)">1,108</text>
          <text x="447" y="77" text-anchor="middle" font-family="var(--font-mono)" font-size="7" fill="var(--ink-muted)">DONORS</text>

          <rect x="508" y="46" width="124" height="38" rx="4" fill="var(--bg-surface)" stroke="var(--ink-primary)" stroke-width="1.15"/>
          <use href="#{{P}}sym-tcell" x="515" y="54" width="14" height="14"/>
          <use href="#{{P}}sym-bcell" x="524" y="63" width="13" height="13"/>
          <use href="#{{P}}sym-macrophage" x="533" y="53" width="15" height="16"/>
          <text x="588" y="64" text-anchor="middle" font-family="var(--font-serif)" font-size="13.5" fill="var(--ink-primary)">10M</text>
          <text x="588" y="77" text-anchor="middle" font-family="var(--font-mono)" font-size="7" fill="var(--ink-muted)">PBMCs</text>

          <rect x="640" y="46" width="106" height="38" rx="4" fill="var(--ink-primary)"/>
          <text x="693" y="63.5" text-anchor="middle" font-family="var(--font-mono)" font-size="8.4" fill="var(--ink-inverse)">snATAC +</text>
          <text x="693" y="76" text-anchor="middle" font-family="var(--font-mono)" font-size="8.4" fill="var(--ink-inverse)">snRNA</text>

          <rect x="394" y="94" width="352" height="154" rx="4" fill="var(--bg-surface)" stroke="var(--ink-primary)" stroke-width="1.2"/>

          <path d="M472 150 C498 103 594 103 620 155" fill="none" stroke="var(--ink-primary)" stroke-width="1.35" stroke-dasharray="3.5 2.2" marker-end="url(#{{P}}ga-arrow-spatial)"/>
          <rect x="484" y="103" width="126" height="15" rx="2.5" fill="var(--bg-surface)" stroke="var(--rule-soft)" stroke-width="0.9"/>
          <text x="547" y="113" text-anchor="middle" font-family="var(--font-mono)" font-size="7.2" fill="var(--ink-primary)">496k enhancer–gene links</text>

          <!-- Genomic locus backbone terminates cleanly after Exon 3 (before RNA mini-chart) -->
          <line x1="408" y1="191" x2="697" y2="191" stroke="var(--ink-primary)" stroke-width="1.35"/>
          <g fill="var(--bg-subtle)" stroke="var(--ink-primary)" stroke-width="1">
            <circle cx="420" cy="191" r="5"/>
            <circle cx="536" cy="191" r="5"/>
            <circle cx="556" cy="191" r="5"/>
            <circle cx="576" cy="191" r="5"/>
            <circle cx="596" cy="191" r="5"/>
          </g>
          <g fill="none" stroke="var(--ink-primary)" stroke-width="0.85">
            <path d="M415 189 Q420 194 425 189"/>
            <path d="M531 189 Q536 194 541 189"/>
            <path d="M551 189 Q556 194 561 189"/>
            <path d="M571 189 Q576 194 581 189"/>
            <path d="M591 189 Q596 194 601 189"/>
          </g>

          <!-- Left Track: Allelic snATAC Peaks + Fine-mapped causal SNP diamond -->
          <path d="M426 191 C444 191 454 148 472 148 C490 148 500 191 518 191 Z" fill="url(#{{P}}ga-hatch-spatial)" stroke="var(--ink-primary)" stroke-width="1.3"/>
          <path d="M436 191 C449 191 458 170 472 170 C486 170 495 191 508 191" fill="none" stroke="var(--ink-secondary)" stroke-width="1.15" stroke-dasharray="2.5 2"/>
          <line x1="472" y1="149" x2="472" y2="183" stroke="var(--ink-primary)" stroke-width="0.85" stroke-dasharray="1.8 1.8" stroke-opacity="0.5"/>
          <text x="436" y="148" text-anchor="end" font-family="var(--font-mono)" font-size="6.8" font-weight="600" fill="var(--ink-primary)">Alt</text>
          <text x="513" y="176" text-anchor="start" font-family="var(--font-mono)" font-size="6.6" fill="var(--ink-muted)">Ref</text>
          <polygon points="472,184 478,191 472,198 466,191" fill="var(--ink-primary)"/>
          <text x="472" y="211" text-anchor="middle" font-family="var(--font-mono)" font-size="8.2" fill="var(--ink-primary)">cis-caQTL</text>
          <text x="472" y="223" text-anchor="middle" font-family="var(--font-mono)" font-size="7" fill="var(--ink-secondary)">338k chromatin QTLs</text>
          <polygon points="427,230.5 430.2,233.7 427,236.9 423.8,233.7" fill="var(--ink-primary)"/>
          <text x="434" y="236" font-family="var(--font-mono)" font-size="6.7" fill="var(--ink-muted)">119k fine-mapped SNPs</text>

          <path d="M620 191 L620 164 L642 164" fill="none" stroke="var(--ink-primary)" stroke-width="1.35" marker-end="url(#{{P}}ga-arrow-spatial)"/>
          <rect x="624" y="185" width="18" height="12" rx="1.5" fill="var(--ink-primary)"/>
          <rect x="650" y="185" width="13" height="12" rx="1.5" fill="var(--ink-primary)"/>
          <rect x="671" y="185" width="21" height="12" rx="1.5" fill="var(--ink-primary)"/>
          <text x="658" y="211" text-anchor="middle" font-family="var(--font-mono)" font-size="8.2" fill="var(--ink-primary)">cis-eQTL</text>
          <text x="658" y="223" text-anchor="middle" font-family="var(--font-mono)" font-size="7" fill="var(--ink-secondary)">51k expression QTLs</text>
          <text x="658" y="236" text-anchor="middle" font-family="var(--font-mono)" font-size="6.7" fill="var(--ink-muted)">Cell-type allelic RNA</text>

          <!-- Matched Ref (dashed open) vs Alt (hatched dark) RNA expression bars -->
          <text x="721" y="144" text-anchor="middle" font-family="var(--font-mono)" font-size="6.6" fill="var(--ink-secondary)">RNA</text>
          <line x1="703" y1="181" x2="739" y2="181" stroke="var(--rule)" stroke-width="1"/>
          <rect x="707" y="167" width="11" height="14" rx="1" fill="var(--bg-subtle)" stroke="var(--ink-secondary)" stroke-width="1" stroke-dasharray="2.2 1.5"/>
          <rect x="723" y="150" width="11" height="31" rx="1" fill="url(#{{P}}ga-hatch-spatial)" stroke="var(--ink-primary)" stroke-width="1.2"/>
          <text x="712.5" y="190.5" text-anchor="middle" font-family="var(--font-mono)" font-size="5.8" fill="var(--ink-muted)">Ref</text>
          <text x="728.5" y="190.5" text-anchor="middle" font-family="var(--font-mono)" font-size="5.8" font-weight="600" fill="var(--ink-primary)">Alt</text>

          <rect x="394" y="258" width="352" height="48" rx="4" fill="var(--bg-subtle)" stroke="var(--rule)" stroke-width="1"/>
          <text x="406" y="277" font-family="var(--font-serif)" font-size="10.8" fill="var(--ink-primary)">Variant-to-function in immune disease</text>
          <text x="406" y="294" font-family="var(--font-mono)" font-size="7.3" fill="var(--ink-muted)">Non-coding GWAS SNP → Chromatin peak → Target gene expression</text>
        </svg>
`
    }
  };

  function getTrackSvg(key, prefix = 'inline-') {
    const track = RESEARCH_TRACKS[key];
    if (!track) return '';
    const defs = buildBioDefs(track.symbols || [], prefix);
    return track.svg.replace('{{DEFS}}', defs).replace(/\{\{P\}\}/g, prefix);
  }

  const UI_ICONS = {
    chevron: '<svg class="ui-icon ui-chevron" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6.25 8 10.25 12 6.25"/></svg>',
    expand: '<svg class="ui-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.75 2.75h3.5v3.5M6.25 13.25h-3.5v-3.5M13.25 2.75 9 7M2.75 13.25 7 9"/></svg>',
    download: '<svg class="ui-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2.75v7.5M5 7.5 8 10.5 11 7.5M3 13h10"/></svg>',
    close: '<svg class="ui-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.25 4.25 11.75 11.75M11.75 4.25 4.25 11.75"/></svg>'
  };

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
      .filter(Boolean)
      .sort((a, b) => b.year - a.year);

    const papersHtml = pubs.map((p, idx) => {
      const showYear = idx === 0 || pubs[idx - 1].year !== p.year;
      const primaryUrl = p.doi || p.pubmed || p.code;
      const titleHtml = primaryUrl
        ? `<a href="${primaryUrl}" target="_blank" rel="noopener noreferrer" data-paper-preview="${p.id}" data-preview-compact="1">${p.title}</a>`
        : `<span data-paper-preview="${p.id}" data-preview-compact="1" tabindex="0">${p.title}</span>`;
      const badgeHtml = p.badge ? `<span class="pub-badge">${p.badge}</span>` : '';
      const links = [];
      if (p.doi) links.push(`<a href="${p.doi}" target="_blank" rel="noopener noreferrer">DOI ↗</a>`);
      if (p.pubmed) links.push(`<a href="${p.pubmed}" target="_blank" rel="noopener noreferrer">PubMed ↗</a>`);
      if (p.code) links.push(`<a href="${p.code}" target="_blank" rel="noopener noreferrer">Code ↗</a>`);
      const yrCell = showYear ? `${p.year}` : `<span class="sr-only">${p.year}</span>`;

      return `
        <li class="track-paper-row">
          <span class="track-paper-yr">${yrCell}</span>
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
            <button type="button" class="ga-expand-btn" data-ga-expand="${key}" aria-label="Expand ${track.figLabel}"><span>Expand</span>${UI_ICONS.expand}</button>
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

  function toggleTrack(key) {
    const card = document.querySelector(`.track-item[data-track-card="${key}"]`);
    const btn = document.querySelector(`[data-track-toggle="${key}"]`);
    const drawer = document.getElementById(`track-drawer-${key}`);
    if (!drawer || !btn) return;

    const isOpen = openTracks.has(key);
    if (isOpen) {
      openTracks.delete(key);
      drawer.hidden = true;
      card?.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
      const lbl = btn.querySelector('.track-toggle-label');
      if (lbl) lbl.textContent = 'Graphical abstract & papers';
    } else {
      openTracks.add(key);
      if (!drawer.innerHTML) renderTrackDrawer(key);
      drawer.hidden = false;
      card?.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
      const lbl = btn.querySelector('.track-toggle-label');
      if (lbl) lbl.textContent = 'Hide details';
    }
  }

  document.querySelectorAll('[data-track-toggle]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleTrack(btn.dataset.trackToggle);
    });
  });

  document.querySelectorAll('.track-item[data-track-card]').forEach((card) => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('.track-drawer, a, button')) return;
      if (window.getSelection && window.getSelection().toString().trim()) return;
      toggleTrack(card.dataset.trackCard);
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
    }).sort((a, b) => b.year - a.year);

    const isFiltered = activeFilter !== 'all' || Boolean(term);

    if (!items.length) {
      feedEl.innerHTML = `<p class="pub-empty">No entries match the current filter. <button type="button" class="pub-action pub-clear-btn" data-reset-pub>Clear filter</button></p>`;
      return;
    }

    const allExpanded = items.length > 0 && items.every((p) => openDrawers.has(`row:${p.id}`));
    const statusText = isFiltered
      ? `Showing ${items.length} of ${PUBLICATIONS.length} entries`
      : `${items.length} entries`;

    const toggleBarHtml = `
      <div class="pub-expand-bar">
        <span class="pub-status">
          <span>${statusText}</span>
          ${isFiltered ? '<button type="button" class="pub-action pub-clear-btn" data-reset-pub>Clear</button>' : ''}
        </span>
        <button type="button" class="pub-action" data-toggle-all="${allExpanded ? 'collapse' : 'expand'}">
          ${allExpanded ? 'Collapse all' : 'Expand all'}
        </button>
      </div>
    `;

    feedEl.innerHTML = toggleBarHtml + items.map((p, idx) => {
      const isExpanded = openDrawers.has(`row:${p.id}`);
      const bibOpen = openDrawers.get(`bib:${p.id}`) === true;
      const showYear = idx === 0 || items[idx - 1].year !== p.year;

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
      const yearHtml = showYear
        ? `<span class="pub-year-tag">${p.year}</span>`
        : `<span class="pub-year-tag"><span class="sr-only">${p.year}</span></span>`;

      return `
        <article class="pub-row${showYear && idx > 0 ? ' year-group-start' : ''}${isExpanded ? ' is-open' : ''}" id="pub-${p.id}">
          <button type="button" class="pub-trigger" data-toggle-row="${p.id}" aria-expanded="${isExpanded}">
            ${yearHtml}
            <span class="pub-title-wrap">
              <span class="pub-title">${escapeHtml(p.title)}</span>
              <span class="pub-meta-inline">
                <span class="pub-venue-inline">${escapeHtml(p.venue)}</span>
                ${badgeHtml}
              </span>
            </span>
            <span class="pub-chevron" aria-hidden="true">${UI_ICONS.chevron}</span>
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
                <button type="button" class="pub-action" data-copy-link="${p.id}">Copy link</button>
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
    const resetBtn = e.target.closest('[data-reset-pub]');
    if (resetBtn) {
      activeFilter = 'all';
      query = '';
      if (searchEl) searchEl.value = '';
      filterBtns.forEach((b) => b.classList.toggle('active', b.dataset.filter === 'all'));
      renderPublications();
      searchEl?.focus();
      return;
    }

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

    const linkBtn = e.target.closest('[data-copy-link]');
    if (linkBtn) {
      const id = linkBtn.dataset.copyLink;
      if (!PUBLICATIONS.some((p) => p.id === id)) return;
      const hash = `#pub-${id}`;
      const base = window.location.origin && window.location.origin !== 'null'
        ? `${window.location.origin}${window.location.pathname}`
        : 'https://danielchafamo.github.io/';
      const fullUrl = `${base}${hash}`;
      try { history.replaceState(null, '', hash); } catch (_) {}
      const done = () => {
        linkBtn.classList.add('copied');
        linkBtn.textContent = 'Link copied ✓';
        setTimeout(() => {
          linkBtn.classList.remove('copied');
          linkBtn.textContent = 'Copy link';
        }, 1600);
      };
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(fullUrl).then(done).catch(() => {
          fallbackCopy(fullUrl);
          done();
        });
      } else {
        fallbackCopy(fullUrl);
        done();
      }
      return;
    }

    const cp = e.target.closest('[data-copy]');
    if (cp) {
      const pub = PUBLICATIONS.find((p) => p.id === cp.dataset.copy);
      if (!pub) return;
      const done = () => {
        cp.classList.add('copied');
        cp.textContent = 'Copied ✓';
        setTimeout(() => {
          cp.classList.remove('copied');
          cp.textContent = 'Copy BibTeX';
        }, 1600);
      };
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(pub.bibtex).then(done).catch(() => {
          fallbackCopy(pub.bibtex);
          done();
        });
      } else {
        fallbackCopy(pub.bibtex);
        done();
      }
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
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const spyLinks = document.querySelectorAll('.rail-nav a[href^="#"], .mobile-nav-strip a[href^="#"]');

  function setActiveSpy(id) {
    if (!id) return;
    spyLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
  }

  if ('IntersectionObserver' in window && sections.length) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSpy(entry.target.id);
          }
        });
      },
      { rootMargin: '-18% 0px -65% 0px', threshold: 0.01 }
    );
    sections.forEach((s) => obs.observe(s));
  }

  if (sections.length) {
    window.addEventListener('scroll', () => {
      if (window.scrollY <= 36) {
        setActiveSpy(sections[0].id);
      } else if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
        setActiveSpy(sections[sections.length - 1].id);
      }
    }, { passive: true });

    spyLinks.forEach((a) => {
      a.addEventListener('click', () => {
        const targetId = (a.getAttribute('href') || '').slice(1);
        if (targetId) setActiveSpy(targetId);
      });
    });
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
    eggBtns.forEach((b) => {
      const on = b.dataset.egg === activeEgg;
      b.classList.toggle('active', on);
      b.setAttribute('aria-expanded', String(on));
    });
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
            <button type="button" class="egg-close" data-egg-close aria-label="Close">${UI_ICONS.close}</button>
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
            <button type="button" class="egg-close" data-egg-close aria-label="Close">${UI_ICONS.close}</button>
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
        } else {
          const sideLabel = classic.side === 'w' ? 'White' : 'Black';
          chessMessage = `Click one of ${sideLabel}’s pieces first to move.`;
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
            <button type="button" class="ga-lb-btn" data-lb-download="${key}"><span>Download SVG</span>${UI_ICONS.download}</button>
            <button type="button" class="egg-close" data-lb-close aria-label="Close archival plate">${UI_ICONS.close}</button>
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
    const getVar = (name, fallback) => (cs.getPropertyValue(name).trim() || fallback).replace(/"/g, "'");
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
      const prevHtml = btnEl.innerHTML;
      btnEl.textContent = 'Downloaded ✓';
      setTimeout(() => { btnEl.innerHTML = prevHtml; }, 1600);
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

    if (e.key === 'Tab' && lbActiveKey && lbEl) {
      const focusable = Array.from(lbEl.querySelectorAll('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'));
      if (focusable.length) {
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && (document.activeElement === first || !lbEl.contains(document.activeElement))) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && (document.activeElement === last || !lbEl.contains(document.activeElement))) {
          e.preventDefault();
          first.focus();
        }
      }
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
      : (target.anchor.tagName === 'A' ? 'Opens external paper ↗' : 'Listed in Publications below');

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

  function applyHashDeepLink() {
    let raw = '';
    try {
      raw = decodeURIComponent(window.location.hash || '').replace(/^#/, '');
    } catch (_) {
      raw = (window.location.hash || '').replace(/^#/, '');
    }
    if (!raw) return;

    if (raw.startsWith('pub-')) {
      const pubId = raw.slice(4);
      if (!pubById.has(pubId)) return;
      if (activeFilter !== 'all' || query) {
        activeFilter = 'all';
        query = '';
        if (searchEl) searchEl.value = '';
        filterBtns.forEach((b) => b.classList.toggle('active', b.dataset.filter === 'all'));
      }
      openDrawers.set(`row:${pubId}`, true);
      renderPublications();
      requestAnimationFrame(() => {
        document.getElementById(`pub-${pubId}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
      return;
    }

    if (raw.startsWith('track-')) {
      const trackKey = raw.slice(6);
      if (!RESEARCH_TRACKS[trackKey]) return;
      if (!openTracks.has(trackKey)) {
        toggleTrack(trackKey);
      }
      requestAnimationFrame(() => {
        document.getElementById(`track-${trackKey}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }

  applyHashDeepLink();
  window.addEventListener('hashchange', applyHashDeepLink);
})();
