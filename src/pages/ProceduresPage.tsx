import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ChevronDown, ChevronRight } from 'lucide-react';
import 'animate.css/animate.min.css';
import BeforeAfterFade from '../components/BeforeAfterFade';
import beforeImg from '../assets/Copy of Preop.jpg';
import afterImg from '../assets/Postop 3.jpg';
import fixedImage from '../assets/CXR.jpg';



const afterTexts = [
  "Before surgery: ",
  "After Surgery: ",
];

  const procedures = [
    {
      id: 'bronchoscopy',
      name: 'Bronchoscopy',
      description: 'Minimally invasive procedure to examine the airways',
      details: `Bronchoscopy is a procedure that allows doctors to look inside your windpipe (trachea) and smaller airways (bronchi). Thoracic surgeons perform bronchoscopy using a straight tube, and this is done while you are fully asleep under general anaesthetic.`,
      subsections: [
        {
          title: 'Uses of Bronchoscopy',
          content: [
            '• Routine inspection of the airway before thoracic surgery to check for problems and clear mucus',
            '• Biopsy: taking tissue samples',
            '• Removal of foreign objects',
            '• Laser treatment for certain cancers, reopening blocked airways, and sealing bleeders',
            '• Removal and sealing of airway tumors using laser',
            '• Extra procedures to unblock or widen the airway (e.g. dilatation, tissue removal, stent placement)',
            '• Emergency relief for severe narrowings or bleeding in the airway, especially due to lung tumors'
          ]
        },
        {
          title: 'Recovery After Bronchoscopy',
          content: [
            'Most people are admitted the day of the procedure and go home later the same day.',
            'You may feel tired after general anaesthetic—rest is advised.',
            'Work from home is allowed, but do not work outdoors or drive for 48 hours.',
            'Sore throat is common, usually resolves in a few days. Use painkillers if necessary.',
            'An overnight hospital stay may be required if extra procedures are performed.',
            'Emergency bronchoscopies always require post-procedure hospitalization for monitoring.'
          ]
        },
        {
          title: 'Risks of Bronchoscopy',
          content: [
            '**Minor or More Common Risks**',
            'Mild coughing with some blood for a few days (normal)',
            'Hospital stay or another procedure required if there is significant bleeding',
            'Possible damage to teeth, lips, or gums',
            'Temporary drop in oxygen levels, especially in those with prior breathing difficulty',
            '',
            '**More Serious, Rare Risks**',
            'Small hole in the airway (perforation)',
            'Pneumothorax (collapsed lung) which may need a chest drain and hospital care'
          ]
        },
        {
          title: 'Extra Procedures During Bronchoscopy',
          content: [
            '**Biopsy**',
            'Small samples of tissue are taken to help diagnose airway lumps.',
            '',
            '**Dilatation**',
            'A balloon device is passed and inflated to widen narrowed airways.',
            'Narrowings can recur and require repeated dilatation; surgery may offer a long-term solution.',
            '',
            '**Tissue Removal and Laser**',
            'Tissue is removed to clear a blockage, often combined with laser treatment.',
            'Both may cause minor bleeding; heavy bleeding is rare but can require transfusion or, in extreme cases, may be fatal if a major vessel is damaged.',
            '',
            '**Stents**',
            'Tubes inserted after dilatation to help keep airways open, often for symptom relief in lung cancer.',
            'Possible issues: stent displacement, mucus clearance difficulty, tissue overgrowth, and very rarely, erosion into the airway or oesophagus.'
          ]
        },
        {
          title: 'Alternatives to Bronchoscopy and Surgery',
          content: [
            'Either',
            '• Relying on existing tests (e.g., scans)',
            '• Repeating prior tests',
            '• Close observation without intervention',
            '',
            '',
            'Alternative treatments may include:',
            '',
            '• Radiotherapy',
            '• Chemotherapy',
            '• Palliative care',
            '',
            ' You are always welcome to seek a second opinion.','It is your choice whether to go ahead with surgery or choose another kind of treatment.',' We will respect your wishes and support you in choosing the treatment that suits you.'

          ]
        },
     {
      title: 'Patient Story',
      content: [
        '<iframe width="100%" height="100%" src="https://www.youtube-nocookie.com/embed/eHAjnX959Dc?si=3ZOowF2qNTmfDjwa" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>'
      ]
    }
      ]
    },
{
  id: 'chest-wall-surgery',
  name: 'Chest Wall Surgery',
  description: 'Specialist surgeries involving removal and reconstruction of chest wall structures affected by cancer, infection, trauma, or tumors.',
  details: `Chest wall surgery covers operations on ribs, diaphragm, breastbone, muscles, and parts of spine bones. Diseased areas are removed and the resulting gaps supported with metal plates, plastic meshes, or muscle flaps. It may be combined with lung resections such as lobectomy. Procedures are tailored to the patient and performed at specialist centers.`,
  subsections: [
    {
      title: 'Indications for Chest Wall Surgery',
      content: [
        'Lung cancer spreading to ribs or adjacent spine requiring resection of lung and affected bones.',
        'Infection or tumors damaging the breastbone needing partial removal.',
        'Lumps in ribs, cartilage, or chest muscles.',
        'Congenital, inflammatory, infectious, or traumatic chest wall disorders (less common).'
      ]
    },
    {
      title: 'Surgical Procedure',
      content: [
        '**Removal of disease:**',
        '• May include lobectomy or wedge resection if lung involved.',
        '• Sections of ribs, breastbone, spine, muscles, or diaphragm removed as necessary.',
        '• Extent of resection may be uncertain until surgery due to limitations of imaging.',
        '',
        '**Supporting the gap:**',
        '• Small gaps may be closed by stitching.',
        '• Larger defects often require reinforcement with metal plates or plastic mesh covered by muscles and skin.',
        '• In infected cases, muscle flaps like latissimus dorsi or pectoralis major are used to fill the gap ("flap" surgery).',
        '• Multidisciplinary teams including thoracic, spinal, and plastic surgeons collaborate for best outcomes.'
      ]
    },
    {
      title: 'Recovery',
      content: [
        'Recovery varies according to surgery extent.',
        'Post-lung and rib resection recovery is similar to lobectomy, often with less pain than expected.',
        'Flaps require close monitoring for blood supply; blood-thinning medications prevent clots but increase bleeding risk.',
        'Arm movements and activity may be limited initially to protect flaps.',
        'Metal or plastic supports are monitored for infection risk.'
      ]
    },
    {
      title: 'Risks',
      content: [
        'General thoracic surgery risks apply.',
        'Chest wall resection mortality is low (~0.4%).',
        '',
        'If lung is removed:',
        '• Air leak is common and may require chest drain for days to weeks.',
        '• Temporary kidney function decline usually improves with fluids.',
        '• Shortness of breath may occur, higher in those with lung disease, possibly needing oxygen.',
        '• Severe breathing difficulty may require ventilator support; prolonged ventilation may necessitate tracheostomy.',
        '• Bronchopleural fistula may develop, requiring antibiotics and possibly further surgery.',
        '• Rare chyle leak may occur, potentially requiring dietary changes or surgery.',
        '',
        'Specific to metal/plastic supports:',
        '• Infection may necessitate removal of hardware and prolonged antibiotics.',
        '',
        'Specific to flaps:',
        '• Flap failure due to loss of blood supply may require flap removal and alternative reconstruction.'
      ]
    },
    {
      title: 'Alternatives to Surgery',
      content: [
        'Depends on individual circumstances.',
        'Non-cancer patients may elect to live with the condition or take more time before deciding.',
        'Cancer patients unfit or unwilling for surgery may consider:',
        '• Radiotherapy',
        '• Chemotherapy',
        '• Palliative care',
        '',
        'Your choice will be supported and respected. Second opinions encouraged.'
      ]
    }
  ]
}
,
{
  id: 'collapsed-lung',
  name: 'Collapsed Lung (Pneumothorax)',
  description: 'Collapse of the lung due to air leaking into the pleural space, causing breathing difficulty and chest pain.',
  details: `A pneumothorax occurs when air leaks out of the lung into the space around it, causing the lung to collapse. Small pneumothoraces may heal on their own, but some do not or recur. A chest drain can remove the air; if this fails or recurrences happen, surgery may be needed to re-inflate the lung and prevent further collapse. Thoracic surgeons manage these cases, especially those requiring surgery or difficult to treat pneumothoraces.`,
  subsections: [
    {
      title: 'Causes of Pneumothorax',
      content: [
        'Trauma, including medical procedures (rarely requiring surgery, low recurrence risk without trauma).',
        'Underlying lung diseases (e.g., COPD, cystic fibrosis, asthma, tuberculosis).',
        'Smoking.',
        'Young tall men are more at risk.',
        'Young women may experience catamenial pneumothorax related to their menstrual cycle.'
      ]
    },
    {
      title: 'The Operation',
      content: [
        'Surgery is usually keyhole (VATS) with patient on side and arm raised.',
        'Up to 4 small incisions (~5 cm) are made for instruments and camera.',
        'Leaking lung tissue (blebs or bullae) are removed using staples.',
        'Lung tissue is removed through an incision; wounds closed with dissolvable stitches.',
        '1-2 chest drains are placed to remove air and fluid.',
        'If keyhole surgery is not feasible, open surgery (thoracotomy) with a longer incision between ribs is done.',
        'In cases of recurrent pneumothorax or if patient plans scuba diving, open technique may be preferred.'
      ]
    },
    {
      title: 'Preventing Recurrence',
      content: [
        'Abnormal lung bubbles (blebs or bullae) that cause air leaks are removed.',
        'Pleurodesis: making lung stick to chest wall by removing pleura or applying sterile talc powder to prevent future collapse.'
      ]
    },
    {
      title: 'Recovery',
      content: [
        'Recovery guidance follows general thoracic surgery protocols.',
        'Women with catamenial pneumothorax may benefit from hormonal treatment to prevent ovulation (managed by gynecologists).',
        'Special precautions apply if planning to fly or scuba dive:',
        '• Fly only after chest X-ray shows complete resolution and waiting 1 week (or 2 weeks after traumatic pneumothorax).',
        '• Scuba diving is contraindicated without surgery on both sides, normal lung function, and normal chest CT; specialist assessment is required.'
      ]
    },
    {
      title: 'Risks',
      content: [
        'General risks of thoracic surgery apply.',
        'Recurrence rates:',
        '• Without surgery, 20-30 in 60 without specific cause, 24 in 60 with lung disease.',
        '• With VATS surgery, recurrence risk is about 3 in 60.',
        'Recurrence may occur years later or on the opposite side.',
        'Prolonged air leak after surgery may require longer chest drain and outpatient care; higher risk if lung disease is present.'
      ]
    },
    {
      title: 'Alternatives to Surgery',
      content: [
        'Surgery is optional; patients may choose other treatments.',
        'If surgery is declined, options include:',
        '• Continued use of chest drains to allow lung to heal, which can take weeks.',
        '• Talc pleurodesis via chest drain (less effective than surgical pleurodesis but does not require general anesthesia).',
        '• Observation and supportive care.',
        'We respect your choices and support you in selecting suitable treatment. Second opinions are encouraged.'
      ]
    }
  ]
}
,
{
  id: 'diaphragm-paralysis',
  name: 'Diaphragm Paralysis',
  description: 'Central Tendon Fixation(CTF) is a minimally invasive robotic surgical procedure designed to treat diaphragm paralysis and eventration, improving lung function and breathing.',
  details: `The diaphragm is a large, dome-shaped muscle separating the chest from the abdomen and plays a key role in breathing by moving up and down with each breath.

Diaphragm Paralysis means one side of the diaphragm is not moving properly, often due to nerve injury. Diaphragm Eventration refers to thinning or weakening of the diaphragm muscle, causing it to balloon upwards abnormally. Both reduce diaphragm contraction, making breathing difficult and reducing lung function.

Symptoms include shortness of breath (particularly lying down or during exertion), recurrent chest infections, fatigue, reduced exercise tolerance, and difficulty sleeping due to breathlessness.`,

  subsections: [
    {
      title: 'What is Central Tendon Fixation?',
      content: [
        'Central Tendon Fixation is an award-winning, minimally invasive robotic surgical procedure designed to allow the functioning side of the diaphragm to compensate for the paralysed or eventrated side.',
        'It involves fixing the central tendon—the strongest part of the diaphragm—to the ribs, bypassing the diseased side.',
        '',
        'The technique was recognized with a Video Prize by the Society of Cardiothoracic Surgeons of Great Britain and Northern Ireland in 2021.',
        'For a demonstration, see the MMCTS video publication:',
        'https://m.youtube.com/watch?v=Kgj_uacRAOo',
        'https://scts.org/professionals/education/scts_education_operative_video.aspx'
      ]
    },
    {
      title: 'How is the Procedure Done?',
      content: [
        'The surgery is performed under general anaesthesia using a robotic-assisted technique.',
        'Tiny incisions are used to fold and stitch (plicate) the floppy or raised diaphragm.',
        'The central tendon is precisely fixed to the ribs so the normal opposite side compensates for the diseased side.',
        'No large cuts are needed.',
        'Most patients go home within 1–3 days.'
      ]
    },
    {
      title: 'Benefits of Central Tendon Fixation',
      content: [
        'Improved breathing and lung function.',
        'Long-term outcomes persist with minimal recurrence, as demonstrated by X-rays over 2 years.',
        'Quick recovery due to the keyhole robotic approach.'
      ]
    },
    {
      title: 'Risks of the Procedure',
      content: [
        'Potential risks include:',
        '• Fluid collection around the sutures causing lung compression; drains are left in place until fluid reduces (usually 1–2 weeks). Patients may go home with a mobile flutter bag and have weekly outpatient follow-ups until drain removal.',
        '• Irregular heartbeats which usually settle over time but may require medication.',
        '• Rare risks of bleeding, infection, pain, nerve irritation, or lung/bowel injury, especially uncommon with experienced surgeons.'
      ]
    },
    {
      title: 'Why Robotic Surgery?',
      content: [
        'Enhanced precision and control during surgery.',
        'Smaller incisions and faster healing.',
        'Reduced pain and better cosmetic outcome.'
      ]
    },
    {
      title: 'Expected Results',
      content: [
        'Most patients report significant improvements in breathing.',
        'Ability to return to normal daily activities and exercise.',
        'Fewer infections and better sleep.',
        'Your surgeon will guide you through expected outcomes based on your individual case.'
      ]
    },
    {
      title: 'Long Term Outcomes for CTF',
      content: [
        '(This section can include comparative data or tables depicting benefits of Central Tendon Fixation compared to plication and nerve transplantation, as per clinical evidence available.)'
      ]
    },
    {
      title: 'Patient Story',
      content: [
        'For a patient perspective, see:',
        '<iframe width="100%" height="100%" src="https://www.youtube-nocookie.com/embed/85JEzvIUbxg?si=7Ym0ATRb-S6Q9gGM" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>'
      ]
    }
  ]
}
,
{
  id: 'empyema',
  name: 'Empyema (Decortication)',
  description: 'Surgical treatment for infected fluid and fibrous peel trapping the lung in the pleural space.',
  details: `Empyema is infected fluid or pus in the pleural space, often caused by pneumonia. If untreated, fibrous tissue can develop after about two weeks, forming a thick peel (like orange peel) that traps the lung and prevents proper expansion. Most patients feel very unwell with empyema.`,
  subsections: [
    {
      title: 'How is Empyema Treated?',
      content: [
        'Antibiotics may help clear infected fluid.',
        'Chest drains are used to remove infected fluid.',
        'If fluid and infection persist, a keyhole operation (VATS) may be performed to clear infection.',
        'When fibrous peel forms or keyhole surgery is insufficient, a larger operation called decortication is needed to free the lung.',
        'In difficult or recurrent infections, a surgical "window" may be created by removing part of a rib to allow fluid drainage; this opening is temporarily covered by a bag and closed later.'
      ]
    },
    {
      title: 'What Does Surgery Involve?',
      content: [
        '**Keyhole Surgery (VATS):**',
        '• Performed under general anaesthesia with patient on their side, arm raised.',
        '• Up to 4 small incisions (~5 cm) for instruments and camera.',
        '• Removal of infected fluid and fibrous tissue.',
        '• Muscles and skin stitched closed at end.',
        '',
        '**Open Surgery (Thoracotomy):**',
        '• Longer incision under shoulder blade between ribs.',
        '• Ribs parted, sometimes one rib cut (not removed).',
        '• Removal of infected fluid and thick fibrous peel from lung surface to free lung expansion.',
        '• Ribs secured with strong stitches; muscles and skin closed.',
        '',
        'One or two chest drains are placed to remove fluid or air, secured with stitches.'
      ]
    },
    {
      title: 'Window Procedure',
      content: [
        'Part of a rib is removed creating an opening in the chest wall.',
        'Skin and muscle are arranged to keep the hole open for fluid drainage.',
        'A bag covers the opening to collect fluid.',
        'The opening can be closed once infection resolves.'
      ]
    },
    {
      title: 'Recovery',
      content: [
        'Recovery time varies; patients recover at their own pace.',
        'Continued antibiotics may be required after surgery, sometimes intravenously at home for weeks.',
        'Breathing exercises are important to aid lung function and infection clearance.'
      ]
    },
    {
      title: 'Risks',
      content: [
        'General thoracic surgery risks apply.',
        '',
        '**Common minor risks:**',
        '• Air leak into chest drain for days to weeks; may require prolonged drainage and outpatient follow-up.',
        '• Temporary kidney function decline, usually resolving with fluids.',
        '',
        '**Major less common risks:**',
        '• Severe shortness of breath needing ventilator support (mask or intubation with sedation).',
        '• Prolonged ventilation may require temporary tracheostomy until breathing improves.',
        '• Empyema carries a 15-20% risk of death if untreated; surgical mortality is approximately 2%.',
        '• Overall, 98% of patients survive surgery.'
      ]
    },
    {
      title: 'Alternatives to Surgery',
      content: [
        'Surgery is often lifesaving.',
        'Antibiotics are used regardless of surgery.',
        'For patients unfit or unwilling for surgery, alternatives include:',
        '• Medication via chest drain to break down fibrous tissue (best if given early).',
        '• Prolonged chest drain placement to manage infection.',
        '• Palliative care.',
        'Discuss treatment options with your specialist team to choose the best approach.'
      ]
    }
  ]
}
,
{
  id: 'hyperhidrosis',
  name: 'Hyperhidrosis and Robotic Selective Dorsal Sympathectomy (rSDS)',
  description: 'Excessive sweating affecting specific areas such as palms, armpits, and face, and a modern surgical treatment option.',
  details: `Hyperhidrosis causes uncontrollable sweating in certain body parts including the hands (palmar), armpits (axillary), and face (facial flushing). 
  This can seriously affect social life, work, and confidence.
  Robotic Selective Dorsal Sympathectomy (rSDS) is a minimally invasive surgery that targets only the nerves causing excessive sweating to provide effective relief with fewer side effects (less Compensatory Sweating-CS) than traditional surgery.`,
  subsections: [
    {
      title: 'Types of Hyperhidrosis',
      content: [
        'Palmar hyperhidrosis: Excessive sweating of the hands or palms.',
        'Axillary hyperhidrosis: Excessive sweating of the armpits.',
        'Facial hyperhidrosis: Excessive facial sweating or blushing.'
      ]
    },
    {
      title: 'Causes',
      content: [
        'Caused by an overactive sympathetic nervous system which controls sweat glands.',
        'Likely related to genetic factors and abnormal nerve signals in the thoracic sympathetic chain near the spine.',
        'Often begins in childhood or adolescence.'
      ]
    },
    {
      title: 'Surgical Treatment: Robotic Selective Dorsal Sympathectomy (rSDS)',
      content: [
        'Performed under general anaesthesia (you will be asleep and pain-free).',
        'Several small incisions (<1 cm) are made under one arm on the affected side.',
        'The lung on that side is temporarily deflated to provide space to work.',
        'A tiny camera (endoscope) and robotic instruments are inserted through the incisions.',
        'The surgeon uses robotic precision to cut only the nerves responsible for excessive sweating, preserving other nerves.',
        'The lung is reinflated and the incisions closed with stitches.',
        'A small drainage tube may be placed temporarily.',
        'The procedure usually takes 1 hour and is performed staged with 12 weeks between each side to minimise CS.'
      ],
      procedureDetails: {
        anesthesia: 'General anesthesia',
        approach: 'Small incisions (<1 cm) with robotic instrument insertion',
        duration: '1–3 hours',
        hospitalStay: 'Usually same-day discharge or overnight observation',
        recovery: 'Most patients return to normal activities within one week'
      }
    },
    {
      title: 'Success Rates and Recovery',
      content: [
        'Surgery success rates: approximately 98-99% for palmar hyperhidrosis, 75% for armpit sweating, with variable outcomes for facial sweating.',
        'Most patients can go home the same day.',
        'Driving should be avoided for 24 hours after surgery.',
        'Return to work usually occurs within 2 days to one week.',
        'Sensation changes such as numbness or mild discomfort around the chest, armpit, or upper back are common and usually resolve in a few weeks.'
      ]
    },
    {
      title: 'Benefits Compared to Traditional Surgery',
      content: [
        'Robotic technology allows highly precise targeting of nerve branches responsible for sweating.',
        'Selective cutting reduces nerve damage to non-target areas.',
        'Significantly lowers the risk of compensatory hyperhidrosis, which occurs in up to 80% of patients after traditional sympathectomy, but as low as about 2% with rSDS.',
        'Lower rates of complications like Horners syndrome (droopy eyelid).'

      ]
    },
    {
      title: 'Risks and Side Effects',
      content: [
        'Mild air leaks around the lung or under the skin can occur and generally resolve on their own.',
        'Slow heart rate is rare (<1%).',
        'Horners syndrome may occur in around 1% of cases and can be temporary or permanent.',
        'Compensatory sweating in other body areas is the most common side effect but is much less frequent and less severe with rSDS.',
        'Pain or discomfort in the chest and armpit area is typical but manageable with pain medication.'
      ]
    },
    {
      title: 'Non-Surgical Options',
      content: [
        'Before considering surgery, non-invasive treatments such as topical antiperspirants, oral medications, Botox injections, iontophoresis (electrical therapy), and laser treatments should be explored.',
        'Consultation with a dermatologist is recommended for these options.'
      ]
    },
    {
      title: 'Is rSDS Right for You?',
      content: [
        'Suitable for patients with severe palmar, axillary, or facial hyperhidrosis who have tried conservative treatments without sufficient relief.',
        'Preferred if you want a long-term solution with a lower risk of side effects.',
        'A detailed consultation with a thoracic surgeon will determine if you are a good candidate.'
      ]
    },
    {
      title: 'Summary',
      content: [
        'Primary hyperhidrosis can greatly impact your quality of life but robotic selective dorsal sympathectomy offers an effective minimally invasive option.',
        'This procedure carefully targets the nerves causing sweating, reduces side effects, and provides lasting relief.',
        'If unwanted sweating controls your life, speak with a specialist to discuss whether rSDS could help restore your confidence and comfort.'
      ]
    },
        {
      title: 'Patient Story',
      content: [
        '<iframe width="100%" height="100%" src="https://www.youtube-nocookie.com/embed/7G4LbkMDbjc?si=4lAJfnHyTnDFTmsh" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>'
      ]
    }
  ]
}
,
{
  id: 'lobectomy-and-segmentectomy',
  name: 'Lobectomy and Segmentectomy',
  description: 'Surgical removal of lung lobes or segments for treatment of lung tumors, performed via keyhole or open surgery.',
  details: `Lobectomy involves removing one third to one half of a lung, along with nearby lymph glands. Segmentectomy removes a smaller portion of lung, often used for small tumors or when lung reserve is limited. Both surgeries are performed under general anesthesia and can be done via keyhole (VATS or robotic) or open thoracotomy. Surgery typically lasts 1 to 3 hours.`,
  subsections: [
    {
      title: 'What Does Lobectomy or Segmentectomy Involve?',
      content: [
        '**Keyhole Surgery (VATS or Robotic):**',
        '• Up to 4 small incisions (8-12 mm each).',
        '• One incision may be enlarged to remove the lung tissue.',
        '• Instruments and a camera enter the chest through incisions.',
        '• Muscles and skin closed with dissolvable stitches.',
        '• Benefits include less pain, quicker recovery, shorter hospital stay, smaller scars, faster return to normal activities.',
        '',
        '**Open Surgery (Thoracotomy):**',
        '• One longer incision under the shoulder blade between two ribs.',
        '• Ribs are parted, sometimes a rib is cut (not removed) for access.',
        '• Ribs are reattached with strong stitches; muscles and skin closed afterward.',
        '',
        'During surgery you lie on your side with your arm raised. Blood vessels and bronchus to the affected lobe are identified and sealed with special staples.',
        'If done for lung cancer, lymph glands are removed for staging.',
        'One or two chest drains are inserted and secured with stitches to remove air or fluid.'
      ]
    },
    {
      title: 'Recovery',
      content: [
        'Typical hospital stay is 1 to 5 days; individual recovery pace varies, so do not worry if you need more time.',
        'General recovery advice applies, including sections on Pain control and Exercise and physiotherapy.'
      ]
    },
    {
      title: 'Risks',
      content: [
        'General thoracic surgery complications apply.',
        '',
        '**More common minor risks:**',
        '• Air leaks into chest drain for a few days are common; sometimes prolonged leakage requires ongoing management and outpatient follow-up.',
        '• Temporary kidney function decline usually improves with fluids.',
        '',
        '**Less common major risks:**',
        '• Increased shortness of breath post-surgery, especially if pre-existing lung disease exists, possibly requiring home oxygen.',
        '• Severe breathing difficulty may require ventilator support via face mask or tracheal intubation under sedation.',
        '• Prolonged ventilation may necessitate temporary tracheostomy, removed after breathing improves.',
        '• Bronchopleural fistula (hole near staples) may develop, usually from infection; may require antibiotics and further surgery.',
        '',
        'Survival: about 99 in 100 survive 1 month after surgery; individual risk depends on overall health.'
      ]
    },
    {
      title: 'Alternatives to Surgery',
      content: [
        'Lobectomy and segmentectomy offer the best chance of cure in early-stage lung cancer.',
        'Discuss options with your medical team including Lung Cancer Nurse and GP.',
        'If surgery is unsuitable or declined, alternatives include:',
        '• Radiotherapy',
        '• Chemotherapy',
        '• Radiofrequency ablation',
        '• Palliative care',
        '',
        'Lobectomy can also be performed for long-term lung infections, with continuing medical management as an alternative.',
        'Emergency lobectomy may be necessary for life-saving bleeding control.',
        '',
        'If bronchoscopy to confirm diagnosis is declined, alternatives include:',
        '• Using existing tests (e.g., scans) for diagnosis',
        '• Repeating tests',
        '• Close observation',
        '',
        'You are supported in choosing treatment that suits you, and second opinions are welcomed.'
      ]
    }
  ]
}
,
    {
      id: 'lung-biopsy',
      name: 'Lung Biopsy',
      description: 'Surgical procedure to obtain lung tissue for diagnosis.',
      details: `A surgical lung biopsy is an operation to get samples of lung tissue. It helps diagnose types of lung disease but does not alleviate symptoms. This procedure is performed under general anesthetic and is a more extensive procedure than needle biopsies, requiring a recovery period.`,
      subsections: [
        {
          title: 'What is a Surgical Lung Biopsy?',
          content: [
            'A surgical lung biopsy is an operation to obtain lung tissue samples for diagnosis.',
            'It is used to diagnose types of lung disease but does not help with symptoms.',
            'The operation is performed under general anesthetic, with you fully asleep.',
            'This is a more extensive procedure than needle biopsies, so allow time for recovery.'
          ]
        },
        {
          title: 'The Surgical Procedure',
          content: [
            '**Keyhole (VATS) Operation:**',
            'Usually takes about 1 hour.',
            'You lie on your side with your arm raised.',
            '1-3 small cuts (about 1 cm each) are made for instruments and a small camera.',
            'Special staples are used to cut and seal parts of the lung for testing.',
            'Lung pieces are removed through one of the small cuts.',
            'Wound is closed with dissolvable stitches.',
            'A chest drain is inserted and secured with a stitch to remove fluid or air from around the lung.',
            '',
            '**Open Surgery (Thoracotomy) - If Needed:**',
            'A larger incision may be required if problems arise during the keyhole procedure.',
            'This incision is made under the shoulder blade, between two ribs.',
            'Ribs are parted to access the chest; rarely, one rib may be cut for more space (ribs are not removed).',
            'Ribs are re-secured with strong stitches, and muscles/skin are also stitched.'
          ]
        },
        {
          title: 'Recovery After Surgery',
          content: [
            'Most people go home between 1 and 4 days after surgery.',
            'You will receive instructions for post-operative care and follow-up.'
          ]
        },
        {
          title: 'Getting Your Results',
          content: [
            'Results are usually sent to your referring doctor.',
            'Basic lab tests take at least 2 weeks, but final results may take longer.',
            'Once available, treatment next steps will be discussed with you in clinic.'
          ]
        },
        {
          title: 'Risks of Surgical Lung Biopsy',
          content: [
            '**Minor or More Common Risks**',
            '**Air Leaks:** Common for a few days after surgery; occasionally lasts weeks, requiring a chest drain until it settles. You may go home with the drain and return for check-ups.',
            '**Wound Infections:** Rare.',
            '**Lung Infections:** Uncommon; early mobilization and breathing exercises help prevent this.',
            '**Heart Rhythm Changes:** Can occur but usually resolve on their own; medication may be needed.',
            '',
            '**Major, Less Common Risks**',
            '**Mortality:** The risk of not surviving the procedure is less than 1 in 100.'
          ]
        },
        {
          title: 'Alternatives to Surgical Biopsy',
          content: [
            'A diagnosis helps guide treatment and understand disease progression (symptoms, life expectancy).',
            'If you choose not to have an operation for diagnosis, other options include:',
            '• Relying on existing tests (e.g., scans) to determine the most likely diagnosis.',
            '• Repeating a previous test.',
            '• Continuing close observation without intervention.',
            '',
            'It is your choice whether to proceed with surgery or choose another kind of treatment.',
            'We will respect your wishes and support you in choosing the treatment that suits you.',
            'You are always welcome to seek a second opinion.'
          ]
        }
      ]
    },
{
  id: 'lung-volume-reduction-surgery',
  name: 'Lung Volume Reduction Surgery',
  description: 'A surgical procedure to treat emphysema by removing the most overinflated and diseased parts of the lung to improve breathing.',
  details: `Lung volume reduction surgery (LVRS) is an operation that removes the most diseased and overinflated parts of the lungs in people with severe emphysema. This allows the healthier lung tissue to expand and work better, making breathing easier and improving lung function. An alternative to surgery is insertion of one-way Zephyr valves, which collapse the poorly functioning lung areas via a scope through the airways.`,
  subsections: [
    {
      title: 'Why is Lung Volume Reduction Surgery Recommended?',
      content: [
        'To improve breathing by removing the most damaged parts of the lung caused by emphysema.',
        'This can improve symptoms of breathlessness, increase exercise ability, and prolong life in selected patients.',
        'Only certain patients benefit, so a detailed specialist assessment is done before considering surgery or valve treatment.'
      ]
    },
    {
      title: 'What Does the Procedure Involve?',
      content: [
        '1. **Surgery:** Usually done as keyhole surgery (Video-Assisted Thoracoscopic Surgery - VATS).',
        '   • You lie on your side with your arm raised.',
        '   • 1 to 3 small incisions (~1 cm each) are made for instruments and a small camera.',
        '   • Special staples cut and seal the diseased lung tissue which is then removed through one of the incisions.',
        '   • Wounds are closed with dissolvable stitches.',
        '   • One or two chest drains are inserted at the end of surgery to remove fluid or air around the lung.',
        '',
        '2. **Zephyr Valves:**',
        '   • Performed under general anesthesia using a scope inserted via the mouth into the airways.',
        '   • One-way valves are deployed in targeted parts of the lung causing those areas to collapse.',
        '   • This allows healthier lung tissue to expand.',
        '   • You wake up and return to the ward after the procedure.'
      ]
    },
    {
      title: 'Recovery After Procedure',
      content: [
        'It may take weeks for the lungs to fully adjust after treatment.',
        'During recovery you may experience coughing, pain, and breathlessness which typically resolve within 30 to 90 days.',
        'Hospital stay usually ranges from 4 to 10 days but varies by individual.',
        'Recovery guidelines for hospital and home care after lung volume reduction surgery apply.'
      ]
    },
    {
      title: 'Risks of the Procedures',
      content: [
        '**Minor & More Common Risks:**',
        '• Air leak from the lung into the chest drain is common and may persist for days or weeks.',
        '  - Sometimes you may go home with the chest drain and return for check-ups until it settles.',
        '• Exacerbation of usual emphysema symptoms such as increased mucus and wheezing.',
        '',
        '**Major & Less Common Risks:**',
        '• Severe breathing flare-ups requiring ventilator support via face mask (non-invasive) or tube in the windpipe (invasive).',
        '• If long-term ventilation is needed, a temporary tracheostomy (a tube inserted through the neck) may be required.',
        '• Lung volume reduction surgery carries a high risk; approximately 1 in 20 patients die from the surgery (5% mortality), so benefits must be weighed carefully.'
      ]
    },
    {
      title: 'Usual Care for Emphysema',
      content: [
        'Most people with emphysema do not undergo surgery.',
        'Usual care includes:',
        '• Not smoking',
        '• Exercise programs to improve lung function',
        '• Use of appropriate medications including inhalers',
        '• Managing flare-ups at home or with medical help',
        '• Healthy diet',
        '• Oxygen or ventilator support at home if needed',
        '',
        'Even with surgery or valve treatment, these aspects of care remain important.'
      ]
    },
    {
      title: 'Patient Story and Further Information',
      content: [
        'A patient-friendly video about lung volume reduction surgery is available at:',
        '<iframe width="100%" height="100%" src="https://www.youtube-nocookie.com/embed/Z6m6ZXm0k74?si=Gl2cKO0TH83X9AXR" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>'
      ]
    }
  ]
}

,
{
  id: 'lung-wedge',
  name: 'Lung Wedge',
  description: 'Surgical removal of a small, wedge-shaped portion of lung tissue, usually to remove a suspicious lesion for diagnosis or treatment.',
  details: `Lung wedge resection removes a small triangular "pizza slice" of lung from the outer part of the lung, typically to remove a shadow or lesion seen on scans for testing. It is performed under general anaesthetic using minimally invasive techniques through three keyhole incisions, each less than a centimeter. Long instruments or robotic arms guide removal, sometimes aided by infrared imaging for small lesions. After tissue removal, a chest drain is placed in one incision, and the others are closed.`,
  subsections: [
    {
      title: 'What is Lung Wedge Used For?',
      content: [
        'To remove suspicious lung lesions seen on scans for diagnosis or treatment.',
        'Minimally invasive video-assisted thoracoscopic surgery (VATS) or robotic surgery is commonly used.',
        'Three small keyhole incisions (less than 1 cm) allow instrument access and visualization.',
        'Infrared technology may be used to locate smaller lesions.',
        'The wedge of lung tissue is removed through one incision.',
        'A chest drain is inserted to remove air or fluid post-surgery.'
      ]
    },
    {
      title: 'Recovery',
      content: [
        'Most patients are admitted the day before or day of surgery.',
        'Hospital stay typically ranges from 1 to 3 days; discharge usually follows chest drain removal.',
        'Some patients may go home with the chest drain to have it removed later as an outpatient.',
        'Painkillers can be used at home as needed.'
      ]
    },
    {
      title: 'Risks',
      content: [
        '**Minor risks:**',
        '• Air leaks into the chest drain for a few days are common; sometimes air leaks last weeks requiring prolonged drainage and outpatient follow-up.',
        '• Wound infections are rare.',
        '• Lung infections are uncommon; early mobilization and breathing exercises help prevent this.',
        '• Temporary irregular heartbeats can occur but usually resolve on their own; medication may sometimes be required.',
        '',
        '**Major, less common risks:**',
        '• Risk of death from surgery is under 1 in 500, usually related to other health conditions such as heart or kidney problems.'
      ]
    },
    {
      title: 'Alternatives to Surgery',
      content: [
        'If you decline surgery for diagnosis or treatment, surveillance with scans can monitor lesion changes.',
        'Lesions that resolve are likely infections; stable lesions still carry risk of future growth.',
        'Other options include:',
        '• Relying on existing tests such as imaging.',
        '• Repeating previous tests.',
        '• Close observation without intervention.',
        'If surgery is unsuitable or declined, treatment alternatives include:',
        '• Radiotherapy',
        '• Chemotherapy',
        '• Palliative care',
        '',
        'Discuss your choices with your healthcare team. Your preferences and second opinions are supported.'
      ]
    }
  ]
}
,
{
  id: 'metastasectomy',
  name: 'Metastasectomy',
  description: 'Surgical removal of lung metastases (tumors spread from other organs) using keyhole surgery.',
  details: `Metastasectomy is a surgical procedure to remove tumors that have spread to the lung from another organ. It is typically done under general anaesthesia through three small keyhole incisions (less than 1 cm each). Long instruments or robotic arms are used to locate and remove the tumor, sometimes guided by infrared technology for smaller lesions. The tumor is removed through one of the keyhole incisions. A chest drain is left in one incision while the others are closed.`,
  subsections: [
    {
      title: 'What is a Metastasectomy?',
      content: [
        'Performed under general anaesthesia.',
        'Typically three keyhole incisions, each less than 1 cm.',
        'Long instruments or robotic arms used to locate and remove the tumor.',
        'Infrared technology may assist in detecting small lesions.',
        'Tumor removed through one of the keyhole incisions.',
        'A chest drain inserted in one incision; others are closed after surgery.'
      ]
    },
    {
      title: 'Recovery',
      content: [
        'Most patients are admitted the day before or the day of surgery.',
        'Typically discharged within 1 to 3 days after the procedure.',
        'If chest drain is removed, patients usually go home same day.',
        'Some may go home with the chest drain to have it removed later as outpatient.',
        'Painkillers can be used at home as needed.'
      ]
    },
    {
      title: 'Risks',
      content: [
        '**Minor risks:**',
        '• Air leak from the lung into the chest drain occurs in less than 1 in 20 patients.',
        '• Wound infections are rare.',
        '• Lung infections are uncommon; early mobilisation and breathing exercises help reduce risk.',
        '• Temporary irregular heartbeats may occur but usually resolve on their own; sometimes medication is needed.',
        '',
        '**Major, less common risks:**',
        '• Mortality risk is less than 1 in 500, usually related to other health problems like heart or kidney disease.'
      ]
    },
    {
      title: 'Alternatives to Surgery',
      content: [
        'If keyhole surgery is declined, close monitoring with scans may be chosen to observe lesion changes.',
        'Lesions that resolve might be infections; stable lesions carry risk of future growth.',
        'Other options to obtain diagnosis or treatment include:',
        '• Rely on existing tests such as scans.',
        '• Repeat previous tests.',
        '• Close observation.',
        'If surgery is unsuitable or declined, treatment alternatives include:',
        '• Radiotherapy',
        '• Chemotherapy',
        '• Palliative care.',
        '',
        'You can discuss all options with your medical team. Your choice will be respected, and support is available. Second opinions are welcome.'
      ]
    }
  ]
}
,
{
  id: 'pectus-and-brace',
  name: 'Pectus',
  description:
    'Pectus is a group of rib abnormalities that usually happen as the child grows. Depending on the type and age, treatment varies.',
  details: [],
  subsections: [
    {
      title: 'Initial Consultation involves:',
      content: [
        '1. Clinical assessment which includes the pectus severity and chest wall rigidity with specialized devices. This will guide further treatment (non-surgical vs surgical)',
        '',
        '2. Tests to assess the impact of the pectus on the heart and lung function',
        '',
        '3. Medical Photography',
        '',
        '4. Generic referral may be needed',
        '',
      ],
    },
    {
      title: 'Treatment Options',
      content: ['Surgery and non-surgical options are available depending on symptoms and severity.'],
    },
    {
      title: 'Non-Surgical Treatments',
      content: [
        '• Physiotherapy for postural and chest exercises',
        '• Counselling and talking therapies',
        '• Vacuum bell therapy',
        '• Bracing',
      ],
    },
    {
      title: 'Surgical Treatments',
      contentJSX: (
        <>
          <div>
            <p>Two main surgical techniques: the Nuss and Ravitch procedures, both done under general anaesthetic.</p>

            <p>• Ravitch Procedure:</p>
            <p>  - Involves an incision on the front of the chest (horizontal or vertical).</p>
            <p>  - Cartilages causing abnormal chest shape are cut away; breastbone is repositioned (forward or backward).</p>
            <p>  - A metal bar may be inserted to support the repair, or patients own muscles may be used.</p>
            <p>  - Small drains are placed to remove fluid for the first few days post-op.</p>
            <p>  - Suitable for asymmetric chest deformities.</p>

            <p>• Nuss Procedure:</p>
            <p>  - Minimally invasive with 2 small side chest incisions.</p>
            <p>  - A curved "U" shaped metal bar is inserted under the skin and behind the breastbone and then flipped to push the breastbone forward.</p>
            <p>  - The bar stays in place for 2-3 years before removal in a second operation.</p>
            <p>  - Sometimes two bars are used.</p>
            <p>  - No cartilage is removed or cut.</p>
            <p>  - Guided with a small camera (thoracoscope).</p>
            <p>  - Bar can be felt after surgery and may cause discomfort for weeks or months.</p>
          </div>

          <div className="mt-6 flex h-[24rem] gap-6">
            {/* Left: Before/After crossfade with dynamic text below */}
            <div className="flex-1 h-full">
              <BeforeAfterFade
                beforeImage={beforeImg}
                afterImage={afterImg}
                beforeText="Chest appearance before surgery"
                afterText="Chest appearance after surgery"
                interval={4000}
              />
            </div>

            {/* Right: fixed image */}
            <div className="flex-1 h-full">
              <img
                src={fixedImage}
                alt="Surgical illustration"
                className="w-full h-full object-cover rounded-lg shadow-lg"
                loading="lazy"
              />
            </div>
          </div>
        </>
      ),
    },

    {
      title: 'Benefits of Surgery',
      content: [
        'Both procedures aim to improve chest appearance and psychological wellbeing, with high long-term satisfaction rates.',
        'Ravitch allows direct view of chest, can correct complex or asymmetric deformities, and often does not require a metal bar.',
        'Nuss is less invasive with smaller scars and no cartilage removal but may not fully correct asymmetry.',
        'Ongoing research continues on functional improvements to heart and lung after surgery.',
        '',
        'Preoperative tests may include CT or MRI scans for chest shape and Haller index assessment, ECG and echocardiogram for heart function.',
      ],
    },
    {
      title: 'Risks',
      content: [
        'Risks vary; discuss personally with your surgeon.',
        'Common minor risks:',
        '• Wound infection',
        '• Collapsed lung (pneumothorax), treated with chest drain',
        '• Fluid collection under skin or around lung, may require drainage',
        '• Red, thickened scars in some patients',
        '• Discomfort from the bar after Nuss procedure for weeks or months',
        '',
        'Major, less common risks:',
        '• Unsatisfactory cosmetic result or partial return of chest shape',
        '• Bleeding, rarely severe enough to require blood transfusion',
        '• Rarely, bleeding from heart or major vessels during Nuss may require emergency sternotomy (cut through breastbone)',
        '• Bar displacement after Nuss may require additional surgery',
      ],
    },
    {
      title: 'Pain after Surgery',
      content: [
        'The surgery can be very painful; effective pain control is a priority.',
        'Cryotherapy provides chest numbing for about 2 months. This usually covers the initial period of postoperative pain, allowing better quality of life with less need for pain killers.',
        'Strong painkillers are started postoperatively and tapered as pain improves.',
        'Epidural analgesia is common after Nuss procedure.',
        'Severe pain decreases after a few days but some discomfort may last weeks.',
      ],
    },
    {
      title: 'Recovery',
      content: [
        'Typical hospital stay is about 5 days, discharged when:',
        '• Chest drains are removed',
        '• You can walk independently and climb stairs',
        '• Pain is well controlled',
        '• Bowel function has returned',
        '• Home support is available',
        '',
        'After discharge, continue painkillers and taper slowly; do not stop suddenly.',
        'Gradually resume activities as tolerated.',
        '',
      ],
    },
    {
      title: 'Activity guidance',
      contentJSX: (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-slate-300 mt-4">
            <thead>
              <tr className="bg-slate-50">
                <th className="border border-slate-300 px-4 py-2 text-left font-semibold text-slate-800">
                  Activity
                </th>
                <th className="border border-slate-300 px-4 py-2 text-left font-semibold text-slate-800">
                  Avoid for
                </th>
              </tr>
            </thead>
            <tbody>
              {[
                ['Lying on side', '1 month'],
                ['Driving', '2–3 months'],
                ['Over-twisting spine', '3 months'],
                ['Pushing up with arms from chair', '3 months'],
                ['Pushing/pulling heavy doors', '3 months'],
                ['Lifting weighted objects (shopping, suitcase)', '3 months'],
                ['Gentle arm exercise (jogging, cycling)', '3 months'],
                ['Competitive sports (athletics, mountain biking)', '6–12 months'],
                ['Contact sports (football, rugby, tennis, cricket)', '6–12 months'],
                ['Heavy weight lifting', '12 months'],
              ].map(([activity, avoid], idx) => (
                <tr key={idx} className={idx % 2 === 1 ? 'bg-slate-50' : undefined}>
                  <td className="border border-slate-300 px-4 py-2">{activity}</td>
                  <td className="border border-slate-300 px-4 py-2">{avoid}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ),
    },
    {
      title: 'Important Notes',
      content: [
        'Surgery for pectus deformities is not routinely funded by the NHS currently.',
        'NICE guidelines recommend the Nuss procedure only for selected patients with understanding of risks and benefits and when done by experienced surgeons in specialized centers.',
        'You should discuss thoroughly with your healthcare team whether surgery or conservative treatments are suitable for you.',
      ],
    },
  ],
},

{
  id: 'pleural-biopsy',
  name: 'Pleural Biopsy',
  description: 'Procedure to diagnose and manage diseases of the pleura, the lining of the lung.',
  details: `Thoracic surgeons help diagnose and treat problems with the pleura, such as pleural thickening or fluid collection (pleural effusion). These can compress the lung causing breathlessness, chest pain, and general unwellness. Surgery helps drain fluid, obtain tissue samples for diagnosis, and control fluid buildup.`,

  subsections: [
    {
      title: 'Causes of Pleural Abnormalities',
      content: [
        'Causes range from minor to serious conditions; Lung Cancer Specialist Nurses can provide support.',
        '• Inflammation: irritation from asbestos, dust, or medical conditions like rheumatoid arthritis.',
        '• Previous severe chest infection or tuberculosis causing fluid or thickening.',
        '• Previous chest bleeding (e.g., after broken ribs) causing fluid or scarring.',
        '• Cancer: mesothelioma (linked to asbestos), lung cancer, or metastatic cancers causing pleural effusion.',
        '• Heart problems causing fluid buildup, usually managed without surgery.'
      ]
    },
    {
      title: 'What is a Pleural Biopsy?',
      content: [
        'A pleural biopsy takes tissue samples from the pleura lining the chest wall.',
        'Fluid in the pleural space is drained before taking the biopsy, which relieves breathlessness.',
        'Usually performed using keyhole surgery (video-assisted thoracoscopic surgery - VATS) under general anesthesia; sometimes local anesthesia is used.',
        'Procedure lasts about 45 to 60 minutes.',
        'If keyhole biopsy is not possible, a larger incision may be made.'
      ]
    },
    {
      title: 'Talc Pleurodesis',
      content: [
        'A procedure to cause the pleural layers to stick together to prevent fluid buildup.',
        'Sterile talc powder is sprayed inside the chest to coat the pleura evenly.',
        'Effective only if the lung expands well after fluid drainage and pleural surfaces touch.'
      ]
    },
    {
      title: 'Pleural Catheter (Indwelling Pleural Catheter - IPC)',
      content: [
        'A thin flexible tube placed into the pleural space, acting as a small chest drain.',
        'Used when thickened pleura prevents lung from fully expanding, leaving space where fluid accumulates.',
        'Allows intermittent fluid drainage at home by the patient or a caregiver after training.',
        'Drainage frequency is usually every other day.',
        'Supported by district nursing services.'
      ]
    },
    {
      title: 'Is it Painful?',
      content: [
        'Post-surgery chest pain is expected but manageable with options like intercostal nerve blocks and patient-controlled analgesia (PCA).',
        'Pain medication can be taken at home and tapered gradually as pain improves.'
      ]
    },
    {
      title: 'Recovery',
      content: [
        'Recovery follows general thoracic surgery guidelines.',
        'Pleural biopsies are shorter and do not remove lung tissue, so recovery may be quicker.',
        'Most people feel much less breathless soon after surgery.',
        'Listen to your body and stop activities that cause pain.'
      ]
    },
    {
      title: 'Risks',
      content: [
        'General risks apply, plus:',
        '• Failure to get a diagnosis from biopsy samples.',
        '• Recurrence of fluid buildup despite surgery.',
        '• Possible damage to organs in the abdomen.'
      ]
    },
    {
      title: 'When Will I Get Results?',
      content: [
        'Lab testing of biopsy samples typically takes about 2 weeks.',
        'Testing for tuberculosis may take up to 6 weeks.',
        'If results arrive before your scheduled clinic appointment, you may be contacted earlier.'
      ]
    },
    {
      title: 'Alternatives to Surgery',
      content: [
        'Diagnosis helps guide treatment and expectations.',
        'If you prefer not to have surgery for diagnosis, options include:',
        '• Using existing tests (e.g., scans) to estimate diagnosis.',
        '• Repeating prior tests.',
        '• Close observation.',
        '',
        'If surgery is not desired for symptom control, alternatives include:',
        '• Palliative care.',
        '• Talc via chest drain under local anesthesia (less effective and more painful than surgical talc).',
        '• Pleural catheter insertion with local anesthesia instead of surgery in some cases.',
        '',
        'You can choose whichever treatment path suits you best. Support and second opinions are always available.'
      ]
    }
  ]
}
,
{
  id: 'pneumonectomy',
  name: 'Pneumonectomy',
  description: 'Surgical removal of an entire lung, usually with associated lymph glands.',
  details: `Pneumonectomy is the surgical removal of one whole lung, typically including surrounding lymph glands. This open surgery (thoracotomy) is performed under general anesthesia and usually takes between one and three hours. The remaining lung will expand, but a fluid-filled space will remain in the chest where the removed lung was located. It is most often performed for lung cancer, especially when the tumor is centrally located or involves major vessels, or for other conditions like severe trauma or COPD .`,
  subsections: [
    {
      title: 'What Does Pneumonectomy Involve?',
      content: [
        'You lie on your side with your arm raised during surgery .',
        'Open surgery (thoracotomy) involves an incision under the shoulder blade, between two ribs . The ribs are parted, and sometimes one rib is cut (but not removed) for better access .',
        'The blood vessels (pulmonary artery and veins) and main bronchus leading to the lung are identified .',
        'Special staples or stitches are used to cut and seal these vessels and the bronchus .',
        'If performed for lung cancer, associated lymph glands will also be removed .',
        'At the end of surgery, the ribs are secured with strong stitches, and muscles and skin are closed .',
        'A single chest drain is typically inserted and clamped/unclamped initially to check for bleeding . This drain is usually removed within 24 hours .'
      ]
    },
    {
      title: 'Recovery',
      content: [
        'Pneumonectomy is a more extensive operation than other lung surgeries, so recovery may take longer .',
        'Most people go home within two weeks of surgery . However, individual recovery paces vary.',
        'You will experience some shortness of breath initially, which should gradually improve. You can return to normal activities, but at a slower pace than before surgery.',
        'See also sections on Pain control and Exercise and physiotherapy.'
      ]
    },
    {
      title: 'Risks',
      content: [
        'General complications of thoracic surgery apply to pneumonectomy .',
        'Pneumonectomy is considered a high-risk surgery .',
        '',
        '**More common minor risks:**',
        '• Your kidneys may temporarily not work as well after surgery but usually improve with extra fluids.',
        '',
        '**Less common major risks:**',
        '• Shortness of breath: Initially expected. If you have pre-existing lung disease, there is a higher risk of severe breathlessness, potentially requiring home oxygen .',
        '• Ventilator support: Severe shortness of breath may necessitate mechanical ventilation, either via a face mask (awake) or a tube in the windpipe (sedated) .',
        '  • If prolonged ventilation is needed, a temporary tracheostomy (tube through the neck) may be performed and removed once breathing improves .',
        '• Bronchopleural fistula: A hole can form near the staples, usually due to infection, causing air to leak from the lung. Diagnosis can be difficult, and treatment may involve antibiotics and further surgery .',
        '• Chyle leak: Rare collection of fatty fluid in the chest, which may require dietary changes, chest drainage, or another operation.',
        '• Mortality: Nationally, 19 out of 20 people (95%) are alive one month after surgery, with 1 person (5%) dying . Your individual risk depends on your health.',
        '• Rare post-pneumonectomy symptoms: Sudden increased shortness of breath, difficulty swallowing, and fainting may occur, potentially requiring another operation.'
      ]
    },
    {
      title: 'Alternatives to Surgery',
      content: [
        'Surgery offers the best chance for freedom from cancer in early-stage lung cancer .',
        'You can discuss treatment options with your hospital doctors, Lung Cancer Nurse, and GP.',
        'If surgery is not chosen or you are not well enough, other options include:',
        '• Radiotherapy',
        '• Chemotherapy',
        '• Palliative care',
        '',
        'It is your choice whether to proceed with surgery or another treatment. Your wishes will be respected, and you will be supported in choosing the most suitable treatment. Second opinions are always welcome.',
        'Pneumonectomy may also be performed as an emergency, often as a life-saving procedure to control severe bleeding.'
      ]
    }
  ]
}
,
{
  id: 'sleeve-resection',
  name: 'Sleeve Resection',
  description: 'Surgical removal of a lung lobe and part of the bronchus or blood vessels with reconnection to preserve lung function.',
  details: `Sleeve resection involves removing either one third or one half of a lung along with nearby lymph glands. Part of a blood vessel or bronchus affected by a tumour is also removed, and the remaining ends are stitched back together. This procedure allows removal of a tumour near the middle of the lung without removing the entire lung. Surgery is performed under general anaesthetic, commonly via an open thoracotomy, and typically takes two to four hours.`,
  subsections: [
    {
      title: 'What Does Sleeve Resection Involve?',
      content: [
        'You lie on your side with your arm raised during surgery.',
        'An open surgery incision is made under the shoulder blade between two ribs; ribs are parted, and sometimes a rib is cut (but not removed) for better access.',
        'The blood vessels and bronchus supplying the affected lung lobe are identified.',
        'The section of airway or vessel with tumour is cut out along with the lung lobe.',
        'The two cut ends are carefully stitched back together to restore continuity.',
        'Special staples are used to cut and seal blood vessels and bronchus that do not have tumour involvement.',
        'Lymph glands around the lung are also removed for staging and treatment purposes.',
        'At the end of surgery, ribs are secured with strong stitches, muscles and skin are closed with sutures.',
        'One or two chest drains are placed to remove air or fluid from around the lung, held in place by stitches.'
      ]
    },
    {
      title: 'Recovery',
      content: [
        'Recovery in hospital and at home follows usual lung surgery protocols.',
        'Most patients go home between 5 and 7 days post-surgery, though individual recovery times vary.',
        'If blood vessels are reconstructed, you may need temporary blood-thinning medication.',
        'If the bronchus is repaired, careful mucus clearance is essential to avoid blockages at the surgical join.',
        'See also sections on Pain control and Exercise and physiotherapy.'
      ]
    },
    {
      title: 'Risks',
      content: [
        'General risks of thoracic surgery also apply to sleeve resection.',
        '',
        '**More common minor risks:**',
        '• Air leaks from the lung into chest drains are common for a few days; occasionally longer, requiring drains and follow-ups.',
        '• Temporary kidney function reduction may occur but usually resolves with fluids.',
        '',
        '**Less common major risks:**',
        '• Increased breathlessness may occur, especially in patients with pre-existing lung disease; oxygen therapy may be required.',
        '• Severe breathing difficulty may need ventilator support (face mask or intubation with sedation).',
        '  • Prolonged ventilator support may require temporary tracheostomy (neck tube) until breathing improves.',
        '• A bronchopleural fistula (hole near the surgical staples) can develop from infection, causing continuous air leak; may require antibiotics and further surgery.',
        '• Chyle leak (fatty fluid in the chest) is rare; may need dietary changes, chest drainage, or surgery.',
        '',
        'Nationally, about 97 in 100 patients survive one month following surgery; individual risks vary depending on health.'
      ]
    },
    {
      title: 'Alternatives to Surgery',
      content: [
        'Surgery offers the best chance of curing early-stage lung cancer.',
        'You can discuss treatment options with your hospital doctors, Lung Cancer Nurse, and GP.',
        'If surgery is not suitable or declined, alternatives include:',
        '• Radiotherapy',
        '• Chemotherapy',
        '• Palliative care',
        '',
        'Your choice of treatment will be respected, and support provided throughout. Second opinions are welcome.'
      ]
    }
  ]
}
,

{
  id: 'thymectomy',
  name: 'Thymectomy (and Myasthenia)',
  description: 'Surgical removal of the thymus gland, often for tumors or to improve Myasthenia Gravis symptoms.',
  details: `Thymectomy is the removal of the thymus gland, located in front of your heart, behind the breastbone. While the thymus is crucial for the immune system in childhood, it shrinks with age. This surgery may be recommended for a thymus tumor (thymoma) or to improve symptoms of Myasthenia Gravis (MG).`,
  subsections: [
    {
      title: 'Why is Thymectomy Recommended?',
      content: [
        'To remove a tumor in the thymus gland (thymoma).',
        'To improve symptoms of Myasthenia Gravis (MG).',
        '',
        '**For Myasthenia Gravis (MG) patients, the chances of symptom improvement are:**',
        '• 1 in 4 people improve enough to no longer need medication.',
        '• 2 in 4 people improve but still require some medication.',
        '• 1 in 4 people do not experience improvement.'
      ]
    },
    {
      title: 'What Does the Surgery Involve?',
      content: [
        'The thymus gland and surrounding fat are removed for analysis.',
        'If you have MG, your symptoms must be well-controlled before surgery.',
        '',
        '**Robotic Thymectomy** is the preferred method for removing the thymus in both MG and thymoma cases.',
        'This is done through three small keyhole incisions.',
        'Using robotic arms allows complete removal of all thymic tissue in front of the heart.',
        'At the end of the operation, a drain may be left in place.',
        'Most patients go home the following day.'
      ]
    },
    {
      title: 'Recovery After Surgery',
      content: [
        'Recovery usually takes about 2 weeks.',
        'During this time, you will need help with cooking and shopping.',
        'You will not be allowed to drive during the recovery period until your follow-up clinic appointment.',
        'After the follow-up, you will be assessed to resume driving and your normal activities.',
        '',
        '**If you have MG, you might experience a flare-up of symptoms immediately after surgery, which should improve over time.**'
      ]
    },
    {
      title: 'Risks of Thymectomy',
      content: [
        'If you have MG, a flare-up of symptoms may occur immediately after surgery.',
        'This weakness can affect your breathing and may be severe enough to require ventilator support.',
        'Ventilator support might be via a face mask with you awake or via a tube inserted in your windpipe under sedation.',
        'If long-term ventilation is needed, a temporary tracheostomy (a tube inserted through the neck) may be necessary until breathing improves.',
        'The national risk of death from thymectomy is 7 in 1000 (0.7%), meaning 993 out of 1000 people recover successfully.',
        '',
        'If you have MG, you will continue medication as advised by your hospital doctor.'
      ]
    },
    {
      title: 'Alternatives to Surgery',
      content: [
        'If you have a tumor of the thymus gland, alternative treatments may include:',
        '• Chemotherapy',
        '• Radiotherapy',
        '• Palliative care',
        '',
        'It is your choice whether to proceed with surgery or select other treatments.',
        'We will respect your wishes and support you in choosing the best option.',
        'You are always welcome to seek a second opinion.',
        '',
        'For a patient-friendly video explaining Thymectomy, please visit:',
        '<iframe width="100%" height="100%" src="https://www.youtube-nocookie.com/embed/PQ27o0-fLUg?si=sMyaIBnXXNYdis3r" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>'
      ]
    },
    {
      title: 'Patient Story and Further Information',
      content: [
  '<iframe width="100%" height="100%" src="https://www.youtube-nocookie.com/embed/oNZ-EJM810Q?si=nxUsvh6VnatNaPRi" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>'
      ]
    }
  ]
}
,
{
  id: 'tracheal-reconstruction',
  name: 'Tracheal Reconstruction',
  description: 'Surgical removal and reconstruction of a narrowed section of the trachea.',
  details: `Tracheal resection removes part of the major airway (trachea) when narrowing (stenosis) causes problems. Smaller procedures like bronchoscopy and dilatation are usually done beforehand. This surgery requires specialist surgeons and anaesthetists and is done only at specialist hospitals.`,
  subsections: [
    {
      title: 'What Does the Surgery Involve?',
      content: [
        'A horizontal cut is made on the neck.',
        'The narrowed section of the trachea is removed, and the two remaining ends are stitched together.',
        'If the narrowing is very low or long, an additional chest cut may be needed:',
        '• Thoracotomy: incision below the shoulder blade between ribs on one side.',
        '• Median sternotomy: vertical cut through the breastbone.',
        'Careful teamwork between surgeon and anaesthetist is essential.',
        'Thorough preoperative assessment and good health are required before surgery.'
      ]
    },
    {
      title: 'Recovery After Surgery',
      content: [
        'You may initially be cared for in intensive care.',
        'Swelling around the airway may require extra breathing support.',
        'Assessment of the tracheal join by bronchoscopy or scan may be needed.',
        'Chest drains are not routine if only a neck incision was made.',
        'You must keep your neck flexed (chin toward chest) to avoid straining the stitched join.',
        'A temporary stitch between chin and chest helps maintain this position and is usually removed after a few days.',
        'Daily checks will be performed to monitor recovery.',
        'About 95 out of 100 patients have a good outcome and improved breathing.',
        '',
        'See also sections on pain control and exercise/physiotherapy for more recovery details.'
      ]
    },
    {
      title: 'Risks of Tracheal Resection',
      content: [
        'These are general guidelines. Your individual risks may differ and should be discussed with your surgeon.',
        '',
        '**General thoracic surgery risks apply.**',
        '',
        '**More common minor risks:**',
        '• Pneumothorax (collapsed lung), treated with a chest drain.',
        '• Temporary kidney function reduction, usually improves with extra fluids.',
        '',
        '**Less common major risks:**',
        '• Recurrence of narrowing depending on cause; may require bronchoscopy and tissue removal.',
        '• Possible damage to nerves controlling the voice box, causing temporary or permanent voice changes.',
        '• Breakdown of the tracheal join (anastomotic failure) requiring further surgery; this is a serious early postoperative risk and can be fatal.',
        '  Signs include fever, breathing difficulty, and neck or chest swelling.',
        '• Overall mortality risk is about 1 in 100; 99 in 100 patients survive.'
      ]
    },
    {
      title: 'Alternatives to Surgery',
      content: [
        'You have a choice whether to proceed with surgery or select other treatments.',
        'We respect your wishes and support you in deciding what suits you best.',
        'Second opinions are always welcome.',
        '',
        'If surgery is not chosen or you are unfit for it, other options include:',
        '• Repeat bronchoscopy and dilatation.',
        '• Long-term tracheostomy.',
        '',
        'If narrowing is due to cancer, options may include:',
        '• Tracheal stent placement.',
        '• Radiotherapy.',
        '• Chemotherapy.',
        '• Palliative care.',
        '',
        'Discuss treatment options with your hospital doctors, Lung Cancer Nurse, and GP.'
      ]
    }
  ]
}
  ];

const ProceduresPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Sort procedures alphabetically
  const sorted = [...procedures].sort((a, b) => a.name.localeCompare(b.name));

  // Extract procedure ID from location.state or from URL hash
  const procedureIdFromState = location.state?.selectedProcedureId;
  const procedureIdFromHash = location.hash?.replace('#', '');

  // Initialize selected procedure from location.state, URL hash, or default to the first
  const initialProcedureId = procedureIdFromState || procedureIdFromHash || sorted[0].id;
  const initialProcedure = sorted.find(p => p.id === initialProcedureId) || sorted[0];

  // State
  const [selectedProcedure, setSelectedProcedure] = useState(initialProcedure);
  const [expandedSections, setExpandedSections] = useState<{ [key: string]: boolean }>({});
  const [animationState, setAnimationState] = useState("animate__fadeIn");

  // Ref to ensure syncing from location state happens only once
  const hasSyncedFromLocationState = useRef(false);

  // Drag scroll refs & state
  const scrollRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const dragStartX = useRef(0);
  const scrollStartX = useRef(0);

  // For fade-in/out of buttons
  const [visibleButtons, setVisibleButtons] = useState<{ [id: string]: boolean }>({});

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Handle URL hash navigation (on load and on hash change)
  useEffect(() => {
    const hash = location.hash?.replace("#", "");
    if (hash) {
      const proc = sorted.find((p) => p.id === hash);
      if (proc) {
        setSelectedProcedure(proc);
        setTimeout(() => {
          const el = document.getElementById(hash);
          el?.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 100);
      }
    }
  }, [location.hash, sorted]);

  // Sync selected procedure if location.state.selectedProcedureId changes, only once
  useEffect(() => {
    if (!hasSyncedFromLocationState.current && location.state?.selectedProcedureId) {
      const proc = sorted.find(p => p.id === location.state.selectedProcedureId);
      if (proc && proc.id !== selectedProcedure.id) {
        setSelectedProcedure(proc);
        setExpandedSections({});
        history.replaceState(null, '', '#' + proc.id);
      }
      hasSyncedFromLocationState.current = true;
    }
  }, [location.state?.selectedProcedureId, sorted, selectedProcedure.id]);
// Intersection observer for fade-in/out buttons
useEffect(() => {
  if (!scrollRef.current) return;

  const observer = new IntersectionObserver(
    (entries) => {
      setVisibleButtons((old) => {
        const updated = { ...old };
        entries.forEach((e) => {
          const id = e.target.getAttribute("data-id");
          if (!id) return;
          updated[id] = e.intersectionRatio >= 0.1;
        });
        return updated;
      });
    },
    {
      root: scrollRef.current,
      threshold: [0, 0.1, 1],
    }
  );
  const items = scrollRef.current.querySelectorAll(".procedure-btn");
  items.forEach((el) => observer.observe(el));
  return () => observer.disconnect();
}, [sorted]);

// --- Inertia (momentum) helpers ---
const velocity = useRef(0);
const lastX = useRef(0);
const animationFrameId = useRef<number | null>(null);

const onMouseDown = (e: React.MouseEvent) => {
  dragging.current = true;
  if (!scrollRef.current) return;
  const rect = scrollRef.current.getBoundingClientRect();
  dragStartX.current = e.clientX - rect.left;
  scrollStartX.current = scrollRef.current.scrollLeft;
  lastX.current = e.clientX; // Track last X for velocity
  if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
};

const endDrag = () => {
  dragging.current = false;
  // Start momentum only if there's velocity
  if (Math.abs(velocity.current) > 0.5) {
    inertiaScroll();
  }
};

const onMouseMove = (e: React.MouseEvent) => {
  if (!dragging.current || !scrollRef.current) return;
  e.preventDefault();
  const rect = scrollRef.current.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const walk = dragStartX.current - x;
  scrollRef.current.scrollLeft = scrollStartX.current + walk;

  // Compute velocity (currentX - lastX)
  velocity.current = e.clientX - lastX.current;
  lastX.current = e.clientX;
};

const onTouchStart = (e: React.TouchEvent) => {
  dragging.current = true;
  if (!scrollRef.current) return;
  const rect = scrollRef.current.getBoundingClientRect();
  dragStartX.current = e.touches[0].clientX - rect.left;
  scrollStartX.current = scrollRef.current.scrollLeft;
  lastX.current = e.touches[0].clientX;
  if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
};

const onTouchMove = (e: React.TouchEvent) => {
  if (!dragging.current || !scrollRef.current) return;
  const rect = scrollRef.current.getBoundingClientRect();
  const x = e.touches[0].clientX - rect.left;
  const walk = dragStartX.current - x;
  scrollRef.current.scrollLeft = scrollStartX.current + walk;

  velocity.current = e.touches[0].clientX - lastX.current;
  lastX.current = e.touches[0].clientX;
};

const onTouchEnd = endDrag;

function inertiaScroll() {
  if (!scrollRef.current) return;

  // Decay factor; lower = more friction
  velocity.current *= 0.92;

  scrollRef.current.scrollLeft -= velocity.current;

  if (Math.abs(velocity.current) > 0.5) {
    animationFrameId.current = requestAnimationFrame(inertiaScroll);
  } else {
    velocity.current = 0;
    if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
  }
}

  // Toggle expand/collapse for subsections
  const toggleSection = (title: string) => {
    setExpandedSections((old) => ({ ...old, [title]: !old[title] }));
  };

  // Book consultation handler
  const onBookConsultation = (name: string) => {
    navigate("/booking", { state: { selectedDisorder: name } });
  };

  // Handler to select procedure with fade animation and update hash
  const onSelectProcedure = (proc: typeof procedures[0]) => {
    setAnimationState("animate__fadeOut");
    setTimeout(() => {
      setSelectedProcedure(proc);
      setExpandedSections({});
      setAnimationState("animate__fadeIn");
      history.replaceState(null, "", "#" + proc.id);
    }, 500);
  };

  
  return (
    <div className="pt-16 min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
            Surgical Procedures
          </h1>
        </div>

        {/* Horizontal scroll menu */}
        <div className="bg-white rounded-xl shadow-lg mb-8 overflow-hidden relative">
          <div className="absolute right-3 top-0 text-sm text-slate-500 select-none font-semibold z-10">
            PS. scroll right to see all
          </div>
          <div
            className="flex overflow-x-auto space-x-2 no-scrollbar cursor-grab py-3 px-2"
            ref={scrollRef}
            onMouseDown={onMouseDown}
            onMouseUp={endDrag}
            onMouseLeave={endDrag}
            onMouseMove={onMouseMove}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
            onTouchMove={onTouchMove}
          >
            {sorted.map((proc) => {
              const isSelected = selectedProcedure.id === proc.id;
              return (
                <button
                  key={proc.id}
                  data-id={proc.id}
                  type="button"
                  aria-current={isSelected ? "true" : "false"}
                  onClick={() => onSelectProcedure(proc)}
                  className={`procedure-btn animate__animated ${
                    visibleButtons[proc.id] ? "animate__fadeIn" : "animate__fadeOut"
                  } whitespace-nowrap px-6 py-3 rounded-lg font-medium border-b-2 transition-colors ${
                    isSelected
                      ? "text-emerald-600 border-emerald-600 bg-emerald-50 font-bold"
                      : "text-slate-800 border-transparent hover:text-emerald-600 hover:bg-slate-50"
                  }`}
                  style={{ minWidth: "max-content" }}
                >
                  {proc.name}
                </button>
              );
            })}
          </div>
        </div>

{/* Procedure detail */}
<article
  key={selectedProcedure.id}
  id={selectedProcedure.id}
  className={`bg-white rounded-xl shadow-lg p-8 animate__animated ${animationState}`}
>
  <div className="max-w-4xl mx-auto">
    <h2 className="text-3xl font-bold text-slate-800 mb-4">{selectedProcedure.name}</h2>
    {selectedProcedure.description && (
      <p className="text-xl text-slate-600 mb-6">{selectedProcedure.description}</p>
    )}

    {selectedProcedure.details && (
      <div className="prose prose-slate max-w-none mb-8">
        {typeof selectedProcedure.details === "string" ? (
          <p className="text-lg text-slate-700 leading-relaxed">{selectedProcedure.details}</p>
        ) : (
          selectedProcedure.details.map((d, i) => (
            <p key={i} className="text-lg text-slate-700 leading-relaxed">
              {d}
            </p>
          ))
        )}
      </div>
    )}

    {/* Subsections */}
    {selectedProcedure.subsections?.length ? (
      <div className="space-y-4 mb-8">
        {selectedProcedure.subsections.map((sub, idx) => (
          <section key={idx} className="border border-teal-100 rounded-lg overflow-hidden">
            <button
              className="w-full flex items-center justify-between p-4 text-left hover:bg-slate-50 transition-colors"
              aria-expanded={!!expandedSections[sub.title]}
              aria-controls={`section-content-${idx}`}
              onClick={() => toggleSection(sub.title)}
              type="button"
            >
              <h3 className="text-lg font-semibold text-slate-800">{sub.title}</h3>
              {expandedSections[sub.title] ? (
                <ChevronDown className="h-5 w-5 text-slate-600" />
              ) : (
                <ChevronRight className="h-5 w-5 text-slate-600" />
              )}
            </button>

            {expandedSections[sub.title] && (
              <div
                id={`section-content-${idx}`}
                className="px-4 pt-4 pb-4 border-t border-slate-200"
              >
                {/* Render JSX table if present, else render string content */}
                {sub.contentJSX ? (
                  sub.contentJSX
                ) : (
                  sub.content.map((item, index) => {
                    const trimmed = item.trim();

                    // Empty line spacer
                    if (trimmed === "") return <div key={index} className="h-2" />;

                    // Headings inside content
                    if (trimmed.startsWith("**") && trimmed.endsWith("**")) {
                      return (
                        <h4 key={index} className="font-semibold text-slate-800 mt-4 mb-2">
                          {trimmed.replace(/\*\*/g, "")}
                        </h4>
                      );
                    }

                    // If full iframe HTML string (starts with <iframe ...>)
                    if (trimmed.startsWith("<iframe") && trimmed.endsWith("</iframe>")) {
                      return (
                        <div
                          key={index}
                          className="relative w-full max-w-2xl mx-auto rounded-lg  my-4"
                          style={{ aspectRatio: "560 / 315" }}
                          dangerouslySetInnerHTML={{ __html: trimmed }}
                        />
                      );
                    }

                    // YouTube URL detection - render iframe responsively
                    const youtubeMatch = trimmed.match(
                      /^(https?:\/\/)?(www\.|m\.)?(youtube\.com\/(watch\?v=|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
                    );

                    if (youtubeMatch) {
                      const videoId = youtubeMatch[5];
                      const embedUrl = `https://www.youtube-nocookie.com/embed/${videoId}`;
                      return (
                        <div
                          key={index}
                          className="relative w-full max-w-2xl mx-auto rounded-lg shadow-lg my-4"
                          style={{ aspectRatio: "560 / 315" }}
                        >
                          <iframe
                            src={embedUrl}
                            title={`YouTube video: ${videoId}`}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            frameBorder={0}
                            className="absolute top-0 left-0 w-full h-full rounded-lg"
                          />
                        </div>
                      );
                    }

                    // Default text paragraph
                    return (
                      <p key={index} className="text-slate-700 mb-2 leading-relaxed">
                        {item}
                      </p>
                    );
                  })
                )}
              </div>
            )}
          </section>
        ))}
      </div>
    ) : null}

    {/* Book consultation button */}
    <div className="text-center">
      <button
        onClick={() => onBookConsultation(selectedProcedure.name)}
        className="border-2 border-emerald-600 text-emerald-600 bg-transparent px-8 py-4 rounded-lg hover:bg-emerald-600 hover:text-white transition-all duration-300 font-semibold"
        type="button"
      >
        Book Consultation for {selectedProcedure.name}
      </button>
    </div>
  </div>
</article>

      </div>
    </div>
  );
};

export default ProceduresPage;