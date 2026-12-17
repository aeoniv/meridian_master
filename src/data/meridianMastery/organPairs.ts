import { OrganPairProfile } from '../../types/meridian';

export const ORGAN_PAIRS: OrganPairProfile[] = [
  {
    id: 'lu-li',
    element: 'metal',
    pairTitle: 'Lungs & Large Intestine',
    subtitle: 'Respiration and Elimination · Receiving & Releasing',
    yinOrgan: {
      code: 'LU',
      name: 'Lung',
      role: 'Primary Yin organ — governs Qi, respiration, Defensive Qi, and descending water passages',
    },
    yangOrgan: {
      code: 'LI',
      name: 'Large Intestine',
      role: 'Paired Yang organ — receives residue from Small Intestine, absorbs fluids, and releases stool',
    },
    keyRememberPoints: [
      'Lungs are about receiving; Large Intestine is about releasing—governing giving and receiving on both physical and emotional levels.',
      'Regulates Qi of the entire body, spreading a fine mist between muscles and skin to form Defensive (Wei) Qi—your first line of immune defense.',
      'Directly reflects in healthy skin and body hair, a strong voice, immunity, and vitality.',
      'Grief is the prevailing emotion of Metal.',
      'Reciprocal bond with Kidneys (“Kidneys grasping the Qi”): weak Kidneys hamper Lung respiration, and weak Lungs disrupt Kidney water flow.',
    ],
    classicalFunctions: [
      {
        title: 'Governs Qi and Respiration',
        summary:
          'Inhales “pure” Air Qi and exhales “dirty” Qi, combining Air Qi with Food Qi sent up from the Spleen to form Gathering Qi in the chest (“Sea of Qi”). Known as the “Lid of the Yin organs” because Lungs are most external and first met by invading pathogens.',
        symptoms: 'Weak voice, breathlessness, fatigue, poor circulation to limbs.',
      },
      {
        title: 'Controls Channels and Blood',
        summary:
          'While the Heart controls the blood vessels, Lung Qi aids the Heart in circulating Blood and maintains vessel health. Controls both Nutritive Qi (interior vessels) and Defensive Qi (exterior skin/muscles).',
      },
      {
        title: 'Controls Dispersing and Descending',
        summary:
          'Disperses Defensive Qi and a “fine mist” of fluids to skin and pores. Excess blocks pores (no sweating, e.g., Wind-Cold); Deficiency relaxes pores (spontaneous sweating). Descends Qi and fluids to Kidneys and lends downward Qi to Large Intestine.',
        symptoms: 'Cough, chest stuffiness, edema, urinary retention, or constipation from impaired descending.',
      },
      {
        title: 'Regulates Water Passages & Rules the Exterior',
        summary:
          'Refines fluids from Spleen into mist under the skin and descends used fluids to Kidneys/Bladder. Exterior encompasses skin, sweat glands, body hair, and Defensive Qi.',
        symptoms: 'Dry skin, lackluster body hair, dysregulated sweating, frequent colds.',
      },
      {
        title: 'Opens into the Nose',
        summary:
          'Strong Lung Qi yields clear breathing and sharp smell.',
        symptoms: 'Blocked nose, reduced sense of smell with exterior invasion; nosebleeds with Lung Heat.',
      },
    ],
    yangOrganDetail: {
      title: 'Large Intestine: Elimination',
      summary:
        'Receives food residue from the Small Intestine, absorbs usable fluids, and excretes stool. Relies directly on descending Lung Qi for healthy defecation; many Western LI complaints are treated via Spleen in TCM.',
      symptoms: 'Constipation, diarrhea, abdominal distention or pain when LU or SP are out of balance.',
    },
    linkedPointCodes: ['LU 1', 'LU 5', 'LU 7', 'LU 11', 'LI 1', 'LI 4', 'LI 11', 'LI 20'],
  },
  {
    id: 'sp-st',
    element: 'earth',
    pairTitle: 'Spleen & Stomach',
    subtitle: 'Digestion and Fermentation · Foundation of Postnatal Existence',
    yinOrgan: {
      code: 'SP',
      name: 'Spleen',
      role: 'Primary Yin organ — transforms & transports food/fluids, builds and holds Blood, lifts Qi, houses Thought',
    },
    yangOrgan: {
      code: 'ST',
      name: 'Stomach',
      role: 'Paired Yang organ — receives and “ripens” (ferments) food, descends turbid material downward',
    },
    sideOfBody: 'Left side of body (with Heart)',
    keyRememberPoints: [
      'Spleen and Stomach govern digestion—keeping food moving down and refined essence ascending in the right direction.',
      'Whatever is indigestible to your mind will be indigestible to your physical digestion.',
      'Spleen plays a vital role in making Blood and keeping it inside vessels; chronic bleeding disorders often trace to Spleen imbalance.',
      'Overthinking and sustained mental taxation (“Student Spleen”) weaken Spleen Qi and cloud clarity.',
      '“The Spleen likes Dryness and loathes Dampness”—nearly all Dampness in the body is treated through the Spleen.',
    ],
    classicalFunctions: [
      {
        title: 'Governs Transformation and Transportation',
        summary:
          'Transforms food into Food Qi and Blood (“foundation of postnatal existence”), sending pure Qi up to Lungs (Gathering Qi) and Heart (Blood production) while separating usable from unusable fluids.',
        symptoms: 'Bloating, loose stools, poor appetite, Dampness accumulation.',
      },
      {
        title: 'Controls Blood',
        summary:
          'Spleen Qi specifically holds Blood inside the vessels and transports Food Qi to the Heart (with Kidney Original Qi) to manufacture Blood. Whenever Blood is deficient, Spleen is always tonified.',
        symptoms: 'Chronic bleeding, easy bruising, hemorrhage, Blood deficiency.',
      },
      {
        title: 'Controls Muscles & Four Limbs · Opens into Mouth',
        summary:
          'Refined Food Qi builds muscle tone and limb strength. Balanced Spleen manifests in good sense of taste and moist, rosy lips.',
        symptoms: 'Weak muscles, heavy limbs, pale or dry lips, dull taste.',
      },
      {
        title: 'Controls the Raising of Qi',
        summary:
          'Upward lift of Spleen Qi pairs with downward descent of Stomach Qi along the midline to keep all internal organs suspended in place.',
        symptoms: 'Organ prolapse (uterus, stomach, kidney, bladder, or anus).',
      },
      {
        title: 'Houses Thought (Yi)',
        summary:
          'Governs capacity to study, concentrate, focus, and memorize—contrasted with Heart (clear thinking in life problems & long-term memory) and Kidney (nourishing brain & everyday short-term memory).',
        symptoms: 'Dull thinking, poor concentration, obsessive rumination.',
      },
    ],
    yangOrganDetail: {
      title: 'Stomach: Fermentation & Descent',
      summary:
        'Receives and “ripens” ingested food and fluids, sending the pure fraction to Spleen and turbid fraction downward to Small Intestine. Strictly responsible for descending.',
      symptoms: 'Rebellious Stomach Qi causes nausea, stomachache, distention, belching, or vomiting.',
    },
    hammerProfile: {
      title: 'Hammer Profile: Earth Element · Pensiveness',
      elementEmotion: 'Quiet peace, compassion, groundedness vs. obsessive worry & loss of boundaries',
      coreTheme:
        'Dedicates energy to survival of the individual in this generation—the life-giving Earth Mother governing oral bonding, first separation, trust, and the “metabolism of thought” that builds healthy ego.',
      yinAspect:
        'Nurturing, bonding, groundedness, and in-utero nourishment that establishes basic trust in mother and the world. Feeling supported controls Kidney fear (Earth controls Water).',
      yangAspect:
        'Spleen Yang (driven by Kidney Yang heat) fuels digestive fire and breaks down both food and thoughts into assimilated building blocks.',
      imbalancePatterns: [
        'Serenity distorts into listlessness; thoughtful reflection into obsessive worry (Excess); compassion into overly sweet over-concern (Deficiency, poor boundaries); calm into catatonia.',
        'Dissolving of boundaries between thoughts, ideas, people, and things—in severe developmental failure (with Water in utero), linked to schizoid detachment or schizophrenia.',
        'Survival anxiety over loss of sustenance/love; food allergies from weak transformation; dreams of falling; deflated chest/sternum and weak limbs.',
        'Overthinking while eating impairs digestion; angry thoughts while eating injure Liver; making decisions while eating stresses Gall Bladder.',
      ],
      clinicalQuotes: [
        '“Trust in mother is the condition that allows humans to believe it is safe to expand this bond to others and therefore fulfill their own destiny.”',
        '“The ultimate goal of a healthy Earth Element is to reproduce itself through its offspring as a new and joyful provider of nourishment.”',
      ],
    },
    linkedPointCodes: ['ST 1', 'ST 32', 'ST 36', 'ST 41', 'ST 45', 'SP 1', 'SP 3', 'SP 4', 'SP 6', 'SP 9', 'SP 21'],
  },
  {
    id: 'ht-si',
    element: 'fire',
    pairTitle: 'Heart & Small Intestine',
    subtitle: 'Adaptation and Governing · Sovereign Fire & Shen',
    yinOrgan: {
      code: 'HT',
      name: 'Heart',
      role: 'Supreme Controller — transforms Food Qi into Blood, circulates Blood, houses Shen (Mind/Spirit)',
    },
    yangOrgan: {
      code: 'SI',
      name: 'Small Intestine',
      role: 'Guardian & Separator — separates “pure” from “turbid” physically and psychologically',
    },
    sideOfBody: 'Left side of body (with Spleen & Stomach)',
    keyRememberPoints: [
      'Heart transforms Food Qi (pushed by Lung Qi) into Blood, governs blood vessels, and distributes Blood throughout the body.',
      'The state of Heart Qi and Blood shines visibly in the facial complexion.',
      'Heart Blood anchors the Mind (Shen), discernible through the brightness and vitality of the eyes (“window to the soul/Shen”).',
      'The tongue is the “sprout of the Heart” (especially the tip), reflecting Heart state through color, form, taste, and speech.',
    ],
    classicalFunctions: [
      {
        title: 'Governs Blood & Controls Blood Vessels',
        summary:
          'Transforms Food Qi into Blood and propels arterial circulation (aided by Lungs, Spleen, and Liver). Strong Heart Qi creates a strong, steady pulse and resilient constitution.',
        symptoms: 'Cold hands, palpitations, insomnia, dizziness, anxiety with Heart Blood deficiency.',
      },
      {
        title: 'Manifests in the Complexion',
        summary:
          'Healthy Heart Qi & Blood produce a luminous complexion.',
        symptoms: 'Pale/bright white face (deficiency), bluish-purple complexion (Blood stagnation), red face (Heart Heat).',
      },
      {
        title: 'Houses the Mind (Shen) & Governs Sleep',
        summary:
          'Encompasses both cognitive faculties (memory, intelligence) and emotional-spiritual presence residing across Yin organs. When Heart Blood anchors Shen, sleep is deep.',
        symptoms: 'Inability to fall asleep, disturbed sleep, excessive dreaming, emotional unrest.',
      },
      {
        title: 'Opens into the Tongue & Controls Sweat',
        summary:
          'Controls tongue color/form (especially tip), taste, and fluent speech. Because Blood and Body Fluids share one origin, Heart closely relates to sweat.',
        symptoms: 'Red tongue tip/ulcers (Heat), pale thin tongue (Blood deficiency), stuttering/aphasia/excessive laughing, spontaneous or night sweats.',
      },
    ],
    yangOrganDetail: {
      title: 'Small Intestine: Separating Pure from Turbid',
      summary:
        'Continues Stomach decomposition, sending the “clear” fraction to Spleen, the “turbid” solid downward to Large Intestine, and impure fluid to Kidneys/Bladder.',
      symptoms: 'Abdominal pain, intestinal rumblings, diarrhea, or constipation.',
      psychologicalNote:
        'Psychologically grants the power of discernment—the ability to distinguish relevant issues with clarity before deciding.',
    },
    hammerProfile: {
      title: 'Hammer Profile: Fire Element · Joy',
      elementEmotion: 'Creative vision, intelligent communication, and unconditional love vs. restlessness & uninspired rigidity',
      coreTheme:
        'Conducts the entire expression of positive creative being—from an infant’s first cry to first love to “I believe.” Spirit is transmitted across generations via Water, resides in Heart by day (eyes), and in Liver at night (dreams).',
      yinAspect:
        'Divine inspiration (“insight”)—enriches Earth’s milk of basic need into the cream of human congeniality and “want.” Brings Divine Spirit, Love, and Will into conscious awareness.',
      yangAspect:
        'Divine intelligence in expression—active arterial circulation plus organized ego reasoning (with SI) that turns artistic inspiration into articulated philosophy and enduring real-world form.',
      imbalancePatterns: [
        'Shock—especially birth trauma—impacts the Heart most deeply.',
        'In adulthood, suppressed Fire becomes the “uninspired bureaucrat”: rigid, pedantic, defending the status quo, craving authority approval, tepid passion, with repressed flares of irritability.',
        'Flickering Fire creates manic-depressive cycles of exhaustion/renewal, compulsive high-speed talking needing a constant audience, or words outweighing emotional substance.',
        'Anxiety over feeling “crazy” or overwhelmed from within, fear of intimacy, and painful sensitivity to rejection.',
      ],
      clinicalQuotes: [
        '“Heart Yin = divine inspiration; Heart Yang = divine intelligence in expression.”',
        '“Love is the fulfillment of Fire energies.”',
      ],
    },
    linkedPointCodes: ['HT 1', 'HT 2', 'HT 3', 'HT 6', 'HT 7', 'HT 9', 'SI 1', 'SI 3', 'SI 8', 'SI 9', 'SI 10', 'SI 11', 'SI 19'],
  },
  {
    id: 'ki-bl',
    element: 'water',
    pairTitle: 'Kidney & Bladder',
    subtitle: 'Endocrine and Purification · Root of Life & Gate of Vitality',
    yinOrgan: {
      code: 'KI',
      name: 'Kidney',
      role: 'Root of Life — stores Jing (Essence), origin of Primal Water (Yin) and Primal Fire (Yang / Ming Men)',
    },
    yangOrgan: {
      code: 'BL',
      name: 'Bladder',
      role: 'Protection & Purification — stores and excretes urine using Qi and heat supplied by Kidneys',
    },
    keyRememberPoints: [
      'Kidneys are your “battery pack” housing Jing (Essence), which creates the primary Yin and Yang of every other organ.',
      'Left Kidney pertains to Primal Water (Yin); Right Kidney to Primal Fire (Yang); between them at L2 sits Ming Men (Gate of Vitality, DU 4).',
      'Rules birth, sexual maturation, fertility, aging timeline, and death—reflected closely in the low back, pelvis, and knees.',
      'As Kidney Jing declines with age, hair greys/thins, teeth loosen, bones weaken, and hearing diminishes.',
    ],
    classicalFunctions: [
      {
        title: 'Stores Essence (Jing) & Houses Ming Men',
        summary:
          'Like a cauldron: Kidney Yang / Ming Men is the fire underneath, Kidney Jing (Yin) is the water inside, and the resulting steam is Kidney Qi. Combines Pre-heaven (inherited) and Post-heaven (food-derived) Essence.',
        symptoms: 'Infertility, impotence, developmental delays, low vitality, premature aging.',
      },
      {
        title: 'Rules Bones, Marrow, Brain & Teeth',
        summary:
          'Jing is the organic foundation of Marrow—the common matrix of bones, bone marrow, spinal cord, and brain (“Sea of Marrow”). Teeth are the surplus of bone.',
        symptoms: 'Brittle bones, loose/soft teeth, poor memory and concentration, dizziness, dull thinking.',
      },
      {
        title: 'Governs Water',
        summary:
          'Acts as the lower-burner gate controlling all body moisture. Separates used fluids descended from Lungs, vaporizing the clear mist back up to Lungs and sending turbid waste to Bladder.',
        symptoms: 'Edema, urinary difficulty, fluid stagnation or dryness.',
      },
      {
        title: 'Rules the Grasping of Qi',
        summary:
          'Receives and anchors descending Lung Qi so breathing can be deep and grounded.',
        symptoms: 'Qi rebels upward causing chest congestion, breathlessness, and chronic asthma.',
      },
      {
        title: 'Opens into the Ears · Manifests in Head Hair',
        summary:
          '“If the Kidney is harmonized, the ear can hear the five tones.” Also directly governs lumbar spine and knees.',
        symptoms: 'Poor hearing, tinnitus, hair loss/greying, low back pain, weak knees.',
      },
    ],
    yangOrganDetail: {
      title: 'Bladder: Protection & Excretion',
      summary:
        'Stores and excretes urine using transformative Qi and warmth provided by the Kidneys. Its meridian also carries all Back-Shu organ points along the spine.',
      symptoms: 'Incontinence, burning urination, or difficulty urinating.',
    },
    hammerProfile: {
      title: 'Hammer Profile: Water Element · Fear',
      elementEmotion: 'Willpower, intuitive wisdom, peaceful acceptance of uncertainty vs. fear of the unknown & neuro-humoral depletion',
      coreTheme:
        'Inherited genetic force uniting past, present, and future; builds the central nervous system in utero and links adrenals (medulla=KI Yang/epinephrine; cortex=KI Yin/cortisol & water regulation), gonads, pituitary, and thyroid.',
      yinAspect:
        'Water of life & Marrow creating the CNS foundation. Copes with anxiety of meaningful separations—especially death—allowing calm transition without catastrophic panic.',
      yangAspect:
        'Ming Men / Kidney Fire provides metabolic drive, willpower, goal-oriented force, and the “will to live”—impelling consciousness toward intuitive wisdom (“I am purpose itself”).',
      imbalancePatterns: [
        'Fear, long-standing sadness, and repressed tears dry up Kidney Water, leaving Fire unrestrained and the nervous system “tight” and high-strung.',
        'Because Kidney is Mother of Liver, taxing the Liver drains Kidney support from the nervous system.',
        'Projection in balance yields visionary foresight; in imbalance it turns defensive as paranoia or fear of the unknown.',
        'Early intrauterine/infancy disruption of Kidney CNS energies leads to deep, seemingly inexplicable lifelong depression; later depletion comes from excess sex, drugs, or overwork.',
      ],
      clinicalQuotes: [
        '“Qi derived from KI Jing can be replenished through lifestyle changes, but Jing cannot replenish.”',
        '“The conclusive triumph of Kidney energies is abandoning the struggle for security into a cheerful acceptance of inevitable insecurity.”',
      ],
    },
    linkedPointCodes: ['KI 1', 'KI 2', 'KI 3', 'KI 16', 'KI 27', 'BL 10', 'BL 17', 'BL 18', 'BL 23', 'BL 40', 'BL 42', 'BL 56 1/2', 'BL 67'],
  },
  {
    id: 'pc-th',
    element: 'fire',
    pairTitle: 'Pericardium & Triple Heater',
    subtitle: 'Protection and Circulation · Heart Protector & Fascial Three Burners',
    yinOrgan: {
      code: 'PC',
      name: 'Pericardium',
      role: 'Heart Protector — shields the Heart from pathogenic invasion, governs Blood/Mind emotionally, embryologically linked to Stomach',
    },
    yangOrgan: {
      code: 'TH',
      name: 'Triple Heater (San Jiao)',
      role: 'Uniquely richer Yang partner — fascial energy network, avenue of Original Qi, and Three Burners (Upper, Middle, Lower)',
    },
    keyRememberPoints: [
      'Uniquely reversed pair: normally the Yin organ carries more classical substance, but here the Yang partner (Triple Heater) carries vast systemic scope.',
      'Pericardium is literally the Heart Protector—deviating pathogenic attacks away from the Emperor (Heart).',
      'Pericardium shares an embryological link with the Stomach and powerfully quells nausea (e.g., PC 6).',
      'Triple Heater is best understood as the system moving energy and water throughout the body via the fascial system.',
      'Three Burners integrate the whole trunk: Upper (Lungs/Heart — mist), Middle (Stomach/Spleen — digestion; also interacts with LV/GB), Lower (Kidney/Bladder — separation/excretion).',
    ],
    classicalFunctions: [
      {
        title: 'Pericardium: Shield of the Emperor (Nei Jing)',
        summary:
          '“If a pathogenic factor attacks the Heart, it will be deviated to attack the Pericardium instead.” Shares Heart’s roles in governing Blood and housing the Mind; channel points powerfully harmonize emotional and chest states.',
        symptoms: 'Chest tightness, emotional guarding, palpitations, insomnia, nausea.',
      },
      {
        title: 'Triple Heater View 1: Three-Stage Yang Passageway',
        summary:
          'Controls movement and “letting out” across three stages: Defensive Qi in Upper Burner, Nutritive Qi in Middle Burner, and Body Fluids in Lower Burner.',
        symptoms: 'Blockage of Qi or fluids at any of the three torso levels.',
      },
      {
        title: 'Triple Heater View 2: Avenue for Original Qi',
        summary:
          'Original Qi from between the Kidneys (Ming Men) spreads via Triple Heater to all 5 Yin and 6 Yang organs, entering the 12 meridians and emerging at the Yuan-Source points—carrying digestive fire to the Spleen.',
      },
      {
        title: 'Triple Heater View 3: Three Divisions of the Body',
        summary:
          'Upper Burner (diaphragm up: Heart & Lungs dispersing fine mist), Middle Burner (Stomach & Spleen transforming digestion), Lower Burner (Kidney & Bladder separating pure/turbid fluids and excreting urine).',
      },
    ],
    yangOrganDetail: {
      title: 'Triple Heater (San Jiao): Systemic Fascial Integrator',
      summary:
        'Connects Water and Fire (80% water body driven by Ming Men metabolic heat). The PC–TH interior-exterior link operates primarily through the channels rather than direct organ-to-organ contact.',
      symptoms: 'Water retention, temperature dysregulation, shoulder/neck tension, or systemic lack of integration.',
    },
    hammerProfile: {
      title: 'Hammer Profile: Ministerial Fire · Safe Contact & Integration',
      elementEmotion: 'Safe interpersonal boundaries, blending spirit & physical love, warmth & systemic coherence',
      coreTheme:
        'Heart is the Emperor; PC, TH, and SI are its Ministers. Pericardium is the interface of the communicating ego—“while one does not cheat, one sees to it that one is not cheated”—creating safe human contact and unifying spirit love (HT) with genital love (LV–KI). Triple Heater (“the politician” / receiving & transmitting station) integrates the three levels of mind (medulla, midbrain, cortex) and social bonds.',
      yinAspect:
        'PC Yin maintains the thread of connection (first the umbilical cord, later mutual giving and receiving) while preventing energetic drainage by others.',
      yangAspect:
        'PC Yang shields the Shen with focused, persuasive communication (“both lover and fighter”). TH distributes warmth, homeostasis, and boundary integrity across relationships.',
      imbalancePatterns: [
        'PC Yin imbalance: inability to open the heart to give or receive after early lack of acceptance; deep muscular armoring of the chest; bonding depression.',
        'PC Yang imbalance: missed timing, style over substance, loss of clarity, severe depression, dreams of profound impotence.',
        'Triple Heater imbalance: lack of integration—striking disparity between verbal and performance skills (e.g., “a trained writer who does not write, a master mechanic whose car is never repaired”), poor communication between brain hemispheres, uneven warmth in social bonds.',
      ],
      clinicalQuotes: [
        '“The most fundamental issue of human existence is safe contact with other human beings.”',
        '“San means three and Jiao means level—this eternal Triad of Form.”',
      ],
    },
    linkedPointCodes: ['PC 1', 'PC 3', 'PC 6', 'PC 9', 'TH 1', 'TH 10', 'TH 15', 'TH 23'],
  },
  {
    id: 'lv-gb',
    element: 'wood',
    pairTitle: 'Liver & Gall Bladder',
    subtitle: 'Storage and Distribution · Smooth Flow, Planning & Courage',
    yinOrgan: {
      code: 'LV',
      name: 'Liver',
      role: 'General & Strategist — ensures smooth upward/outward flow of Qi, stores Blood, harmonizes all emotions',
    },
    yangOrgan: {
      code: 'GB',
      name: 'Gall Bladder',
      role: 'Unique Yang organ — stores pure Bile (a Yin-like storage function), governs decisive judgment and courage',
    },
    peakHours: '11:00 PM – 2:00 AM (Liver/GB predominant; 11 PM – 3 AM dreamtime)',
    sideOfBody: 'Right side of body',
    keyRememberPoints: [
      'Liver harmonizes ALL emotions (though its primary emotion is Anger); emotional disturbance of any kind reflects Liver disharmony.',
      'Repressed emotions breed anger. Tears (Wood’s fluid) release anger and unlock Liver’s positive expression: Creativity.',
      'Predominant between 11 PM and 2 AM—when out of flow, creatives stay wired late at night; when balanced, 11 PM–3 AM dreams solve problems.',
      'Governs the right side of the body (while Spleen, Stomach, and Heart govern the left) and manifests clearly in eyes and nails.',
      'Gall Bladder uniquely stores refined Bile (a Yin-like function); together LV/GB drive digestive ease, creativity, and smooth menstrual flow.',
    ],
    classicalFunctions: [
      {
        title: 'Ensures the Smooth Flow of Qi (Most Important Function)',
        summary:
          'Circulates Qi upward and outward in all directions throughout every organ. Central to nearly all Liver disharmonies; in harmony gives great creative drive and resoluteness.',
        symptoms: 'Frustration, depression, repressed anger, rib/hypochondriac pain, chest oppression, lump in throat, abdominal distention, PMS, or Liver invading Spleen (digestive upset).',
      },
      {
        title: 'Stores Blood',
        summary:
          'Releases Blood to muscles and meridians during activity and gathers it back during rest—directly governing stamina, immune resilience, and healthy menstrual flow.',
        symptoms: 'Fatigue, painful periods with PMS and dark clots, blurred vision, muscle cramps, psoriasis or eczema (“spoiled” Blood).',
      },
      {
        title: 'Controls Sinews & Manifests in Nails',
        summary:
          'Liver Blood nourishes tendons and joints (while Gall Bladder sends Qi to sinews). Nails are a by-product of sinews.',
        symptoms: 'Spasms, cramps, impaired joint flexion/extension, numbness, tremors; dark, indented, dry, or cracked nails.',
      },
      {
        title: 'Opens into the Eyes',
        summary:
          'Liver Blood provides clear sight and moisture to the eyes (with Heart and Kidney also contributing).',
        symptoms: 'Floaters, blurred vision, color blindness, dry/gritty eyes; bloodshot, painful, or burning eyes with Liver Heat.',
      },
    ],
    yangOrganDetail: {
      title: 'Gall Bladder: Distribution, Bile & Decision',
      summary:
        'Only Yang organ that stores a “clean” refined substance (Bile) rather than food waste. Smooth bile excretion reflects free Liver Qi and supports Stomach/Spleen digestion. Sends Qi to sinews.',
      symptoms: 'Nausea, belching, digestive sluggishness, indecision, or timidity.',
      psychologicalNote:
        'Liver controls the ability to plan one’s life; Gall Bladder controls the capacity to make decisions—supplying courage, initiative, and drive to act.',
    },
    hammerProfile: {
      title: 'Hammer Profile: Wood Element · Anger & Assertion',
      elementEmotion: 'Flexible movement, creative vision, advance & retreat vs. impotent rage, rigidity, or retreat',
      coreTheme:
        '“The will to assert is Kidney Yang, the nourishment to assert is Earth, and the means to assert is Wood.” Mobilizes primeval rebirth into purposeful earthly manifestation; the single underlying factor is flexibility.',
      yinAspect:
        'Liver Yin & Blood provide nourishing flexibility, depth, tranquility, and constructive problem-solving dreams (11 PM–3 AM).',
      yangAspect:
        'Liver Yang drives outward initiative, purposeful movement, and the dynamic balance of knowing when to advance and when to retreat.',
      imbalancePatterns: [
        '“If the antithesis of being is death, the suppression of being is rage.” Muscle-bound contraction (especially neck=spite, thighs=sexual defense); nightmares of anger, violence, or being unable to move/shout.',
        'Liver Yang Excess: chip on shoulder, expects domination, cannot relax even when ill, rigid, driven without joy, stormy controlling relationships, passive-aggressive undermining, or overreaching to failure.',
        'Liver Yang Inhibited: fear of humiliation/disapproval upon asserting oneself (public speaking, exams), masked by negativity, low-grade irritability, guilt, and feelings of worthlessness.',
        'Liver Yin Imbalance: constitutional lack of aggressive drive; turns retreat into a virtue (martyrs/pacifists), warm and gentle yet anxious around struggle, turns aggression inward as silent-protest depression (extreme: catatonia).',
      ],
      clinicalQuotes: [
        '“The critical issue is movement and direction. The single underlying factor is flexibility.”',
        '“In a healthy state the dreams, especially between 11–3 a.m., are problem solving.”',
      ],
    },
    linkedPointCodes: ['LV 1', 'LV 3', 'LV 13', 'LV 14', 'GB 1', 'GB 20', 'GB 21', 'GB 30', 'GB 41', 'GB 44'],
  },
];
