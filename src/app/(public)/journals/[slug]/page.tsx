import { notFound } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import JournalNav from './JournalNav'
import ArticleCard from './ArticleCard'
import { FileText, ExternalLink, BookMarked } from 'lucide-react'
import { createStaticClient } from '@/lib/supabase/static'
import { connection } from 'next/server'
import JournalSearchClient from './JournalSearchClient'

export async function generateStaticParams() {
  const sb = createStaticClient()
  const { data } = await sb.from('journals').select('slug').eq('active', true)
  return (data ?? []).map(j => ({ slug: j.slug }))
}

export default async function JournalPage({ params }: { params: Promise<{ slug: string }> }) {
  await connection()
  const { slug } = await params
  const sb = await createClient()

  // Fetch journal
  const { data: journal } = await sb
    .from('journals')
    .select('*')
    .eq('slug', slug)
    .eq('active', true)
    .single()

  if (!journal) notFound()

  // Fetch editorial board
  const { data: board } = await sb
    .from('editorial_board')
    .select('*')
    .eq('journal_id', journal.id)
    .order('sort_order')

  // Fetch published articles
  const { data: allArticles } = await sb
    .from('articles')
    .select('*')
    .eq('journal_id', journal.id)
    .eq('status', 'published')
    .order('created_at', { ascending: false })

  const articles = allArticles ?? []

  const currentArticles = articles.filter(
    a => (a.volume === journal.current_volume && a.issue === journal.current_issue) || (a.volume === null && a.issue === null)
  )
  const archiveArticles = articles.filter(
    a => !(a.volume === journal.current_volume && a.issue === journal.current_issue)
  )

  const publicationTypes: string[] = Array.isArray(journal.publication_types)
    ? journal.publication_types
    : []

  return (
    <div className="min-h-screen bg-white">
      {/* Journal Hero */}
      <div className="text-white relative overflow-hidden" style={{ backgroundColor: journal.cover_color }}>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="w-20 h-20 rounded-2xl flex items-center justify-center shrink-0 shadow-lg"
              style={{ backgroundColor: journal.accent_color }}>
              <BookMarked className="w-10 h-10 text-white" />
            </div>
            <div className="flex-1">
              <h1 className="text-2xl sm:text-4xl font-bold tracking-tight leading-tight mb-2">
                {journal.name}
              </h1>
              <p className="text-white/70 text-sm max-w-2xl leading-relaxed">{journal.description}</p>
            </div>
            <Link
              href={`/journals/${journal.slug}/submit`}
              className="shrink-0 font-semibold px-5 py-3 rounded-lg text-sm transition-colors shadow-lg text-white"
              style={{ backgroundColor: journal.accent_color }}
            >
              Submit Manuscript
            </Link>
          </div>
        </div>
      </div>

      {/* Sub-Nav */}
      <JournalNav slug={journal.slug} accentColor={journal.accent_color} />

      {/* Search Bar */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <JournalSearchClient articles={articles} journalSlug={journal.slug} accentColor={journal.accent_color} />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-10">

            {/* Current Issue */}
            <section id="current-issue">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-xl font-bold text-[#0f2744]">
                  Current Issue — Vol. {journal.current_volume}, No. {journal.current_issue} ({journal.current_year})
                </h2>
              </div>
              {currentArticles.length === 0 ? (
                <div className="bg-gray-50 rounded-xl shadow-sm p-10 text-center">
                  <FileText className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                  <p className="text-sm text-gray-400">No articles published in this issue yet.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {currentArticles.map(article => (
                    <ArticleCard key={article.id} article={article} accentColor={journal.accent_color} journalSlug={journal.slug} />
                  ))}
                </div>
              )}
            </section>

            {/* Archives */}
            {archiveArticles.length > 0 && (
              <section id="archives">
                <h2 className="text-xl font-bold text-[#0f2744] mb-5">Archives</h2>
                <div className="space-y-4">
                  {archiveArticles.map(article => (
                    <ArticleCard key={article.id} article={article} accentColor={journal.accent_color} journalSlug={journal.slug} />
                  ))}
                </div>
              </section>
            )}

            {/* Journal Guidelines */}
            <section id="author-guidelines" className="bg-gray-50 rounded-2xl shadow-sm p-6">
              <h2 className="text-xl font-bold text-[#0f2744] mb-4">{journal.name}</h2>
              <div className="space-y-4 text-sm text-gray-600 leading-relaxed">
                
                {journal.slug === 'afrotropical-environment-and-wildlife' ? (
                  <>
                    <p>
                      {journal.name} ({journal.short_name}) publishes original articles, short communications, research notes, and commentaries. Due to the likely high volume of submissions, the journal does not currently accept review articles, but may consider them in the future as it becomes sustainable.
                    </p>

                    <h3 className="text-base font-bold text-[#0f2744] mt-6 mb-2">1. Aims and scope</h3>
                    <p>
                      The journal aims to advance scientific knowledge and understanding of the Afrotropical environment and wildlife by publishing and disseminating high-quality, original, and scientifically rigorous research. It provides an international platform for researchers, scientists, and environmental practitioners to share scientific findings, novel methods, and advances in environmental and wildlife sciences. The journal promotes interdisciplinary research on environmental processes, ecosystem functioning, environmental quality, pollution, waste management, ecological restoration, climate change, wildlife biology, and biodiversity conservation. The journal places particular importance on research that improves understanding of environmental systems, addresses emerging environmental problems, advances scientific approaches to environmental assessment and management, and contributes to the conservation and sustainable use of natural ecosystems and wildlife across the Afrotropical region.
                    </p>
                    <p>
                      The journal primarily focuses on the Afrotropical biogeographic realm, encompassing sub-Saharan Africa, Madagascar, and associated islands. However, comparative studies involving other biogeographic regions are welcome when they provide relevant insights into Afrotropical environmental and wildlife systems. Research may address terrestrial, freshwater, wetland, coastal, and marine environments, as well as atmospheric and broader environmental processes. Wildlife-related contributions may cover all taxonomic groups, including mammals, birds, reptiles, amphibians, fishes, invertebrates, and other relevant organisms, as well as plants, fungi, and microorganisms where they contribute to environmental and ecological understanding.
                    </p>
                    <p>
                      The journal welcomes taxonomic studies from the Afrotropical region. However, it does not accept manuscripts that focus solely on simple species checklists or inventories. New species descriptions are not currently considered for publication. The journal may introduce this category in the future as it develops the necessary taxonomic expertise and editorial capacity. In the meantime, manuscripts reporting taxonomic findings should identify organisms to the lowest taxonomic level reliably supported by available scientific evidence. Advanced taxonomic approaches, including comparisons with authenticated reference specimens, appropriate morphological assessments, and verifiable DNA sequences suitable for taxonomic analysis, should support such identifications. When species-level identification remains inconclusive, authors should clearly acknowledge the taxonomic uncertainty and indicate the need for additional investigation and more comprehensive taxonomic research.
                    </p>

                    <p className="font-semibold text-gray-700 mt-4">The scope includes, but is not limited to, the following areas:</p>
                    
                    <p>
                      <strong className="text-gray-900">Environmental science and management:</strong> environmental assessment, environmental monitoring, environmental quality, environmental management, environmental planning, environmental impact assessment, environmental risk assessment, environmental sustainability, environmental systems analysis, and environmental modeling. Contributions that address interactions among atmospheric, terrestrial, aquatic, and biological systems are particularly encouraged.
                    </p>

                    <p>
                      <strong className="text-gray-900">Environmental pollution and toxicology:</strong> air, water, and soil pollution; environmental contamination; environmental toxicology; ecotoxicology; chemical pollutants; heavy metals; pesticides; emerging contaminants; microplastics; pharmaceutical residues; environmental exposure assessment; pollutant bioaccumulation; biomagnification; and the effects of environmental contaminants on organisms, populations, and ecosystems.
                    </p>

                    <p>
                      <strong className="text-gray-900">Waste management and resource recovery:</strong> solid and liquid waste management; municipal and industrial waste; hazardous waste; biomedical waste; agricultural waste; wastewater treatment; waste recycling; resource recovery; waste valorization; landfill management; waste characterization; and the environmental impacts of waste disposal and treatment technologies.
                    </p>

                    <p>
                      <strong className="text-gray-900">Climate change and atmospheric sciences:</strong> Climate variability and change, atmospheric processes, meteorology, greenhouse gas emissions, air quality, climate modeling, climate-related environmental impacts, ecosystem responses to climatic changes, carbon changes, and carbon sequestration.
                    </p>

                    <p>
                      <strong className="text-gray-900">Soil science and land degradation:</strong> soil properties, soil fertility, soil microbiology, soil contamination, soil erosion, land degradation, desertification, soil conservation, land restoration, nutrient cycling, soil–plant interactions, and the effects of land-use change on soil processes and ecosystem functioning.
                    </p>

                    <p>
                      <strong className="text-gray-900">Water science and aquatic environments:</strong> hydrology, hydrogeology, water resources, water quality, aquatic ecology, freshwater systems, wetlands, rivers, lakes, groundwater, aquatic pollution, water treatment, sediment dynamics, aquatic ecosystem functioning, and freshwater conservation.
                    </p>

                    <p>
                      <strong className="text-gray-900">Environmental restoration and rehabilitation:</strong> Ecological restoration, forest restoration, landscape rehabilitation, mine-site rehabilitation, wetland restoration, degraded ecosystem recovery, natural regeneration, reforestation, revegetation, invasive species management, restoration ecology and the assessment of restoration outcomes.
                    </p>

                    <p>
                      <strong className="text-gray-900">Environmental Microbiology and Biotechnology:</strong> Environmental microorganisms, microbial ecology, biodegradation, bioremediation, microbial biotechnology, environmental biotechnology, biological treatment systems, microbial interactions, nutrient transformations and the application of biological processes in pollution control and environmental restoration.
                    </p>

                    <p>
                      <strong className="text-gray-900">Environmental modeling, geospatial science and remote sensing:</strong> Geographic information systems, remote sensing, spatial ecology, environmental modeling, geostatistics, landscape analysis, environmental mapping, species distribution modeling, spatial analysis, earth observation and the application of emerging technologies in environmental assessment and monitoring.
                    </p>

                    <p>
                      <strong className="text-gray-900">Wildlife biology and ecology:</strong> Wildlife biology, animal ecology, population dynamics, animal behavior, reproductive biology, feeding ecology, movement ecology, habitat selection, species interactions, wildlife distribution, wildlife population monitoring and ecological relationships between organisms and their environments.
                    </p>

                    <p>
                      <strong className="text-gray-900">Wildlife health and disease ecology:</strong> wildlife health assessment, wildlife pathology, veterinary ecology, wildlife epidemiology, parasitology, infectious diseases, host–pathogen interactions, zoonotic diseases, disease surveillance, emerging wildlife diseases, and the application of One Health approaches to wildlife and ecosystem health.
                    </p>

                    <p>
                      <strong className="text-gray-900">Wildlife genetics, evolution and systematics:</strong> Conservation genetics, molecular ecology, population genetics, phylogenetics, evolutionary biology, molecular identification, DNA barcoding, genetic diversity, species delimitation, systematics and the application of molecular tools in wildlife research.
                    </p>

                    <p>
                      <strong className="text-gray-900">Biodiversity science and conservation:</strong> Biodiversity assessment, species inventories, taxonomy, species identification, biogeography, biodiversity patterns, community ecology, ecosystem diversity, species distribution, threatened species, extinction risk assessment, conservation biology, habitat fragmentation, ecological connectivity, protected-area ecology and biodiversity monitoring.
                    </p>

                    <p>
                      <strong className="text-gray-900">Ecosystem ecology and functioning:</strong> ecosystem structure and dynamics, ecosystem processes, trophic interactions, food webs, productivity, nutrient cycling, ecosystem resilience, ecosystem stability, functional ecology, ecological succession, and the effects of environmental disturbances on ecosystem functioning.
                    </p>

                    <p>
                      <strong className="text-gray-900">Invasive alien species and biological interactions:</strong> invasive species ecology, biological invasions, species introductions, pest ecology, plant–animal interactions, predator–prey relationships, competition, mutualism, parasitism, and the ecological consequences of biological invasions.
                    </p>

                    <p>
                      <strong className="text-gray-900">Human-induced environmental change:</strong> Anthropogenic disturbances, industrial activities, mining impacts, agricultural intensification, urban expansion, deforestation, habitat modification, environmental degradation and the ecological consequences of changing land-use patterns.
                    </p>

                    <h3 className="text-base font-bold text-[#0f2744] mt-6 mb-2">2. General editorial provisions</h3>
                    <p>In addition to the general guidelines of the publisher, the authors will consider these general provisions for this specific journal.</p>

                    <p>
                      <strong className="text-gray-900">Scientific quality and originality:</strong> All contributions must demonstrate scientific relevance, originality of thought or evidence, methodological transparency, and appropriate engagement with the existing literature. Manuscripts should not be submitted simultaneously to another journal or contain substantial duplication of previously published work.
                    </p>

                    <p>
                      <strong className="text-gray-900">References and supporting evidence:</strong> Authors should prioritize relevant peer-reviewed scientific literature, particularly original research publications, while also recognizing authoritative environmental reports, databases, technical guidelines, and institutional publications where appropriate. All references should follow the journal's prescribed citation and referencing style.
                    </p>

                    <p>
                      <strong className="text-gray-900">Figures, tables and supplementary materials:</strong> Authors may provide appropriate photographs, maps, illustrations, graphs and tables to support their contributions. All visual materials should be scientifically informative, clearly labeled and accompanied by appropriate captions. Authors may submit supplementary datasets, analytical code, detailed protocols, and other supporting materials where they strengthen transparency and reproducibility.
                    </p>

                    <p>
                      <strong className="text-gray-900">Research ethics and compliance:</strong> Authors must demonstrate compliance with applicable research ethics requirements, animal welfare standards, environmental regulations, research permits, specimen collection requirements, and relevant national and international legislation. When research involves human participants, animals, or protected biological materials, authors must document appropriate ethical approvals and permissions.
                    </p>

                    <p>
                      <strong className="text-gray-900">Peer review and editorial assessment:</strong> Original Research Articles and Insights should undergo external peer review. Research Notes should undergo editorial assessment and, where appropriate, external peer review. Commentaries may undergo editorial assessment or external peer review, depending on their subject matter, scientific complexity, and whether they address previously published research. Authors of commentaries responding to published articles should be encouraged to maintain constructive scientific engagement.
                    </p>

                    <p>
                      <strong className="text-gray-900">Word limits:</strong> The recommended limits should be treated as general guidelines rather than absolute restrictions. Editors may consider manuscripts exceeding these limits where the additional content is scientifically justified.
                    </p>

                    <h3 className="text-base font-bold text-[#0f2744] mt-6 mb-2">3. Article types and structure</h3>
                    
                    <h4 className="text-sm font-bold text-gray-900 mt-4 mb-2">3.1. Original articles</h4>
                    <p>
                      Original Articles present novel scientific findings derived from systematic investigations addressing questions in environmental and wildlife sciences. They constitute the principal scientific contribution of the journal and should demonstrate originality, methodological rigor, reliable evidence and a meaningful contribution to existing scientific knowledge. Contributions may involve field surveys, laboratory experiments, observational studies, ecological assessments, environmental monitoring, molecular investigations, statistical analyses, modeling or other appropriate scientific approaches. Studies may address environmental pollution, waste management, environmental toxicology, climate change, soil and water sciences, ecological restoration, wildlife biology, ecosystem functioning, biodiversity and conservation.
                    </p>
                    <p>
                      Titles should be informative, specific and reflective of the study's principal subject, preferably not exceeding 20 words. An abstract of 200–250 words is required, providing a concise overview of the research background, objectives, methods, principal findings and conclusions. Abstracts should be informative rather than merely descriptive, with quantitative results included where appropriate. The abstract should be understandable independently of the main text and should not contain references. Authors should provide 4–6 keywords that complement, rather than repeat, the words used in the title.
                    </p>
                    <p>
                      Original Articles should generally follow the conventional scientific structure of Introduction, Methods, Results, Discussion and Conclusion. The Introduction should establish the scientific background, identify the knowledge gap and clearly state the research objectives or hypotheses. Materials and Methods should provide sufficient detail on the study area, sampling design, data collection procedures, laboratory analyses, analytical approaches and statistical methods to ensure reproducibility. Results should present the findings objectively, using appropriate statistical summaries, tables, figures and illustrations. The Discussion should interpret the findings in relation to existing scientific knowledge, explain their scientific significance, address relevant limitations and identify broader environmental or ecological implications. The Conclusion should summarise the principal findings and their contribution to environmental and wildlife science. The recommended length is 5,000–8,000 words, excluding the abstract, references, tables and figure captions. Authors should provide appropriate information on research permits, ethical approvals, data availability and conflicts of interest, where applicable.
                    </p>

                    <h4 className="text-sm font-bold text-gray-900 mt-4 mb-2">3.2. Insights</h4>
                    <p>
                      <strong className="text-gray-900">Description:</strong> Insights are concise scholarly contributions that highlight a particular scientific finding, observation, emerging pattern or interpretation that offers new understanding of an environmental or wildlife-related phenomenon. They aim to communicate the scientific significance of focused evidence that may otherwise receive limited attention in conventional research articles. Contributions may originate from preliminary but sufficiently substantiated observations, existing datasets, secondary analyses, unexpected findings, or the reinterpretation of previously published scientific evidence. Unlike Original Research Articles, Insights do not necessarily require an extensive investigation; however, they must provide credible scientific evidence and a clear, distinctive message. Unlike Research Notes, they should go beyond reporting an observation by explaining what the evidence reveals and why it matters scientifically.
                    </p>
                    <p>
                      Titles should be concise, informative and reflective of the central scientific message, preferably not exceeding 15 words. An abstract of 100–150 words is required, summarising the subject, principal observation or finding, its interpretation and scientific significance. The abstract should clearly communicate the central insight without presenting an extensive methodological description. Authors should provide 3–5 keywords.
                    </p>
                    <p>
                      <strong className="text-gray-900">Structure and content:</strong> Insights should begin with a brief introduction establishing the scientific issue and explaining why the subject deserves attention. The main text should present the relevant observations, findings or evidence, followed by a focused interpretation of their scientific significance and implications for existing knowledge. Where appropriate, authors should compare their findings with previously published studies, highlight emerging patterns, identify potential explanations and indicate questions that require further investigation. A short concluding section should reinforce the principal scientific message. The structure need not follow the conventional IMRAD format, but the evidence, analytical approach and interpretation must be sufficiently transparent to permit scientific evaluation. Relevant figures, photographs, maps, tables or conceptual illustrations may be included. Recommended length is 1,500–2,500 words, excluding references.
                    </p>

                    <h4 className="text-sm font-bold text-gray-900 mt-4 mb-2">3.3. Research Notes</h4>
                    <p>
                      Research Notes are brief scientific contributions that report focused observations, specific research findings, methodological developments, datasets, unusual occurrences, or other relevant information that adds to existing knowledge of Afrotropical environmental and wildlife systems. They are particularly suitable for documenting new species occurrences, geographical range extensions, unusual ecological observations, environmental measurements, noteworthy wildlife records, preliminary monitoring results, and methodological refinements. Such contributions should provide reliable, verifiable evidence and sufficient methodological information to support the reported findings. Research Notes are not intended for incomplete studies or findings lacking adequate scientific substantiation. Unlike Insights, their primary purpose is to document and communicate a specific observation, finding, or technical contribution rather than develop an extended scientific interpretation.
                    </p>
                    <p>
                      Titles should be precise, descriptive, and directly reflect the reported observation or finding, preferably not exceeding 15 words. An abstract of 100–150 words is required, briefly presenting the context, objective or purpose, methods, principal observation or finding and its significance. Authors should provide 3–5 keywords.
                    </p>
                    <p>
                      Research Notes should generally include a brief Introduction, Materials and Methods, Results and Discussion, although these sections may be combined where appropriate. The Introduction should establish the context and relevance of the observation or research contribution. Materials and Methods should briefly describe the study location, sampling procedures, identification methods, analytical techniques, and other relevant methodological information. Results should clearly document the observation or finding, supported by appropriate evidence such as photographs, maps, tables, specimen records, measurements, or analytical outputs. The Discussion should explain the relevance of the contribution, relate it to existing scientific knowledge and acknowledge any limitations or uncertainties. A concise concluding statement may be included where necessary. For taxonomic records, authors should provide appropriate identification evidence, specimen references and verifiable molecular data where applicable. New species descriptions should remain subject to the journal's separate taxonomic publication policy. Recommended length is 1,000–2,000 words, excluding references.
                    </p>

                    <h4 className="text-sm font-bold text-gray-900 mt-4 mb-2">3.4. Commentaries</h4>
                    <p>
                      Commentaries are concise scholarly contributions that provide critical discussion, informed interpretation or reasoned arguments concerning previously published research, emerging scientific developments, methodological approaches or important issues within environmental and wildlife sciences. They offer an opportunity to examine the strengths, limitations, implications, or broader significance of scientific findings and to stimulate constructive academic debate. Commentaries may address methodological concerns, interpretations of published findings, emerging environmental challenges, research priorities, scientific controversies or developments in environmental and wildlife research across the Afrotropical region. They should be evidence-informed, balanced and intellectually rigorous. Unlike Insights, which highlight new scientific understanding from particular evidence, Commentaries primarily engage critically with existing scientific work or an established scientific debate.
                    </p>
                    <p>
                      Titles should be concise, informative and reflective of the central argument or issue, preferably not exceeding 15 words. An abstract of 100–150 words is required, outlining the subject, principal argument and its scientific relevance or implications. Authors should provide 3–5 keywords. For commentaries directly addressing a previously published article, the title should clearly identify the subject of discussion and, where appropriate, reference the original article.
                    </p>
                    <p>
                      Commentaries should begin with a brief introduction identifying the scientific issue, publication or development being discussed and explaining its relevance. The main text should present a critical and logically developed argument supported by relevant scientific literature, evidence and, where appropriate, examples from Afrotropical environmental and wildlife research. Authors may discuss methodological strengths and limitations, alternative interpretations, inconsistencies in existing knowledge, implications of published findings or emerging research directions. Where a commentary responds to a previously published article, it should accurately represent the original authors' findings and arguments and maintain a constructive and balanced tone. The article should conclude by highlighting the principal message and its implications for further research or scientific understanding. A conventional IMRAD structure is not required. The recommended length is 1,000–2,000 words, excluding references.
                    </p>
                  </>
                ) : journal.slug === 'theriologica-africana' ? (
                  <>
                    <h3 className="text-base font-bold text-[#0f2744] mt-2 mb-2">Theriologica Africana: African Mammal Science</h3>

                    <h3 className="text-base font-bold text-[#0f2744] mt-6 mb-2">1. Aims and scope</h3>
                    <p>
                      Theriologica Africana (Theriol. Afr.) publishes original articles, review articles, short communications, research notes, and commentaries on mammalian ecology, physiology, anatomy, reproduction, veterinary medicine, and health sciences. Its scope includes domestic mammals of veterinary interest and other mammals in ex situ conservation from any region of Africa. The open-access journal publishes in English, with two issues per year in June and December. It currently charges no article processing or publication fees.
                    </p>
                    <p>
                      The journal does not accept manuscripts from studies that focus only on simple species checklists or inventories. We encourage checklists from newly explored or underexplored areas, but they should not be the central focus. Checklist studies are acceptable only when supported by a strong, science-grounded hypothesis, research question, or empirical investigation, with checklists included among the results. Long checklists will often fit as supplementary material. Advanced or new methods for taxonomic studies or biodiversity inventories at a site or in a region (e.g., eDNA, DNA sequencing, isotopes, karyology, specimen examination) for mammal diversity are strongly supported. Meaningful observational methods or photographic records without a strong link to ecological questions or hypotheses may fit as short communications or research notes.
                    </p>

                    <h3 className="text-base font-bold text-[#0f2744] mt-6 mb-2">2. Manuscript types and structure</h3>

                    <h4 className="text-sm font-bold text-gray-900 mt-4 mb-2">2.1. Original article</h4>
                    
                    <p><strong className="text-gray-900">Title page</strong></p>
                    <p>
                      The title of the manuscript should be no more than 20 words, excluding spaces. We prefer titles that clearly reflect the study's main conclusion, as this makes the arguments and statements more focused. For example, "Bat populations decline significantly with frequent landscape management shifts" would supersede "Bat population dynamics in habitats with frequent landscape management shifts". A question form may also convey the research question in the title, e.g., "What is behind golden mole mounds in less frequently used trails of tropical forests than in interior habitat?"
                    </p>

                    <p><strong className="text-gray-900">Abstract</strong></p>
                    <p>
                      The unstructured abstract should be 150 to 200 words and followed by 4 to 6 keywords. No more than half of the keywords can repeat terms used in the title; combined words, no more than three, are acceptable. Read more in the general publisher's guidelines.
                    </p>

                    <p><strong className="text-gray-900">Introduction</strong></p>
                    <p>
                      It should provide a short background and literature review, articulate the problem under investigation, state relevant research questions or hypotheses if applicable, and briefly state the aim of the research and/or importance of the study. A key sample of references should support this section, and the author should ensure relevance, consistency, and accuracy of literature information.
                    </p>

                    <p><strong className="text-gray-900">Methods</strong></p>
                    <p>
                      Start with the study area description. Because the focus is Africa, a country-level map is often sufficient and must include all necessary details. Include the country's location in Africa only when it is essential for understanding the study subject or relevant to the general study context. Focus on clarifying the study sites and provide key coordinates of the sampling sites or zones. If more sampling details are necessary, or if the authors choose to provide them for open data or study replication, include them as supplementary material. For more about open resources, read the publisher's general guidelines. Where DNA has been used for species identification, the authors must ensure that the DNA sequences have been registered under GenBank for future reference or have been submitted to GenBank and accepted for consideration while awaiting the accession. Research permits and ethical approvals should also be stated in this section. Refer to the publisher's general guidelines for more details. Mention the tools and software used for data analysis, and provide as many details as possible without redundancy. We encourage authors to use widely adopted quantitative analysis tools, such as R, which can perform most analyses. However, when necessary for valid reasons, authors may choose other analytic tools that do not compromise output quality and do not involve an unnecessary mixture of analysis tools within a single study. Ensure reference support where necessary, especially when the methodological tools used are formally published.
                    </p>

                    <p><strong className="text-gray-900">Results</strong></p>
                    <p>
                      There is no limit on the number of figures or tables for a publication. If the study is focused, this will come naturally, and only necessary figures or tables that do not repeat results and are closely aligned with the study's main objective should be produced. If more relevant tables or figures are produced, reviewers or editors can recommend which ones might be included in the Results section. Results presented in a table can also be presented as a figure, and vice versa. Where results overlap, minimize repetition. Comparisons between sites, treatments, cases, or subjects of study should be supported by appropriate statistical tests, especially when testing the hypothesis or research question under investigation. These results may include subsections when necessary, but we encourage authors to focus on logical flow and avoid subsections in the Results. Even if there are subsections, they will not be copy-pasted in the Discussion section indicated hereafter.
                    </p>

                    <p><strong className="text-gray-900">Discussion</strong></p>
                    <p>
                      While we discourage subsections in the Results, the opposite is true for the Discussion: it should include subsections, as each will lead to individual conclusions and recommendations, as applicable. Be sure to discuss the key results without repeating them in the Discussion. Authors should clearly indicate how the results relate to the stated hypothesis or research question and provide sufficient references to support the discussion. We encourage authors to state the study limitations and how future research can address them.
                    </p>

                    <p><strong className="text-gray-900">References</strong></p>
                    <p>
                      The references will be presented in APA style during submission. The final document will use APA-style references with only slight modifications to align with the journal's format, which the journal will apply during article production.
                    </p>

                    <p><strong className="text-gray-900">Other sections:</strong> Acknowledgments; Author contributions; Funding statement; Conflict of interest statement; Data availability statement</p>
                    <p><strong className="text-gray-900">Other considerations:</strong> Supplementary Materials (where applicable).</p>

                    <h4 className="text-sm font-bold text-gray-900 mt-4 mb-2">2.2. Review article</h4>
                    <p>
                      Review articles in Theriologica Africana must provide comprehensive, critical, and scientifically grounded syntheses of the literature on mammalian ecology, physiology, anatomy, morphology, reproduction, veterinary medicine, and health sciences. They may address wild mammals, domestic mammals of veterinary interest, and other mammalian species maintained under ex situ conservation programs, including wildlife sanctuaries and captive-breeding facilities across Africa. Titles should be informative and preferably not exceed 20 words. An abstract of 200–250 words should summarize the review's background, scope, principal themes, and major conclusions, accompanied by 5–7 keywords. The main text should generally comprise 5,000–8,000 words, excluding references, and include approximately 50–100 relevant references. Depending on the subject and review approach, manuscripts may follow a thematic structure or adopt sections similar to those of original research articles. Thematic reviews may organize the main text into logically arranged, subject-specific sections and subsections. However, they must include a clearly identified conclusion that highlights the principal scientific contributions, knowledge gaps, and future research priorities. All reviews should demonstrate critical synthesis and interpretation rather than merely summarizing previously published studies.
                    </p>

                    <h4 className="text-sm font-bold text-gray-900 mt-4 mb-2">2.3. Short communication</h4>
                    <p>
                      A short communication presents results from empirical studies that do not yield sufficient evidence to support strong statistical inferences. Such articles provide a concise presentation of significant original research findings. They report a focused investigation, preliminary but meaningful findings, or a significant discovery that contributes to existing scientific knowledge. Although shorter than a full research article, they should maintain scientific rigor, including an appropriate methodology, results, and discussion.
                    </p>
                    <p>
                      Details of a short communication include an abstract (150–200 words), a manuscript length of 2,500–3,500 words excluding references, and a maximum of four tables and/or figures combined. Examples include new observations of species distribution or range extensions, preliminary findings on wildlife population trends, or new ecological interactions or behavioral observations.
                    </p>

                    <h4 className="text-sm font-bold text-gray-900 mt-4 mb-2">2.4. Research notes</h4>
                    <p>
                      Research notes provide brief scientific observations, methods, or datasets. They are brief scientific contributions documenting a specific observation, finding, methodological development, dataset, or other useful research information. They generally address a narrowly defined subject and may not require extensive statistical analysis or a comprehensive discussion.
                    </p>
                    <p>
                      Details of a short communication include an abstract (100–150 words), a manuscript length of 1,000–2,000 words excluding references, and a maximum of two tables and/or figures combined. Examples are first records of a species in a particular locality, unusual wildlife observations, notes on species identification or taxonomic clarification, or modifications or improvements to existing field sampling methods.
                    </p>

                    <h4 className="text-sm font-bold text-gray-900 mt-4 mb-2">2.5. Commentary</h4>
                    <p>
                      To encourage scientific debate and critical reflection, RSM publishes commentaries. A commentary presents an informed perspective, critical analysis, or interpretation of a particular scientific issue, recent publication, research development, policy, or emerging challenge. It aims to stimulate scientific discussion, highlight knowledge gaps, challenge existing interpretations, or propose new directions for research, policy, and practice. Rather than presenting new empirical data, it draws on existing scientific evidence, professional expertise, and scientific reasoning to advance a particular argument or perspective.
                    </p>
                    <p>
                      Key details about a commentary include an abstract (100–150 words), 3–5 keywords, a main manuscript (1,500–2,500 words excluding references), and a maximum of two tables and/or figures combined. There are no standard guidelines for sections and subsections. Nonetheless, an abstract and conclusions are mandatory sections.
                    </p>
                  </>
                ) : journal.slug === 'issues-and-perspectives-on-african-science' ? (
                  <>
                    <h3 className="text-base font-bold text-[#0f2744] mt-2 mb-2">Issues and Perspectives on African Science</h3>

                    <h3 className="text-base font-bold text-[#0f2744] mt-6 mb-2">1. Aims and scope</h3>
                    <p>
                      Issues and Perspectives on African Science (Issues Perspect. Afr. Sci.) publishes perspectives, essays, opinions, and policy briefs on the many aspects affecting science research, practice, and education in Africa, as well as scientific advances, science-based decision-making, and development. This open-access journal publishes in English and has two issues per year, in June and December. It currently charges no article processing or publication fees.
                    </p>
                    <p>
                      All submissions should offer a meaningful intellectual contribution. Perspectives, Essays and Opinions should not simply repeat published information or replace literature reviews. Authors should support scientific claims with appropriate, credible, and preferably recent peer-reviewed literature. Where applicable, they should also incorporate relevant African studies, institutional reports, national policies, and regional frameworks. Authors should clearly distinguish established scientific evidence from personal interpretations, assumptions, or recommendations. Opinions expressed remain the responsibility of the authors and do not necessarily represent the views of the journal or its editorial board. Authors are encouraged to use accessible language and relevant tables, figures, maps, or infographics to communicate important findings.
                    </p>

                    <h3 className="text-base font-bold text-[#0f2744] mt-6 mb-2">2. Article types and structure</h3>

                    <h4 className="text-sm font-bold text-gray-900 mt-4 mb-2">2.1. Perspectives</h4>
                    <p>
                      Perspectives are scholarly contributions that provide critical interpretations, forward-looking insights, or alternative viewpoints on emerging issues, scientific developments, research trends, or established concepts relevant to African science. They should stimulate scientific debate, identify knowledge gaps, challenge prevailing assumptions, and highlight new directions for research, policy, or practice. Perspectives may draw on existing scientific literature, authors' research experience, and emerging evidence. They are not expected to present original empirical datasets.
                    </p>
                    <p>
                      Titles should be informative, engaging, and reflective of the central argument, preferably not exceeding 15 words. An abstract of 100–150 words should be included. It should summarise the central issue, the perspective advanced, and its principal scientific or practical implications. Include 4–6 keywords.
                    </p>
                    <p>
                      Perspectives should generally include an introduction outlining the subject and its relevance, followed by a critical discussion of the issue. This discussion should highlight existing knowledge, emerging developments, controversies, knowledge gaps, or alternative interpretations. It should also develop a coherent argument supported by relevant scientific literature and, where appropriate, examples from African research and practice. The article should conclude by identifying future research priorities, conceptual developments, or practical implications. A rigid section structure is not necessary, but the contribution must maintain a clear logical progression and a well-supported central argument. The recommended length is 2,000–3,500 words, excluding references.
                    </p>

                    <h4 className="text-sm font-bold text-gray-900 mt-4 mb-2">2.2. Essays</h4>
                    <p>
                      Essays are scholarly, interpretative, and analytical contributions that explore scientific, conceptual, philosophical, historical, ethical, or interdisciplinary issues relevant to African science. They allow authors to develop an extended argument, examine complex relationships between science and society, critically reflect on established ideas, or discuss broader implications of scientific knowledge. Unlike conventional research articles, Essays do not necessarily require original empirical data or a formal research methodology. However, they must demonstrate intellectual depth, coherent reasoning, and engagement with relevant scientific literature.
                    </p>
                    <p>
                      Titles should be descriptive, intellectually engaging, and representative of the central theme, preferably not exceeding 18 words. An abstract of 150–200 words should be provided. It should outline the subject, central argument, analytical approach, and principal conclusions or implications. Include 4–6 keywords.
                    </p>
                    <p>
                      Essays should begin with an introduction establishing the subject, its broader context, and the central argument or question being examined. The main body should develop a coherent, well-substantiated discussion through logically organized sections or thematic subsections. Authors may explore historical developments, theoretical perspectives, scientific evidence, interdisciplinary relationships, societal implications, ethical considerations, or institutional and policy dimensions. The discussion should demonstrate critical reflection rather than describe existing knowledge. The conclusion should synthesize the principal arguments and highlight their implications for scientific understanding, African research development, policy, or practice. Relevant figures, conceptual frameworks, and illustrations may be included where they strengthen the discussion. Recommended length is 3,000–5,000 words, excluding references.
                    </p>

                    <h4 className="text-sm font-bold text-gray-900 mt-4 mb-2">2.3. Opinions</h4>
                    <p>
                      Opinions are concise scholarly contributions that express an author's informed viewpoint, interpretation, or position on a specific scientific, institutional, policy, or societal issue relevant to African science. They aim to stimulate discussion, raise awareness, challenge existing practices, or highlight emerging concerns affecting scientific research, education, biodiversity conservation, environmental management, and sustainable development in Africa. Opinions may reflect individual or collective perspectives and should be grounded in scientific knowledge, professional experience, or credible evidence. Although they allow greater freedom of expression than conventional research articles, they must maintain academic integrity, logical reasoning, and a balanced consideration of relevant evidence.
                    </p>
                    <p>
                      Titles should be concise, thought-provoking, and clearly communicate the central subject or position, preferably not exceeding 12 words. An abstract of 100–150 words should be provided, highlighting the issue under consideration, the author's principal viewpoint, and its broader implications. Include 3–5 keywords.
                    </p>
                    <p>
                      Opinions should begin with a brief introduction presenting the issue, explaining its relevance, and establishing the author's position. The main text should develop the argument through a reasoned discussion supported by relevant scientific evidence, literature, professional experience, or documented examples. Authors may address controversial issues, institutional challenges, research priorities, scientific capacity development, conservation practices, policy implementation, or emerging concerns in African science. Arguments should be clear, logically developed, and appropriately supported, avoiding unsupported generalizations, personal attacks, or purely speculative statements. The article should conclude with a concise statement reinforcing the principal viewpoint and, where appropriate, suggesting actions, changes, or areas requiring further attention. A formal section structure is not mandatory. Recommended length is 1,000–2,000 words, excluding references.
                    </p>

                    <h4 className="text-sm font-bold text-gray-900 mt-4 mb-2">2.4. Policy briefs</h4>
                    <p>
                      Policy briefs are concise, evidence-based articles that examine policy-relevant issues and translate scientific knowledge into practical recommendations for policymakers, government institutions, conservation practitioners, and other stakeholders. They should address contemporary challenges in biodiversity conservation, environmental management, and sustainable development, particularly within African contexts. Contributions should draw on original research, existing scientific literature, policy assessments, or documented practical experiences. They should emphasize informing policy formulation, implementation, or revision.
                    </p>
                    <p>
                      The title should be concise, informative, and policy-oriented, with a maximum of 15 words. The abstract, for a maximum of 150 words, should briefly identify the policy issue, supporting evidence, and principal recommendations. 4–6 keywords will be used. The article should be 1,500–2,500 words, excluding references. References will include relevant scientific publications, policy documents, legislation, and institutional reports.
                    </p>
                    <p>
                      There are no general guidelines for policy brief titles, as each brief is context-dependent. However, the main focus should be the background policy under study, a clear understanding of the issue, and proposed strategies. First-level and second-level titles only are recommended. In general, policy briefs should address the following:
                    </p>
                    <p>
                      <strong className="text-gray-900">Policy context and problem:</strong> Introduce the issue, its significance, and relevance to African development, biodiversity, or environmental conservation.
                    </p>
                    <p>
                      <strong className="text-gray-900">Evidence and analysis:</strong> Present relevant scientific findings, policy gaps, challenges, and their implications.
                    </p>
                    <p>
                      <strong className="text-gray-900">Policy options and implications:</strong> Examine potential interventions, alternative approaches, and their anticipated outcomes.
                    </p>
                    <p>
                      <strong className="text-gray-900">Policy recommendations:</strong> Provide clear, practical, and evidence-based recommendations, identifying relevant institutions or stakeholders where appropriate.
                    </p>
                    <p>
                      <strong className="text-gray-900">Conclusion:</strong> Highlight the principal policy message and the expected benefits of implementing the recommendations.
                    </p>
                  </>
                ) : (
                  <>
                    <p>
                      For complete submission guidelines including manuscript preparation, formatting requirements, review process, and publication ethics, please visit our general guidelines page.
                    </p>
                    <Link
                      href="/author-guidelines"
                      className="inline-flex items-center gap-2 text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors text-white mt-4"
                      style={{ backgroundColor: journal.accent_color }}
                    >
                      <FileText className="w-4 h-4" /> View General Guidelines
                    </Link>
                  </>
                )}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            {/* About */}
            <div className="bg-gray-50 rounded-2xl shadow-sm p-5">
              <h3 className="font-bold text-[#0f2744] mb-3 text-sm uppercase tracking-wider">About</h3>
              <p className="text-xs text-gray-600 leading-relaxed">{journal.scope}</p>
            </div>

            {/* Quick Links */}
            <div className="bg-gray-50 rounded-2xl border border-gray-200 p-5">
              <h3 className="font-bold text-[#0f2744] mb-3 text-sm uppercase tracking-wider">Quick Links</h3>
              <div className="space-y-2">
                {[
                  { label: 'Submit Manuscript',  href: `/journals/${journal.slug}/submit` },
                  { label: 'General Guidelines',  href: `/author-guidelines` },
                  { label: 'Editorial Board',    href: `/editorial-board` },
                  { label: 'Archives',           href: `#archives` },
                ].map(link => (
                  <Link key={link.label} href={link.href}
                    className="flex items-center justify-between text-xs text-gray-600 hover:text-[#0f2744] py-1.5 border-b border-gray-100 last:border-0 transition-colors">
                    {link.label}
                    <ExternalLink className="w-3 h-3 text-gray-400" />
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
