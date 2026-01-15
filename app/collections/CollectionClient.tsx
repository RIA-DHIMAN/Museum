"use client";

import { useState } from "react";
import GridView from "./GridView";
import ListView from "./ListView";
import CollectionModal from "./CollectionModal";
import "./collections.css";

const items = [
  // ─── FIRST FLOOR ─────────────────────────────
   {
    id: "1",
    title: "THE FRAME",
    category: "FIRST FLOOR",
    name: "",
    image: "./images/item30.png",
    detail:"Crafted by skilled artisans from Jaipur, this sculpture utilises black marble to present a unique interpretation of the Constitution of India. The piece showcases the elaborately designed cover page of the Constitution, featuring a cutout of an inverted triangular shape, which symbolises both strength and vulnerability. The choice of black marble conveys both depth and resilience, qualities that are integral to the Constitution. The hollowed centre serves as a metaphorical void, drawing attention to the societal gaps that exist in realising constitutional ideals, thus prompting contemplation on the ongoing quest for justice and equality."
  },
  {
    id: "2",
    title: "EQUILIBRIUM IN STEEL - INSAAF KI DEVI",
    category: "FIRST FLOOR",
    name: "NISHANT S KUMBHATIL",
    image: "./images/item1.png",
    detail:"This sculpture is an interpretation of the traditional Lady of Justice, which seamlessly integrates machine parts and metal to create a modern form, symbolising the durability and precision needed to uphold fairness. The integration of machine parts underscores the meticulous nature of the judicial process, evoking the careful calibration involved in weighing truth and ensuring equality. This modern interpretation speaks to the evolving yet enduring ideals of justice, conveying a harmony between tradition and modernity that reflects the judiciary’s commitment to fairness in an ever-changing world."
  },
  {
    id: "3",
    title: "BHARAT",
    category: "FIRST FLOOR",
    name: "DEVAL VERMA",
    image: "./images/item2.png",
    detail:"This sculpture is a distinctive portrayal of India, crafted from repurposed materials such as discarded bearings, gears, and industrial scrap. The expansive map of India highlights the themes of inclusivity and harmony, grounded in the ideals of justice, liberty, equality, and fraternity. By utilising scrap metal — often perceived as waste — the artist also challenges the notions of beauty and value. This reflects the constitutional ethos that every individual, regardless of their background or status, holds intrinsic worth and plays a vital role in the collective identity of the nation."
  },
  {
    id: "4",
    title: "WE, THE PEOPLE OF INDIA… ",
    category: "FIRST FLOOR",
    name: "RAJESH P. S.",
    image: "./images/item3.png",
    detail:"This sculpture encapsulates the idea of ‘Unity in Diversity,’ a principle enshrined in the Constitution of India. It celebrates the country’s rich mosaic of cultural traditions and religions, drawing inspiration from historical monuments across India. Crafted from stone and bronze, the sculpture symbolises India’s cultural evolution, spanning from the Stone Age to the Bronze Age. It features iconic cultural structures that transcend religious boundaries. Notable elements seen include the Charkha, representing self-reliance during India’s struggle for independence, and the Great Ashoka Chakra, signifying the philosophical cycle of ancient Indian thought."
  },

  // ─── MEZZANINE ───────────────────────────────
  {
    id: "5",
    title: "FREEDOM ",
    category: "MEZZANINE",
    name: "K.R NARIMAN",
    image: "./images/item4.png",
    detail:"Freedom commemorates the 75th anniversary of the Constitution of India, highlighting the essence of Indian democracy and the Constitution as its guiding light. The sculpture underscores that it is “We, the People” who bear the responsibility of upholding the Constitution’s values in our everyday lives. The airborne figure, representing our visionary Constitution makers, embodies the core tenets of justice, liberty, equality, and fraternity – values that unite a nation as diverse as India. The significance of these values lies not only in the text of the Constitution itself but also in the spirit it represents; it is the lived experience of these values that provides the strongest assurance of their continued relevance. "
  },
  {
    id: "6",
    title: "ECHOES OF LIBERTY",
    category: "MEZZANINE",
    name: "",
    image: "./images/item5.png",
    detail: "Echoes of Liberty is a tribute to the Constitution of India, honouring the nation’s guiding principles. This piece reflects the ideals and provisions such as justice, citizenship, fundamental rights, and duties, which shape India’s identity. Inspired by the original Constitution’s ornate illustrations, the artwork’s border design creates a visual connection between art and law. At its centre, a portrait of Netaji Subhash Chandra Bose stands as a powerful symbol of freedom and leadership, evoking the enduring spirit of the independence movement. The piece serves as a reminder of the nation’s journey and the constitutional promises that continue to inspire and guide its citizens."
  },
    {
    id: "7",
    title: "VOICES OF VISION",
    category: "MEZZANINE",
    name: "GAUTAM RAHUL",
    image: "./images/item28.png",
    detail: "This mural celebrates the 15 women members of the Constituent Assembly, who played a pivotal role in shaping the nation’s Constitution. With a shared commitment to democracy, these women advocated for rights and equality, ensuring that the Constitution reflected the aspirations of all citizens. Crafted using multiple photographic references to capture the essence of each of these iconic women, the artwork serves as a reminder of the vital role women have played in India’s democratic journey, inspiring future generations to continue the fight for justice and representation."
  },

  // ─── GROUND FLOOR ────────────────────────────

  {
    id: "8",
    title: "TRIAD OF UNITY",
    category: "GROUND FLOOR",
    name: "HARSHA DURUGADDA ",
    image: "./images/item6.png",
    detail:"Triad of Unity features an intricately detailed form of three lions, their paws connected at the centre, forming a Y-like shape. This composition pays homage to the Lion Capital of Ashoka, the revered national emblem of India, subtly linking the sculpture to the principles of unity, justice, and sovereignty enshrined in the Constitution of India. The tripartite structure of the sculpture, combined with its choice of materials, serves as both a tribute to the historical significance of the Lion Capital and a contemporary reinterpretation of its themes. "
  },

  // ─── FIRST FLOOR ─────────────────────────────
  {
    id: "9",
    title: "EQUALITY BEFORE LAW ",
    category: "FIRST FLOOR",
    name: "PRADEEP B. JOGDAND",
    image: "./images/item7.png",
    detail: "Equality Before Law features several intricately carved faces atop a white boat-like structure. This striking piece serves as a poignant commentary on the principles enshrined in the Constitution of India, particularly the ideals of equality and justice. The contrasting materials symbolise the duality of justice, while the diverse faces embody the multitude of identities within Indian society, emphasising that justice is universal and not confined to any single identity. Each face tells a story, reflecting the richness and complexity of human experience. The boat-like structure signifies a vessel of hope, navigating through the turbulent waters of societal challenges. It suggests that the quest for equality is an ongoing journey requiring collective effort and resilience."
  },
  {
    id: "10",
    title: "FREEDOM GATEWAY ",
    category: "FIRST FLOOR",
    name: "WOLF",
    image: "./images/item8.png",
   detail: "Freedom Gateway is envisioned as a symbolic portal that invites reflection on and access to the Constitution of India, drawing deep inspiration from the Preamble, often regarded as the “soul” of this monumental document. This piece not only celebrates the Constitution’s guiding principles but honours the intricate, hand-drawn borders found on each page, which we interpret as guardians of the words within, enshrining the document and presenting an illustrated history of India. In this work, we reference two specific pages: the Preamble itself and the preceding title page. The contrasting sides of the gateway reflect the dual nature of the Constitution itself: one side, rich and ornate, embodies the aspirational ideals of the nation, while the other side’s modest presentation represents the foundational text—a reminder of the guiding principles that underpin Indian democracy."
  },

  // ─── MEZZANINE ───────────────────────────────
  {
    id: "11",
    title: "THE LAYERED PORTRAIT OF THE NATION",
    category: "MEZZANINE",
    name: "DEBASHISH MUKHERJEE",
    image: "./images/item9.png",
   detail:"This artwork, created from Khadi fabric, is a tribute to the vast and complex tapestry that is India. Khadi, the handspun cloth advocated by Mahatma Gandhi, stands as a symbol of resilience, self-reliance, and unity. Gandhi’s vision for India transcended politics; he understood that the very soul of the nation was woven with threads of diverse cultures, languages, and traditions, forming a cohesive whole. The artwork spans approximately 320 metres of layered fabric, representing the multiplicity of identities that coexist within India. The stacked layers of fabric echo India’s enduring spirit—a dynamic yet unbroken thread that unites the past, present, and future."
  },
  {
    id: "12",
    title: "PLAY GROUND",
    category: "MEZZANINE",
    name: "",
    image: "./images/item10.png",
    detail:"This painting by Tufan Pramanik is a powerful visual narrative that encapsulatesthe journey of independent India over the past 75 years. Created using charcoal and ink on paper, the artwork weaves together historical and contemporary elements. It prominently features the historic old Parliament building, symbolising the foundation of Indian democracy and governance, where the Constitution was drafted to protect citizens’ rights. In contrast, it incorporates representations of modern infrastructure, such as the metro system, showcasing India’s rapid urbanisation and technological advancements. This juxtaposition highlights how the country has embraced modernity while remaining rooted in its historical context. Play Ground tells a story of progress Aand transformation, emphasising how the Constitution has acted as a guiding framework for development across various sectors."
  },
   {
    id: "13",
    title: "FOUNDATION ",
    category: "MEZZANINE",
    name: "TUFAN PRAMANIK",
    image: "./images/item19.png",
    detail:"This artwork is an homage to Jawaharlal Nehru, Dr Rajendra Prasad, and Dr B. R. Ambedkar, luminaries of India’s freedom struggle and the framers of the Constitution. In the backdrop, the Ashokan Pillar rises as a symbol of resilience and continuity, bridging ancient Indian heritage and the dawn of a newly independent India. The pillar is also an embodiment of the ideals of equality and democracy enshrined in the Constitution, principles these leaders tirelessly advocated for. The charcoal and ink composition evokes a sense of nostalgia, drawing viewers into the fervour and vision of an era that sought justice, equality, and unity. The Constitution, rendered in golden ink, holds a place of prominence, underscoring its role as a guiding force and a living document in Indian democracy"
  },

  // ─── GROUND FLOOR ────────────────────────────
  {
    id: "14",
    title: "THE LOTUS LECTERN ",
    category: "GROUND FLOOR",
    name: "VALAY GADA",
    image: "./images/item11.png",
    detail:"The Lotus Lectern is a harmonious fusion of tradition and contemporaneity reflecting modern India. Rising from the earthy depths of clay, the brass lotus synthesises traditional, realistic and innovative forms, culminating in a distinctive artistic language. This pedestal is inspired by Nandalal Bose’s illustrations in the original Constitution, and honours India’s national flower, and its symbolic triad of purity, prosperity, and fertility. This artwork celebrates India’s founding document, illuminating the path to a harmonious, prosperous society. This sculptural ode is an affirmation of the Constitution’s aspirations and timeless ideals radiating enlightenment for generations to come."
  },
  {
    id: "15",
    title: "VOTUS INDICA",
    category: "GROUND FLOOR",
    name: "MEGHA JOSHI ",
    image: "./images/item12.png",
    detail:"Votus Indica is an imagined, unique Indian bloom. The name Indica, a botanical term, is modern Latin for “of India,” and references a plant’s nativity to India. Votus is a play on the Lotus, which we find often in the artwork of the Constitution as a decorative and metaphorical element. This artwork seeks to make the voting ink on the finger-petals of this bloom the enduring national symbol – over and above all connotations. The blooming success of nation-building lies in the power of the vote of the people, rising from the earth of the nation. It is how diversity can live on and disparity cease to exist."
  },

  // ─── FIRST FLOOR ─────────────────────────────
    {
    id: "16",
    title: "ASCENDING-DESCENDING",
    category: "GROUND FLOOR",
    name: "SUDIPTA DAS",
    image: "./images/item29.png",
    detail:"Ascending-Descending powerfully echoes the opening words of the Preamble, “We the People,” embodying unity and shared responsibility. This phrase reminds us that India’s strength and future are rooted in its citizens, each individual’s story contributing to the whole. Just as the Constitution serves as a beacon of hope, championing dignity and rights for all, this work brings these values to life through the collective struggles of displaced people. `The sculpture captures the harsh realities of displacement, struggle, and unrest that millions worldwide endure. The figures’ dynamic movement—some ascending toward brighter futures, others descending into new challenges—reflects the continuous uncertainty in the lives of displaced individuals. This theme transcends boundaries of nationality, race, and religion, underscoring a universal plight shared across humanity."
  },

  {
    id: "17",
    title: "एकता के हाथ (HANDS OF UNITY)",
    category: "FIRST FLOOR",
    name: "AASHTI MILLER",
    image: "./images/item14.png",
   
    detail:"एकता के हाथ showcases the Constitution of India as a living document, capturing its continuous journey from inception to the present day. The artwork is built upon an interwoven interpretation of the Constitution’s front and back covers. The front cover represents the ‘start’—India’s rise from its past, blossoming into a sovereign democratic republic. In contrast, the back cover symbolises the ‘end.’ However, with its infinite, circular form, it transcends the notion of a simple ending. To capture the Constitution’s diversity, the artwork features hand motifs derived from the document’s original illustrations. एकता के हाथ is a visual celebration of the Constitution’s past, present, and future, and the enduring values that continue to inspire and guide the nation."
  },
  {
    id: "18",
    title: "A TAPESTRY OF INNUMERABLE FOLDS AND STRANDS",
    category: "FIRST FLOOR",
    name: "ANKON MITRA",
    image: "./images/item15.png",
   
    detail:"Language shapes how we see the world, grounding us in unique cultural perspectives. India, with its vast linguistic diversity, stands as one of the world’s most culturally rich nations. This installation captures the richness, embodying the harmonious movement of India’s languages as they intertwine to form a unified tapestry. Stretching 780 metres with 22 folded panels, the installation evokes the pages of the Constitution, each inscribed in multiple Indian languages. Suspended above like the subtle fragrance of incense, it invites viewers to look up, reflect, and engage with the Constitution’s guiding principles. Under its legacy, we gather as proud Indians, walking hand-in-hand towards a prosperous and promising future."
  },

  // ─── MEZZANINE ───────────────────────────────
  {
    id: "19",
    title: "FRAGMENTS OF A NATION",
    category: "MEZZANINE",
    name: "ABDULLA PA",
    image: "./images/item16.png",
   
    detail:"Fragments of a Nation is an installation that explores the intricate complexities and pluralities of the Constitution of India, visualised in a way so as to reflect the country’s rich diversity of religions, faiths, customs, languages and traditions. The artist incorporates elements from his surroundings to bridge past and present, with each piece representing a unique aspect of identity. The shadows cast by these elements evoke the Constitution’s intangible influence, ensuring its principles apply equallyto all citizens. The work serves as a powerful metaphor for the Constitution’s enduring relevance, its inclusive framework, and its ability to unite the nation."
  },
  {
    id: "20",
    title: "VISCERAL PATHS",
    category: "MEZZANINE",
    name: "RAVIKUMAR KASHI",
    image: "./images/item17.png",
    
    detail:"The Constitution of India and the ideas built therein are the roots from which the Republic of India is continuously blooming. ‘Visceral Paths’ becomes a metaphor for this foundation. It also invokes the paths that connect us, its people, and our nation in a million different ways, via its culture, language and shared histories. These paths are strewn with lived experiences and collective determination that are delicate and ephemeral, but also resilient and life-giving."
  },

  // ─── GROUND FLOOR ────────────────────────────
  {
    id: "21",
    title: "THE WISHING TREE OF JUSTICE",
    category: "GROUND FLOOR",
    name: "SANGAM VANKHADE",
    image: "./images/item18.png",
    
    detail:"The Constitution of India is a dynamic document that upholds the principles of equality, justice, and liberty for all citizens, irrespective of their backgrounds. It transcends divisions of caste, creed, religion, and ethnicity, promoting a sense of unity and a collective national identity. This mural aims to encapsulate the  essence of the Constitution and its profound influence on society. Made using a variety of stones sourced from different regions across India, it reflects the rich and diverse cultures of the nation, emphasising the unity and inclusivity that the Constitution represents. This installation draws inspiration from Shri Nandalal Bose’s artistic vision and highlights the Constitution’s pivotal role in shaping our identity. "
  },
  {
    id: "22",
    title: "GENESIS",
    category: "GROUND FLOOR",
    name: "ALEX DAVIS",
    image: "./images/item20.png",
    
    detail:"Genesis symbolises the origin and growth of India, echoing the essence of the Constitution. At its core, a sculpted seed embodies the text of the Preamble, representing the foundation of our democratic values. Suspended by fine stainless steel cables, this seed is encircled by botanical scrolls inspired by the borders in the Constitution, suggesting life emerging from the Constitution’s pages. Over time, the polished brass sculpture will develop a patina, reflecting the enduring nature of India’s democratic journey."
  },

  // ─── FIRST FLOOR ─────────────────────────────
  {
    id: "23",
    title: "THE DAWN OF DEMOCRACY",
    category: "FIRST FLOOR",
    name: "SAYAN MUKHERJEE",
    image: "./images/item21.png",
   
    detail:"The artwork encapsulates India’s democratic journey, beginning with the phrase “We the People of India,” symbolising a unified vision for progress. It honours pivotal figures and moments in history that mark the dawn of Indian democracy. Celebrating India’s rich cultural heritage, the design features vibrant depictions of everyday people, and illustrates India’s dynamic fusion of tradition and modernity, highlighting themes like freedom of expression, linguistic diversity, and the nation’s dedication to both industrial and agricultural growth. The composition embodies India’s secular ethos, showcasing the harmonious coexistence of various religions and communities while underscoring the nation’s unity and collective aspirations for a brighter future."
  },
  {
    id: "24",
    title: "ILLUSION",
    category: "FIRST FLOOR",
    name: "SIBDAS SENGUPTA",
    image: "./images/item22.png",
    
    detail:"Illusion presents Dr B. R. Ambedkar’s image in a monumental scale, emphasising his enduring presence. This magnification transforms his likeness into a symbol akin to a monument. The artwork does not merely incorporate the image of Dr B. R. Ambedkar, but also looks at his representation across various histories and ideologies, inviting viewers to reflect on the evolving narratives surrounding Ambedkar’s legacy in the current socio-political context."
  },

  // ─── MEZZANINE ───────────────────────────────
  {
    id: "25",
    title: "UNREAD SENTENCES ",
    category: "MEZZANINE",
    name: "VIJAYA CHAUHAN",
    image: "./images/item23.png",
   
    detail:"This artwork, featuring Braille script, embodies the principles of justice, equality, and dignity enshrined in the Constitution of India. It facilitates a silent yet impactful dialogue, with Braille forming words and sentences that invite reflection on equality and freedom of expression. Crafted from terracotta and ceramic, the piece offers a multisensory experience, ensuring that viewers, regardless of ability, can engage with and appreciate the artwork. This inclusivity resonates with the ideals of fraternity and respect for human dignity articulated in the Preamble. By incorporating Braille as both a visual and tactile element, the artist underscores the importance of equal access to culture and art, consistent with the Constitution’s commitment to social justice and equality of opportunity for all."
  },
  {
    id: "26",
    title: "TERRITORIAL SUBLIME IV",
    category: "MEZZANINE",
    name: "PINAKI RANJAN MOHANTY",
    image: "./images/item24.png",
   
    detail:"Territorial Sublime IV uses found wood and stone collected along the shores of Chilika Lake in Odisha. This artwork showcases migratory flamingos, flight of these birds symbolises autonomy, the freedom to choose, to live, and to thrive. As these birds traverse the vast landscapes, they reflect the constitutional ideals of liberty, equality, and fraternity that guide our nation. The circular form of Territorial Sublime IV embodies inclusivity and harmony, reflecting the constitutional principles that advocate for unity. This dynamic imagery reinforces the strength found in our shared journeys, urging us to embrace the principles of the Constitution that promote freedom, equality and justice for all."
  },

  // ─── GROUND FLOOR ────────────────────────────
{
  id: "27",
  title: "WEAVING THE FABRIC",
  category: "GROUND FLOOR",
  name: "REKHA GOYAL",
  image: "./images/item25.png",
  
  detail: `Many perspectives make a whole.
Many colours make a rainbow.
Many identities make India.

Inspired by the Constitution’s emphasis on secularism, Weaving the Fabric, an installation in ceramic, explores the idea of a community built in its varied cultures, perspectives, and identities. With diversity as the underlying strength and beauty of our country, this installation focuses on the complexity of a nation bound in its differences.`
},

  {
    id: "28",
    title: "THE HOMELAND",
    category: "GROUND FLOOR",
    name: "STUDENTS OF THE BACHELOR OF FINE ARTS (BFA) THE JINDAL SCHOOL OF LIBERAL ARTS AND HUMANITIES",
    image: "./images/item26.png",
   
    detail:"The Homeland features intricate relief work that celebrates the rich tapestry of Indian arts and crafts. The motifs have been inspired by the fundamental principles embodied in the Constitution of India. Together, the panels create a cohesive framework that embodies and represents the diverse identity of the nation and has been created through collaborative participation. The project strives to capture the essence of the homeland through the use of materials like terracotta, reflecting a deep connection to the land and the cultural heritage. The inclusion of real terracotta tiles with painted tiles creates a compelling interplay of texture, tactility, and visual depth"
  },

  // ─── FIRST FLOOR ─────────────────────────────
  {
    id: "29",
    title: "A TRIBUTE TO THE MAKERS",
    category: "FIRST FLOOR",
    name: "VIVEK SHARMA",
    image: "./images/item27.png",
   
    detail:"Crafted by skilled artisans from Jaipur, this sculpture utilises black marble to present a unique interpretation of the Constitution of India. The piece showcases the elaborately designed cover page of the Constitution, featuring a cutout of an inverted triangular shape, which symbolises both strength and vulnerability. The choice of black marble conveys both depth and resilience, qualities that are integral to the Constitution. The hollowed centre serves as a metaphorical void, drawing attention to the societal gaps that exist in realising constitutional ideals, thus prompting contemplation on the ongoing quest for justice and equality"
  },

];

const categories = [
  "All Items",
  "GROUND FLOOR",
  "MEZZANINE",
  "FIRST FLOOR",
];

export default function CollectionClient() {
  const [view, setView] = useState<"grid" | "list">("grid");
  const [activeCategory, setActiveCategory] = useState("All Items");
  const [activeItem, setActiveItem] = useState<any>(null);

  const filteredItems =
    activeCategory === "All Items"
      ? items
      : items.filter(item => item.category === activeCategory);

  return (
    <>
      {/* Top Bar */}
      <div className="top-bar">
        <div className="categories">
          {categories.map(cat => (
            <button
              key={cat}
              className={cat === activeCategory ? "active" : ""}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="view-toggle">
          <button onClick={() => setView("grid")}>Grid View</button>
          <button onClick={() => setView("list")}>List View</button>
        </div>
      </div>

      {/* Views */}
      {view === "grid" ? (
        <GridView items={filteredItems} onSelect={setActiveItem} />
      ) : (
        <ListView items={filteredItems} onSelect={setActiveItem} />
      )}

      {/* Modal */}
      {activeItem && (
        <CollectionModal
          item={activeItem}
          onClose={() => setActiveItem(null)}
        />
      )}
    </>
  );
}
