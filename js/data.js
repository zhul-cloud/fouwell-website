/* Fouwell product catalog data
   Categories: controllers | hmi | servo | drives | sensors | spares
   Status: instock | legacy | discont
   `linkedin`: path to marketing image under wiki/marketing/<brand>/.../LinkedIn/ (used as photo fallback)
   `sell_price` / `sell_price_currency`: when present, published as Offer.price/priceCurrency
   in the Product schema (see injectProductSchema() / build-product-pages.js). Sourced from
   internal 采购价/售价/同行价 when available, else an external reference price (eBay first,
   then general web search; median if multiple; converted to USD) — see
   schema/products-schema.md "AI价格解析" for the full procedure and the 2026-09-12 decision
   record. `price_source` (internal-only, not published in Schema) notes where each SKU's
   number came from, e.g. "internal:sell_price", "ebay_ref", "web_ref:median_of_4". */

const PRODUCTS = [
  {
    "cat": "controllers",
    "faq": [
      {
        "a": "It identifies the Siemens CPU 1212C DC/DC/DC covered by this page.",
        "q": "What does this part number identify?"
      },
      {
        "a": "The digital output type differs; verify the electrical design rather than assuming interchangeability.",
        "q": "What is the key distinction from a relay version?"
      },
      {
        "a": "Compare the sensor output against the documented voltage-input range and review the installation requirements.",
        "q": "How should analog compatibility be assessed?"
      },
      {
        "a": "No. Review the full order number, hardware, firmware and engineering project.",
        "q": "Does a matching family name establish replacement compatibility?"
      },
      {
        "a": "No. Request unit-specific identification and commercial confirmation separately.",
        "q": "Can I assume the listed specifications prove the offered unit's condition?"
      },
      {
        "a": "Open [https://www.fouwell.com/](https://www.fouwell.com/) and submit the complete order number, quantity and selection details.",
        "q": "How do I enquire through Fouwell?"
      }
    ],
    "spec": "S7-1200 CPU 1212C, DC/DC/DC; 20.4–28.8 V DC supply; 8 DI and 6 DO at 24 V DC; 2 AI at 0–10 V DC.",
    "brand": "Siemens",
    "model": "6ES7212-1AE40-0XB0",
    "photo": "6ES7212-1AE40-0XB0.jpg",
    "specs": [
      [
        "Order code (MLFB)",
        "6ES7212-1AE40-0XB0"
      ],
      [
        "Product type",
        "CPU 1212C"
      ],
      [
        "Power supply",
        "24 V DC (DC/DC/DC)"
      ],
      [
        "Program memory",
        "50 KB (user program, integrated)"
      ],
      [
        "Data memory",
        "2 MB (load memory, integrated)"
      ],
      [
        "Retentive memory",
        "10 KB (battery-free, via NVRAM)"
      ],
      [
        "Bit memory (M)",
        "4096 bytes"
      ],
      [
        "Counters / Timers",
        "Unlimited (limited only by memory)"
      ],
      [
        "Digital inputs",
        "8 × 24 V DC (4 of them HSC up to 100 kHz)"
      ],
      [
        "Digital outputs",
        "6 × 24 V DC transistor, 0.5 A"
      ],
      [
        "Analog inputs",
        "2 × 0–10 V (10-bit)"
      ],
      [
        "Communication ports",
        "1 × PROFINET (2-port switch), expandable via CM/CP"
      ],
      [
        "Programming",
        "TIA Portal V13 SP1+, STEP 7 Basic V13+"
      ],
      [
        "Execution time",
        "0.08 µs per bit operation"
      ],
      [
        "Operating temp.",
        "−20 °C … +60 °C horizontal mounting"
      ],
      [
        "Approvals",
        "CE, UL, cUL, FM, RCM, CCC, KC, EAC"
      ],
      [
        "Dimensions (W×H×D)",
        "90 × 100 × 75 mm"
      ],
      [
        "Net weight",
        "≈ 310 g"
      ],
      [
        "Country of origin",
        "Germany / China (Siemens official channel)"
      ]
    ],
    "series": "S7-1200",
    "status": "instock",
    "linkedin": "6ES7212-1AE40-0XB0.png",
    "overview": "The Siemens 6ES7212-1AE40-0XB0 is a SIMATIC S7-1200 CPU 1212C compact PLC in the DC/DC/DC configuration. It is a candidate for control tasks whose supply and I/O requirements match its documented specifications. For replacement work, verify the installed CPU, firmware and engineering project before ordering.",
    "datasheet": "/datasheets/6ES7212-1AE40-0XB0.pdf",
    "sell_price": 176.34,
    "overview_ru": "Siemens 6ES7212-1AE40-0XB0 — компактный ПЛК SIMATIC S7-1200 CPU 1212C в исполнении DC/DC/DC. При подборе проверьте питание, типы сигналов и подключённые нагрузки. Для замены установленного контроллера необходимо сопоставить полный артикул, аппаратную версию, прошивку и исходный проект. Совпадение названия CPU само по себе не подтверждает совместимость с существующей системой.",
    "applications": [
      {
        "desc": "Conveyors, packaging lines, mixers, filling machines — replaces relay logic and replaces micro-PLCs in 8–32 I/O class.",
        "icon": "🏭",
        "title": "Small machine control"
      },
      {
        "desc": "Pump sequencing, level control, pressure regulation — built-in PID and retentive memory handle unattended operation after power loss.",
        "icon": "💧",
        "title": "Water & pump stations"
      },
      {
        "desc": "HVAC, lighting, access control — the on-board PROFINET port talks directly to ET 200 remote I/O and HMI without extra modules.",
        "icon": "🏢",
        "title": "Building automation"
      },
      {
        "desc": "High-speed counting via 4 onboard HSC inputs (up to 100 kHz) — direct connection to encoders without extra counters.",
        "icon": "🧵",
        "title": "Textile & printing machines"
      }
    ],
    "price_source": "erp:quote",
    "compatibility": [
      {
        "from": "6ES7212-1AD30-0XB0",
        "note": "S03 将其列为 CPU 1212C DC/DC/DC 旧订货号，并列出新订货号 6ES7212-1AE40-0XB0；官方明确不能完全替代，须执行工程及硬件版本核对。"
      },
      {
        "from": "6ES7212-1AE31-0XB0",
        "note": "S03 将其列为同配置旧订货号；属于迁移核对线索，不是即插即用、程序无修改或全部附件兼容的证明。"
      }
    ],
    "meta_description": "Siemens 6ES7212-1AE40-0XB0 CPU 1212C: DC/DC/DC, 8 DI, 6 DO and 2 AI. Review supply voltage, I/O signals and replacement requirements before requesting a quote.",
    "meta_description_ru": "Siemens 6ES7212-1AE40-0XB0: CPU 1212C DC/DC/DC. Питание 20,4–28,8 В DC, 8 DI, 6 DO, 2 AI 0–10 В. Проверьте прошивку и проект перед заказом.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "drives",
    "faq": [
      {
        "a": "It combines motor protection (overload/short-circuit) and soft start/stop electronics in one solid-state unit, covering a 0.4-2.0A adjustable range across 230/400/500V — no separate overload relay needed.",
        "q": "What does the 3RM1002-1AA04 do that a regular contactor doesn't?"
      },
      {
        "a": "Yes, in stock and 100% genuine, sourced through official Siemens channels, 100% inspected before shipping.",
        "q": "Is this in stock and genuine Siemens?"
      },
      {
        "a": "Send your exact part number to info@fouwell.com and our engineers will confirm the current equivalent within one business day.",
        "q": "Can you cross-reference an older SIRIUS 3RM model?"
      }
    ],
    "spec": "Solid-state motor starter with overload protection, 0.4–2.0A, 230/400/500V, Made in Germany",
    "brand": "Siemens",
    "model": "3RM1002-1AA04",
    "photo": "3RM1002-1AA04.jpg",
    "specs": [
      [
        "Type",
        "Solid-state motor starter (motor protection + soft on/off)"
      ],
      [
        "Rated current",
        "0.4–2.0 A (adjustable)"
      ],
      [
        "Voltage range",
        "230/400/500 V"
      ],
      [
        "Series",
        "SIRIUS 3RM1"
      ],
      [
        "Origin",
        "Germany"
      ]
    ],
    "series": "SIRIUS 3RM1",
    "status": "instock",
    "linkedin": "3RM1002-1AA04.png",
    "sell_price": 240.84,
    "applications": [
      {
        "desc": "Overload and short-circuit protection plus soft start/stop for small 3-phase motors where a full VFD isn't needed.",
        "icon": "🏭",
        "title": "Small motor soft protection"
      },
      {
        "desc": "Direct swap for older contactor+overload-relay combinations in a single compact SIRIUS 3RM1 unit.",
        "icon": "🔧",
        "title": "Relay panel replacement"
      }
    ],
    "price_source": "ebay_ref",
    "sell_price_currency": "USD"
  },
  {
    "cat": "drives",
    "faq": [
      {
        "a": "Yes — that's exactly what the Altivar 12 series is built for: single-phase 200-240V in, full 3-phase output, up to 1.5kW / 7.5A on this model.",
        "q": "Can the ATV12HU15M2 run on single-phase input and still drive a 3-phase motor?"
      },
      {
        "a": "Yes, in stock — ships within 24 hours via DHL/FedEx/UPS, 3-5 working days air freight to most destinations.",
        "q": "Is this in stock, and how fast does it ship?"
      },
      {
        "a": "Yes, every genuine Schneider unit we supply carries a 12-month replacement warranty against manufacturing defects.",
        "q": "Do you offer a warranty?"
      }
    ],
    "spec": "1.5kW inverter, single-phase 200–240V input, 3-phase output, 7.5A",
    "brand": "Schneider Electric",
    "model": "ATV12HU15M2",
    "photo": "ATV12HU15M2.jpg",
    "specs": [
      [
        "Power",
        "1.5 kW"
      ],
      [
        "Input",
        "Single-phase 200–240 V"
      ],
      [
        "Output",
        "3-phase"
      ],
      [
        "Rated current",
        "7.5 A"
      ],
      [
        "Series",
        "Altivar 12"
      ]
    ],
    "series": "Altivar 12",
    "status": "instock",
    "linkedin": "ATV12HU15M2.png",
    "sell_price": 215.66,
    "applications": [
      {
        "desc": "Runs an existing 3-phase motor from a single-phase 200-240V supply — common in sites without 3-phase power available.",
        "icon": "⚙️",
        "title": "Single-phase-to-3-phase motor retrofit"
      },
      {
        "desc": "Compact micro-drive for conveyors, small pumps and fans up to 1.5kW where a simple ramp/speed control is all that's needed.",
        "icon": "🏭",
        "title": "Small machine speed control"
      }
    ],
    "price_source": "ebay_ref",
    "sell_price_currency": "USD",
    "slug": "schneider-altivar-12-atv12hu15m2"
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "Yes — it monitors PTC thermistor sensors embedded in the motor windings, so the motor needs to have PTC sensors wired out to use this relay's thermal protection function.",
        "q": "Does the LT3-SA00M need a PTC sensor embedded in the motor to work?"
      },
      {
        "a": "Yes, in stock, genuine Telemecanique (Schneider Electric brand), ships within 24 hours.",
        "q": "Is this genuine Telemecanique and in stock?"
      }
    ],
    "spec": "PTC thermistor motor protection relay, 115/230V dual voltage, 2 relay outputs, Made in France",
    "brand": "Schneider Electric",
    "model": "LT3-SA00M",
    "photo": "LT3-SA00M.jpg",
    "specs": [
      [
        "Type",
        "PTC thermistor motor protection relay"
      ],
      [
        "Voltage",
        "115/230 V dual voltage"
      ],
      [
        "Outputs",
        "2 relay outputs"
      ],
      [
        "Origin",
        "France"
      ],
      [
        "Series",
        "LT3SA"
      ]
    ],
    "series": "LT3SA (Telemecanique)",
    "status": "instock",
    "linkedin": "LT3-SA00M.png",
    "sell_price": 267.66,
    "applications": [
      {
        "desc": "PTC thermistor-based relay trips on motor winding temperature directly (via embedded PTC sensors in the motor), catching thermal faults a standard overload relay based on current alone can miss.",
        "icon": "🏭",
        "title": "Motor thermal protection"
      }
    ],
    "price_source": "ebay_ref",
    "sell_price_currency": "USD",
    "slug": "schneider-lt3sa-telemecanique-lt3-sa00m"
  },
  {
    "cat": "drives",
    "faq": [
      {
        "a": "2.2kW, 3-phase 400V input/output, 5.0A rated current, CE certified.",
        "q": "What's the rated capacity of the FR-D740-050-EC?"
      },
      {
        "a": "Yes, genuine Mitsubishi stock, in production, sourced through official channels with full traceability.",
        "q": "Is this genuine Mitsubishi and currently in production?"
      },
      {
        "a": "Yes — send your exact part number and our engineers will confirm the current equivalent, availability and price within one business day.",
        "q": "Can you help cross-reference an older FR-E700 or FR-D700 part number?"
      }
    ],
    "spec": "2.2kW inverter, 3-phase 400V, 5.0A, CE certified",
    "brand": "Mitsubishi Electric",
    "model": "FR-D740-050-EC",
    "specs": [
      [
        "Power",
        "2.2 kW"
      ],
      [
        "Input/Output",
        "3-phase 400 V"
      ],
      [
        "Rated current",
        "5.0 A"
      ],
      [
        "Series",
        "FR-D700"
      ],
      [
        "Certification",
        "CE"
      ]
    ],
    "series": "FR-D700",
    "status": "instock",
    "linkedin": "FR-D740-050-EC.png",
    "sell_price": 739.98,
    "applications": [
      {
        "desc": "FR-D700 is Mitsubishi's compact general-purpose inverter line — fans, pumps and small conveyors where panel space is tight.",
        "icon": "🏭",
        "title": "Compact machine control"
      },
      {
        "desc": "Common upgrade path for machines still running earlier-generation Mitsubishi compact inverters.",
        "icon": "🔁",
        "title": "Retrofit of older FR-E/FR-D series drives"
      }
    ],
    "price_source": "ebay_ref",
    "sell_price_currency": "USD",
    "slug": "mitsubishi-fr-d700-fr-d740-050-ec"
  },
  {
    "cat": "drives",
    "faq": [
      {
        "a": "The FR-A700 series has been discontinued by Mitsubishi and replaced by the FR-A800 series — the FR-A840-7.5K is the confirmed direct replacement, also available from Fouwell. We can still help source remaining FR-A740-7.5K stock where available.",
        "q": "Is the FR-A740-7.5K still available, and what replaces it?"
      },
      {
        "a": "In most cases yes for the power/voltage rating, but parameter sets and terminal wiring differ between FR-A700 and FR-A800 — confirm your specific application with our engineers before swapping.",
        "q": "Can I drop in the FR-A840-7.5K instead of repairing an FR-A740-7.5K?"
      }
    ],
    "spec": "7.5kW inverter, 3-phase 400V, vector control",
    "brand": "Mitsubishi Electric",
    "model": "FR-A740-7.5K",
    "specs": [
      [
        "Power",
        "7.5 kW"
      ],
      [
        "Input/Output",
        "3-phase 400 V"
      ],
      [
        "Control",
        "Vector control"
      ],
      [
        "Series",
        "FR-A700"
      ],
      [
        "Lifecycle",
        "Discontinued — replaced by FR-A840-7.5K (FR-A800 series)"
      ]
    ],
    "series": "FR-A700",
    "status": "discont",
    "linkedin": "FR-A740-7.5K.png",
    "sell_price": 789.17,
    "applications": [
      {
        "desc": "Sourced as spare/replacement stock to keep existing FR-A700-based machines running until a planned upgrade.",
        "icon": "🔧",
        "title": "Legacy machine maintenance"
      }
    ],
    "price_source": "ebay_ref",
    "compatibility": [
      {
        "from": "FR-A740-7.5K",
        "note": "Discontinued — FR-A840-7.5K (FR-A800 series) is Mitsubishi's confirmed direct replacement for this power rating, also in Fouwell's current stock.",
        "type": "successor"
      }
    ],
    "sell_price_currency": "USD",
    "slug": "mitsubishi-fr-a700-fr-a740-7-5k"
  },
  {
    "cat": "drives",
    "faq": [
      {
        "a": "Yes — it's Mitsubishi's current-production replacement at the same 7.5kW rating for the discontinued FR-A700 series. Confirm parameter/wiring differences with our engineers before swapping into an existing installation.",
        "q": "Is the FR-A840-7.5K a direct replacement for the FR-A740-7.5K?"
      },
      {
        "a": "Yes, in stock, genuine Mitsubishi, 100% inspected before shipping, ships within 24 hours.",
        "q": "Is this in stock and genuine Mitsubishi?"
      }
    ],
    "spec": "7.5kW — direct replacement for FR-A740-7.5K",
    "brand": "Mitsubishi",
    "model": "FR-A840-7.5K",
    "specs": [
      [
        "Power",
        "7.5 kW"
      ],
      [
        "Series",
        "FR-A800"
      ],
      [
        "Role",
        "Direct replacement for FR-A740-7.5K (FR-A700 series, discontinued)"
      ]
    ],
    "series": "FR-A800",
    "status": "instock",
    "linkedin": "FR-A740-7.5K.png",
    "applications": [
      {
        "desc": "General-purpose vector-control inverter for machines needing precise torque/speed control at the 7.5kW class.",
        "icon": "🏭",
        "title": "Vector-control machine drives"
      },
      {
        "desc": "Standard replacement path for sites migrating existing FR-A700-series installations to current-production FR-A800.",
        "icon": "🔁",
        "title": "FR-A700 fleet upgrade"
      }
    ],
    "compatibility": [
      {
        "from": "FR-A740-7.5K",
        "note": "This unit is the confirmed current-production replacement for the discontinued FR-A740-7.5K (FR-A700 series) at the same 7.5kW rating.",
        "type": "successor"
      }
    ]
  },
  {
    "cat": "servo",
    "faq": [
      {
        "a": "No — this is a MELSERVO-J3 legacy line. Fouwell sources it through existing stock and our supplier network; lead time is typically longer than an in-stock item, so confirm current availability before you commit a repair schedule to it.",
        "q": "Is the MR-J3-60B still in regular production?"
      },
      {
        "a": "Mitsubishi's current line is MELSERVO-J5 (with J4 as an intermediate generation) — there's no single confirmed drop-in replacement for the MR-J3-60B on file, since motor flange/shaft/encoder and drive pairing all need to match. Send your full nameplate details and we'll check current options rather than guess at a cross-reference.",
        "q": "What's the current-generation Mitsubishi servo equivalent?"
      },
      {
        "a": "Yes, sourced as original Japan-made Mitsubishi stock, 100% inspected before shipping.",
        "q": "Is this genuine Mitsubishi?"
      }
    ],
    "spec": "600W servo amplifier, 200–230V input, Japan original",
    "brand": "Mitsubishi Electric",
    "model": "MR-J3-60B",
    "photo": "MR-J3-60B.jpg",
    "specs": [
      [
        "Rated output",
        "600 W"
      ],
      [
        "Input voltage",
        "200–230 V"
      ],
      [
        "Series",
        "MELSERVO-J3"
      ],
      [
        "Origin",
        "Japan (original)"
      ],
      [
        "Lifecycle",
        "Legacy line, no longer in regular production"
      ]
    ],
    "series": "MELSERVO-J3",
    "status": "legacy",
    "linkedin": "MR-J3-60B.png",
    "sell_price": 251.58,
    "applications": [
      {
        "desc": "MELSERVO-J3 was Mitsubishi's standard servo generation on machines built through the 2000s-2010s — keeps an existing axis running without a drive/motor redesign.",
        "icon": "🛠️",
        "title": "Legacy machine tool / packaging axis maintenance"
      }
    ],
    "price_source": "ebay_ref",
    "sell_price_currency": "USD",
    "slug": "mitsubishi-melservo-j3-mr-j3-60b"
  },
  {
    "cat": "hmi",
    "faq": [
      {
        "a": "It's an OMRON NS-series HMI with a 10.4-inch TFT color touchscreen at 640×480 resolution, IP65-rated front panel, with serial (RS-232/422/485) and Ethernet communication.",
        "q": "What does NS10-TV01B-V2 mean, and what size screen is it?"
      },
      {
        "a": "OMRON CX-Designer — the official screen-editing software for the NS-series. If you don't have an existing project file for your machine, we can help confirm what's needed based on your PLC model.",
        "q": "What software do I need to program this HMI?"
      },
      {
        "a": "It's designed for OMRON's CS/CJ/CP1-series PLCs over serial (Host Link/NT Link) or Ethernet. Connection to other brands' PLCs is possible where a supported protocol driver exists in CX-Designer — tell us your PLC model and we'll confirm.",
        "q": "Which PLCs does the NS10-TV01B-V2 connect to?"
      },
      {
        "a": "Yes — OMRON's current HMI line is the NA-series, but it isn't a drop-in swap (different mounting cutout and different programming software). If you're planning a longer-term upgrade rather than an urgent repair, ask us about migration options.",
        "q": "Is there a current-generation replacement for the NS-series?"
      },
      {
        "a": "Yes, this is an in-stock item — it ships within 24 hours via DHL, FedEx or UPS, with air freight typically arriving in 3–5 working days to most Asian, Middle Eastern and European destinations.",
        "q": "Is the NS10-TV01B-V2 in stock and how fast can it ship?"
      },
      {
        "a": "Yes. Every Fouwell-supplied part is backed by a 12-month replacement warranty against manufacturing defects. Warranty doesn't cover damage from improper installation, incorrect wiring/voltage, or use outside OMRON's official specifications.",
        "q": "Do you offer a warranty on this HMI?"
      },
      {
        "a": "Yes. Send your exact original part number to info@fouwell.com and our engineers will confirm the current equivalent, availability and pricing — usually within one business day.",
        "q": "Can you help cross-reference an older or discontinued OMRON HMI?"
      }
    ],
    "spec": "10.4\" TFT touchscreen, 640×480, RS-232/422/485 + Ethernet, IP65, Japan original",
    "brand": "OMRON",
    "model": "NS10-TV01B-V2",
    "photo": "NS10-TV01B-V2.jpg",
    "specs": [
      [
        "Order code",
        "NS10-TV01B-V2"
      ],
      [
        "Product type",
        "NS10-series HMI touch panel"
      ],
      [
        "Display",
        "10.4\" TFT color touchscreen, 640×480 (VGA)"
      ],
      [
        "Communication",
        "RS-232/RS-422/RS-485 serial (Host Link/NT Link) + Ethernet"
      ],
      [
        "Programming software",
        "OMRON CX-Designer"
      ],
      [
        "Enclosure rating",
        "IP65 front panel"
      ],
      [
        "Compatible controllers",
        "OMRON CS/CJ/CP1-series PLCs via serial or Ethernet; other brands via standard protocols where supported"
      ],
      [
        "Product line position",
        "NS-series — OMRON's HMI line prior to the current NA-series"
      ],
      [
        "Country of origin",
        "Japan (OMRON official channel)"
      ]
    ],
    "series": "NS10",
    "status": "instock",
    "linkedin": "NS10-TV01B-V2.png",
    "sell_price": 892.45,
    "applications": [
      {
        "desc": "Standard operator panel for status display, alarm handling and manual control on production machines using OMRON CS/CJ/CP1 controllers.",
        "icon": "🖥️",
        "title": "Machine operator interface"
      },
      {
        "desc": "Common replacement part for panels originally built around the NS-series when the PLC side stays on CS/CJ/CP1 and only the HMI needs replacing.",
        "icon": "🏭",
        "title": "Retrofit of legacy OMRON control panels"
      },
      {
        "desc": "640×480 resolution and Ethernet connectivity support multi-screen recipe management and trend/alarm display for small-to-mid process lines.",
        "icon": "📊",
        "title": "Process monitoring & recipe screens"
      }
    ],
    "price_source": "ebay_ref",
    "compatibility": [
      {
        "from": "NS10-TV00B / earlier NS10 hardware revisions",
        "note": "Same NS10 form factor and mounting cutout — confirm firmware/CX-Designer project compatibility before swapping."
      },
      {
        "from": "OMRON NA-series (current HMI line)",
        "note": "NA-series is OMRON's current-generation HMI and isn't a drop-in replacement (different mounting, different software — Sysmac Studio/NA-Designer instead of CX-Designer). Treat it as a planned upgrade, not a direct swap."
      }
    ],
    "sell_price_currency": "USD"
  },
  {
    "cat": "drives",
    "faq": [
      {
        "a": "It's been discontinued and replaced by the 3G3MX2-AB002-V2, which has identical specifications and is a drop-in swap. We can still help source remaining V1 stock where available, or supply the V2 directly.",
        "q": "Is the 3G3MX2-AB002-V1 still available?"
      }
    ],
    "spec": "0.2kW compact inverter, single-phase 200V",
    "brand": "OMRON",
    "model": "3G3MX2-AB002-V1",
    "specs": [
      [
        "Power",
        "0.2 kW"
      ],
      [
        "Input",
        "Single-phase 200 V"
      ],
      [
        "Series",
        "MX2"
      ],
      [
        "Lifecycle",
        "Discontinued — replaced by 3G3MX2-AB002-V2 (identical specifications)"
      ]
    ],
    "series": "MX2",
    "status": "discont",
    "linkedin": "3G3MX2-AB002-V1.png",
    "sell_price": 671,
    "applications": [
      {
        "desc": "Sourced as spare stock for existing MX2-based small machines until a planned upgrade to V2.",
        "icon": "🔧",
        "title": "Legacy machine maintenance"
      }
    ],
    "price_source": "ebay_ref",
    "compatibility": [
      {
        "from": "3G3MX2-AB002-V1",
        "note": "3G3MX2-AB002-V2 has identical specifications and is a confirmed drop-in replacement for this discontinued model.",
        "type": "direct"
      }
    ],
    "sell_price_currency": "USD"
  },
  {
    "cat": "drives",
    "faq": [
      {
        "a": "Yes — identical specifications, direct swap for the discontinued 3G3MX2-AB002-V1.",
        "q": "Is the 3G3MX2-AB002-V2 a drop-in replacement for the V1?"
      },
      {
        "a": "Yes, in stock, genuine OMRON, ships within 24 hours.",
        "q": "Is this in stock and genuine OMRON?"
      }
    ],
    "spec": "0.2kW — V1 replacement, identical specifications",
    "brand": "OMRON",
    "model": "3G3MX2-AB002-V2",
    "specs": [
      [
        "Power",
        "0.2 kW"
      ],
      [
        "Input",
        "Single-phase 200 V"
      ],
      [
        "Series",
        "MX2"
      ],
      [
        "Role",
        "Direct replacement for 3G3MX2-AB002-V1, identical specifications"
      ]
    ],
    "series": "MX2",
    "status": "instock",
    "linkedin": "3G3MX2-AB002-V1.png",
    "sell_price": 345,
    "applications": [
      {
        "desc": "OMRON MX2 series micro-inverter for small conveyors, fans and simple single-axis machines.",
        "icon": "🏭",
        "title": "Compact single-phase machine control"
      }
    ],
    "price_source": "ebay_ref",
    "compatibility": [
      {
        "from": "3G3MX2-AB002-V1",
        "note": "This unit has identical specifications to the discontinued V1 and is a confirmed drop-in replacement.",
        "type": "direct"
      }
    ],
    "sell_price_currency": "USD"
  },
  {
    "cat": "servo",
    "faq": [
      {
        "a": "Yes, IP67-rated motor housing — suitable for exposed or washdown-prone mounting locations typical in food/packaging machinery, subject to correct cable gland/connector installation.",
        "q": "Is the R88M-KE75030H IP67 rated for washdown environments?"
      },
      {
        "a": "Accurax G5 motors pair with Accurax G5-series servo drives — confirm your exact drive model and cable configuration with us before ordering.",
        "q": "What OMRON drive does this motor pair with?"
      },
      {
        "a": "Yes, in stock, genuine OMRON, ships within 24 hours.",
        "q": "Is this in stock and genuine OMRON?"
      }
    ],
    "spec": "750W servo motor, 2.4N·m, 3000r/min, 3φAC120V, IP67, CE/UL",
    "brand": "OMRON",
    "model": "R88M-KE75030H",
    "photo": "R88M-KE75030H.jpg",
    "specs": [
      [
        "Rated output",
        "750 W"
      ],
      [
        "Rated torque",
        "2.4 N·m"
      ],
      [
        "Rated speed",
        "3000 r/min"
      ],
      [
        "Voltage",
        "3φ AC 120 V"
      ],
      [
        "Protection",
        "IP67"
      ],
      [
        "Certification",
        "CE/UL"
      ],
      [
        "Series",
        "Accurax G5"
      ]
    ],
    "series": "Accurax G5",
    "status": "instock",
    "linkedin": "R88M-KE75030H.png",
    "applications": [
      {
        "desc": "IP67-rated Accurax G5 motor for washdown-tolerant or exposed-mounting axes in packaging and assembly equipment.",
        "icon": "🤖",
        "title": "Compact axis servo drives"
      },
      {
        "desc": "750W/2.4N·m class servo for small-to-mid precision positioning axes.",
        "icon": "🏭",
        "title": "Machine tool and pick-and-place axes"
      }
    ]
  },
  {
    "cat": "servo",
    "faq": [
      {
        "a": "It's an OMRON Accurax G5 servo drive rated for 750W output, 200–240VAC single/3-phase supply, with an EtherCAT (ECT) communication interface — the direct drive-side match for the R88M-KE75030H servo motor also in our catalog.",
        "q": "What does the order code R88D-KN08H-ECT mean?"
      },
      {
        "a": "Accurax G5 drives are matched to specific OMRON Accurax G5 motors — this drive is rated for the R88M-KE75030H (750W). It isn't designed to run third-party servo motors; if you need a different power rating, tell us the application and we can match the correct drive+motor pair.",
        "q": "Does the R88D-KN08H-ECT need a specific OMRON motor, or does it work with any servo motor?"
      },
      {
        "a": "Any EtherCAT master supporting the CiA402 drive profile can control it. On the OMRON side that's typically an NJ/NX-series machine controller programmed in Sysmac Studio, or a CJ/CS controller with an EtherCAT master unit. CX-Drive is used for drive-level parameter setup and tuning.",
        "q": "What controllers and software work with this EtherCAT drive?"
      },
      {
        "a": "Yes, this is an in-stock item — it ships within 24 hours via DHL, FedEx or UPS, with air freight typically arriving in 3–5 working days to most Asian, Middle Eastern and European destinations.",
        "q": "Is the R88D-KN08H-ECT in stock and how fast can it ship?"
      },
      {
        "a": "Yes. Every Fouwell-supplied part is backed by a 12-month replacement warranty against manufacturing defects. Warranty doesn't cover damage from improper installation, incorrect wiring/voltage, or use outside OMRON's official specifications.",
        "q": "Do you offer a warranty on this servo drive?"
      },
      {
        "a": "Yes. Send your exact original part number to info@fouwell.com and our engineers will confirm the current equivalent, availability and pricing — usually within one business day.",
        "q": "Can you help cross-reference an older or discontinued OMRON servo drive?"
      },
      {
        "a": "Worldwide via DHL, FedEx, UPS (air) or sea freight for larger orders, with full insurance and original OMRON packaging. We also maintain an HK warehouse for faster regional consolidation on some orders.",
        "q": "How is it shipped internationally?"
      }
    ],
    "spec": "750W servo drive, 200–240VAC, EtherCAT, matches R88M-KE75030H, CE/UL/TUV",
    "brand": "OMRON",
    "model": "R88D-KN08H-ECT",
    "photo": "R88D-KN08H-ECT.jpg",
    "specs": [
      [
        "Order code",
        "R88D-KN08H-ECT"
      ],
      [
        "Product type",
        "Accurax G5 servo drive (EtherCAT)"
      ],
      [
        "Power supply",
        "200–240 VAC, single/3-phase"
      ],
      [
        "Rated output",
        "750 W"
      ],
      [
        "Communication",
        "EtherCAT (CiA402 drive profile)"
      ],
      [
        "Control modes",
        "Position / speed / torque control"
      ],
      [
        "Matching motor",
        "OMRON R88M-KE75030H (750W, 3000 r/min) — also in our catalog"
      ],
      [
        "Programming software",
        "CX-Drive for drive-level setup/tuning; Sysmac Studio when paired with an NJ/NX machine controller"
      ],
      [
        "Certifications",
        "CE, UL, TÜV"
      ],
      [
        "Country of origin",
        "Japan (OMRON official channel)"
      ]
    ],
    "series": "Accurax G5",
    "status": "instock",
    "linkedin": "R88D-KN08H-ECT.png",
    "sell_price": 241.39,
    "applications": [
      {
        "desc": "EtherCAT's deterministic cycle time makes the G5 a common choice for multi-axis pick-and-place cells and small assembly robots.",
        "icon": "🤖",
        "title": "Pick-and-place & assembly"
      },
      {
        "desc": "Precise position control keeps indexing, cutting and labeling stations synchronized to line speed.",
        "icon": "📦",
        "title": "Packaging & labeling machines"
      },
      {
        "desc": "750W class output suits light-duty axis drives on dedicated machines where a full CNC servo package isn't needed.",
        "icon": "🏭",
        "title": "CNC & dedicated machine axes"
      },
      {
        "desc": "A common upgrade path when replacing older non-EtherCAT OMRON servo systems that need to join a networked control architecture.",
        "icon": "🔧",
        "title": "Retrofit of older OMRON servo lines"
      }
    ],
    "price_source": "ebay_ref",
    "compatibility": [
      {
        "from": "R88M-KE75030H",
        "note": "Matched OMRON Accurax G5 motor for this drive — same catalog, sold separately. Confirm the cable/connector kit when ordering both."
      },
      {
        "from": "Older non-EtherCAT Accurax G5 (pulse/analog interface)",
        "note": "Same G5 motor family but a different communication interface — check your controller's network before treating this as a drop-in replacement."
      },
      {
        "from": "Discontinued OMRON G-series (pre-Accurax)",
        "note": "Different generation, different connectors/cabling — send your exact original part number and we'll confirm true compatibility rather than going by series name alone."
      }
    ],
    "sell_price_currency": "USD"
  },
  {
    "cat": "sensors",
    "faq": [
      {
        "a": "They're configurable for alarm/event signalling (e.g. high/low temperature alarms) separate from the main control output — confirm your exact wiring plan against the OMRON E5AC manual.",
        "q": "What do the 4 auxiliary outputs on the E5AC-QR4D5M-000 do?"
      },
      {
        "a": "Yes, in stock, genuine OMRON, ships within 24 hours.",
        "q": "Is this genuine OMRON and in stock?"
      }
    ],
    "spec": "Digital temperature controller, 96×96mm, 4 auxiliary outputs, 24VAC/VDC",
    "brand": "OMRON",
    "model": "E5AC-QR4D5M-000",
    "specs": [
      [
        "Type",
        "Digital temperature controller"
      ],
      [
        "Panel cutout",
        "96×96 mm"
      ],
      [
        "Auxiliary outputs",
        "4"
      ],
      [
        "Power",
        "24VAC/VDC"
      ],
      [
        "Series",
        "E5AC"
      ]
    ],
    "series": "E5AC",
    "status": "instock",
    "linkedin": "E5AC-QR4D5M-000.png",
    "sell_price": 216.38,
    "applications": [
      {
        "desc": "96×96mm panel-mount PID temperature controller with 4 auxiliary outputs for alarm/event signalling alongside the main control loop.",
        "icon": "🌡️",
        "title": "Process temperature control"
      }
    ],
    "price_source": "ebay_ref",
    "sell_price_currency": "USD"
  },
  {
    "cat": "drives",
    "faq": [
      {
        "a": "This is a Yaskawa V1000-series legacy line, no longer in regular production. The GA50C4038EBA (GA500 series) is Yaskawa's confirmed replacement at the same power rating, also available from Fouwell. Lead time on the legacy V1000 unit is typically longer than an in-stock item — confirm current availability with us first.",
        "q": "Is the CIMR-VB4A0038FBA still available, and is there a current-production option?"
      }
    ],
    "spec": "18.5kW(ND)/15kW(HD) inverter, 3-phase 380V",
    "brand": "Yaskawa",
    "model": "CIMR-VB4A0038FBA",
    "specs": [
      [
        "Power",
        "18.5 kW (ND) / 15 kW (HD)"
      ],
      [
        "Input",
        "3-phase 380 V"
      ],
      [
        "Series",
        "V1000"
      ],
      [
        "Lifecycle",
        "Legacy — replaced by GA50C4038EBA (GA500 series)"
      ]
    ],
    "series": "V1000",
    "status": "legacy",
    "linkedin": "CIMR-VB4A0038FBA.png",
    "sell_price": 698.28,
    "applications": [
      {
        "desc": "Sourced through Fouwell's stock and supplier network to keep existing V1000-based machines running.",
        "icon": "🔧",
        "title": "Legacy machine maintenance"
      }
    ],
    "price_source": "ebay_ref",
    "compatibility": [
      {
        "from": "CIMR-VB4A0038FBA",
        "note": "GA50C4038EBA (GA500 series) is Yaskawa's confirmed replacement at the same power rating.",
        "type": "successor"
      }
    ],
    "sell_price_currency": "USD"
  },
  {
    "cat": "drives",
    "faq": [
      {
        "a": "Yes — same power rating (18.5kW ND / 15kW HD), Yaskawa's current-production GA500-series equivalent.",
        "q": "Is the GA50C4038EBA a replacement for the V1000 CIMR-VB4A0038FBA?"
      },
      {
        "a": "Yes, in stock, genuine Yaskawa, ships within 24 hours.",
        "q": "Is this in stock and genuine Yaskawa?"
      }
    ],
    "spec": "18.5kW(ND)/15kW(HD) — V1000 replacement",
    "brand": "Yaskawa",
    "model": "GA50C4038EBA",
    "specs": [
      [
        "Power",
        "18.5 kW (ND) / 15 kW (HD)"
      ],
      [
        "Series",
        "GA500"
      ],
      [
        "Role",
        "Replacement for V1000 CIMR-VB4A0038FBA"
      ]
    ],
    "series": "GA500",
    "status": "instock",
    "linkedin": "CIMR-VB4A0038FBA.png",
    "applications": [
      {
        "desc": "Yaskawa's current compact general-purpose inverter line, covering the same power classes as the legacy V1000 series.",
        "icon": "🏭",
        "title": "General-purpose machine drives"
      },
      {
        "desc": "Standard replacement path for sites migrating existing V1000 installations to current-production GA500.",
        "icon": "🔁",
        "title": "V1000 fleet upgrade"
      }
    ],
    "compatibility": [
      {
        "from": "CIMR-VB4A0038FBA",
        "note": "This unit is Yaskawa's confirmed replacement for the legacy V1000-series CIMR-VB4A0038FBA at the same power rating.",
        "type": "successor"
      }
    ]
  },
  {
    "cat": "drives",
    "faq": [
      {
        "a": "GA700 is Yaskawa's higher-function drive line with more advanced control modes and a built-in EMC filter, versus GA500's general-purpose positioning — check your application's control requirements to confirm which series fits.",
        "q": "What's the difference between the GA700 and GA500 series?"
      },
      {
        "a": "Yes, in stock, genuine Yaskawa, ships within 24 hours.",
        "q": "Is this in stock and genuine Yaskawa?"
      }
    ],
    "spec": "18.5kW HD / 22kW ND inverter, 3-phase 400V, built-in EMC filter",
    "brand": "Yaskawa",
    "model": "CIPR-GA70D4038ABMA-AAAABA",
    "specs": [
      [
        "Power",
        "18.5 kW HD / 22 kW ND"
      ],
      [
        "Input",
        "3-phase 400 V"
      ],
      [
        "Series",
        "GA700"
      ],
      [
        "EMC",
        "Built-in EMC filter"
      ]
    ],
    "series": "GA700",
    "status": "instock",
    "linkedin": "CIPR-GA70D4038ABMA-AAAABA.png",
    "sell_price": 1950,
    "applications": [
      {
        "desc": "GA700 is Yaskawa's high-function drive line — applications needing tighter speed/torque control than the general-purpose GA500 line provides.",
        "icon": "🏭",
        "title": "High-performance machine drives"
      },
      {
        "desc": "Built-in EMC filter simplifies compliance in panels with sensitive nearby electronics, without adding an external filter module.",
        "icon": "🔌",
        "title": "EMC-sensitive installations"
      }
    ],
    "price_source": "ebay_ref",
    "sell_price_currency": "USD"
  },
  {
    "cat": "drives",
    "faq": [
      {
        "a": "It identifies a Yaskawa A1000-series vector AC drive rated 5.5kW Normal Duty / 3.7kW Heavy Duty, for 3-phase 380–480V input — Yaskawa's flagship vector-control drive line.",
        "q": "What does the order code CIMR-AB4A0011FBA mean?"
      },
      {
        "a": "V/f (basic), open-loop vector (higher starting torque without feedback hardware), and closed-loop vector with a PG feedback option card for the tightest speed regulation — selectable in the drive's parameters.",
        "q": "What control modes does the A1000 support?"
      },
      {
        "a": "Both. Every parameter can be set from the built-in LCD digital operator, including a copy function to clone settings across multiple drives. Yaskawa's free DriveWizard software adds graphing, more detailed parameter descriptions and PC-based backup.",
        "q": "Does this drive need special software to program, or can it be set up from the keypad?"
      },
      {
        "a": "Yaskawa's current-generation flagship vector drive is the GA700, which we also stock (CIPR-GA70D4038ABMA-AAAABA). The A1000 is still a fully supported active line — we can help you decide between staying with A1000 for parts commonality or moving to GA700 for new installations.",
        "q": "Is there a newer Yaskawa drive that replaces the A1000?"
      },
      {
        "a": "Yes, this is an in-stock item — it ships within 24 hours via DHL, FedEx or UPS, with air freight typically arriving in 3–5 working days to most Asian, Middle Eastern and European destinations.",
        "q": "Is the CIMR-AB4A0011FBA in stock and how fast can it ship?"
      },
      {
        "a": "Yes. Every Fouwell-supplied part is backed by a 12-month replacement warranty against manufacturing defects. Warranty doesn't cover damage from improper installation, incorrect wiring/voltage, or use outside Yaskawa's official specifications.",
        "q": "Do you offer a warranty on this drive?"
      },
      {
        "a": "Yes. Send your exact original part number to info@fouwell.com and our engineers will confirm the current equivalent, availability and pricing — usually within one business day.",
        "q": "Can you help cross-reference an older or discontinued Yaskawa drive?"
      }
    ],
    "spec": "5.5kW(ND)/3.7kW(HD) inverter, 3-phase 400V, open/closed-loop vector control",
    "brand": "Yaskawa",
    "model": "CIMR-AB4A0011FBA",
    "photo": "CIMR-AB4A0011FBA.jpg",
    "specs": [
      [
        "Order code",
        "CIMR-AB4A0011FBA"
      ],
      [
        "Product type",
        "Yaskawa A1000 vector AC drive"
      ],
      [
        "Rated capacity",
        "5.5 kW Normal Duty / 3.7 kW Heavy Duty"
      ],
      [
        "Input/output",
        "3-phase, 380–480V class"
      ],
      [
        "Control modes",
        "V/f, open-loop vector, closed-loop vector (with PG feedback option card)"
      ],
      [
        "Communication",
        "Built-in Modbus RTU; optional cards for EtherNet/IP, PROFIBUS-DP, DeviceNet, CC-Link"
      ],
      [
        "Programming/monitoring",
        "Yaskawa DriveWizard software, or the LCD digital operator with a copy function"
      ],
      [
        "Product line position",
        "A1000 is Yaskawa's flagship vector-control drive line, successor to the earlier F7/G7 series"
      ],
      [
        "Country of origin",
        "Japan (Yaskawa official channel)"
      ]
    ],
    "series": "A1000",
    "status": "instock",
    "linkedin": "CIMR-AB4A0011FBA.png",
    "sell_price": 648,
    "applications": [
      {
        "desc": "Vector control with a wide speed range suits variable-torque pump/fan loads as well as constant-torque duty.",
        "icon": "🌀",
        "title": "Pumps & fans (HVAC, water treatment)"
      },
      {
        "desc": "Open-loop vector control gives strong starting torque for belt/roller conveyors without added encoder hardware.",
        "icon": "🏗️",
        "title": "Conveyors & material handling"
      },
      {
        "desc": "Closed-loop vector mode (with a PG feedback card) supports tension-control applications common in extrusion, winding and unwinding lines.",
        "icon": "🧵",
        "title": "Extrusion & winding lines"
      },
      {
        "desc": "5.5kW/3.7kW class fits auxiliary spindle drives and mid-size machine-tool axes where full servo control isn't required.",
        "icon": "⚙️",
        "title": "Machine-tool spindle & auxiliary drives"
      }
    ],
    "price_source": "ebay_ref",
    "compatibility": [
      {
        "from": "Yaskawa F7 / G7 series (predecessor lines)",
        "note": "A1000 is the direct successor to Yaskawa's older F7 (fan/pump) and G7 (general vector) drives — same-power-class parts are usually a straightforward panel-wiring swap, but confirm the terminal layout before replacing."
      },
      {
        "from": "Yaskawa GA700 (current-generation replacement)",
        "note": "For a new installation rather than replacing an existing A1000, Yaskawa's current flagship vector drive is the GA700 — we also stock CIPR-GA70D4038ABMA-AAAABA in a comparable power class."
      },
      {
        "from": "Different voltage/power variant of CIMR-AB",
        "note": "Same A1000 family but a different kW rating or voltage class — send your nameplate details and we'll confirm the exact cross-reference."
      }
    ],
    "sell_price_currency": "USD"
  },
  {
    "cat": "servo",
    "faq": [
      {
        "a": "No — it has a 24-bit absolute encoder, so position is retained through a power cycle as long as the battery-backed absolute data is maintained, unlike an incremental-encoder motor that needs re-homing.",
        "q": "Does the SGM7J-08A6A6C need to be homed after every power-up?"
      },
      {
        "a": "Sigma-7 motors pair with Sigma-7-series (SGD7S/SGD7W) servo drives — confirm your exact drive model with us before ordering.",
        "q": "What Yaskawa drive pairs with this motor?"
      },
      {
        "a": "Yes, in stock, genuine Yaskawa, ships within 24 hours.",
        "q": "Is this in stock and genuine Yaskawa?"
      }
    ],
    "spec": "750W servo motor, 200V, 24-bit absolute encoder, with brake, IP67",
    "brand": "Yaskawa",
    "model": "SGM7J-08A6A6C",
    "specs": [
      [
        "Rated output",
        "750 W"
      ],
      [
        "Voltage",
        "200 V"
      ],
      [
        "Encoder",
        "24-bit absolute"
      ],
      [
        "Brake",
        "Built-in"
      ],
      [
        "Protection",
        "IP67"
      ],
      [
        "Series",
        "Sigma-7"
      ]
    ],
    "series": "Sigma-7",
    "status": "instock",
    "linkedin": "SGM7J-08A6A6C.png",
    "sell_price": 368.79,
    "applications": [
      {
        "desc": "24-bit absolute encoder eliminates homing-on-power-up — used where axes must retain absolute position through a power cycle (vertical axes especially benefit from the built-in brake).",
        "icon": "🤖",
        "title": "High-precision positioning axes"
      },
      {
        "desc": "Sigma-7 is Yaskawa's current servo generation — the standard choice for new machine designs rather than a legacy replacement.",
        "icon": "🏭",
        "title": "Current-generation machine builds"
      }
    ],
    "price_source": "ebay_ref",
    "sell_price_currency": "USD"
  },
  {
    "cat": "servo",
    "faq": [
      {
        "a": "No — this is a Sigma-II legacy line, no longer in regular Yaskawa production. Fouwell sources it through existing stock and our supplier network; lead time is typically longer than an in-stock item, so confirm current availability before you commit a repair schedule to it.",
        "q": "Is the SGMAH-04ADA-TF13 still in regular production?"
      },
      {
        "a": "Sigma-II motors like the SGMAH series are designed to pair with Sigma-II generation drives (SGDM/SGDH series). Confirm your exact drive model and cable/connector configuration with us before ordering — Sigma-II motor/drive/cable combinations are model-specific.",
        "q": "What Yaskawa drive does this motor pair with?"
      },
      {
        "a": "Yaskawa's current servo generation is Sigma-7, but there is no single confirmed drop-in replacement for the SGMAH-04ADA-TF13 on file — flange size, shaft, brake and connector configuration all need to match. Send us your full nameplate details and we'll check current options rather than guess at a cross-reference.",
        "q": "Is there a current-generation replacement if I can't find a Sigma-II unit?"
      },
      {
        "a": "Motor only unless otherwise agreed — confirm what you need (cable, connector, brake wiring) when you request a quote so we can quote the full set correctly.",
        "q": "Does this include the encoder cable and connector?"
      },
      {
        "a": "Yes, sourced as original Japan-made Yaskawa stock. Ships within 24 hours if in stock, otherwise per the lead time confirmed at quote, via DHL/FedEx/UPS with full insurance and original packaging.",
        "q": "Is this genuine Yaskawa, and how is it shipped?"
      }
    ],
    "spec": "400W servo motor, 200V, 2.6A, 1.27N·m, 3000r/min, Japan original legacy spare",
    "brand": "Yaskawa",
    "model": "SGMAH-04ADA-TF13",
    "photo": "SGMAH-04ADA-TF13.jpg",
    "specs": [
      [
        "Series",
        "Sigma-II (Yaskawa)"
      ],
      [
        "Rated output",
        "400 W"
      ],
      [
        "Rated voltage",
        "200 V"
      ],
      [
        "Rated current",
        "2.6 A"
      ],
      [
        "Rated torque",
        "1.27 N·m"
      ],
      [
        "Rated speed",
        "3000 r/min"
      ],
      [
        "Origin",
        "Japan (original)"
      ]
    ],
    "series": "Sigma-II",
    "status": "legacy",
    "linkedin": "SGMAH-04ADA-TF13.png",
    "sell_price": 1005.27,
    "applications": [
      {
        "desc": "Sigma-II was Yaskawa's standard servo generation on machine tools and pick-and-place equipment built through the 2000s–early 2010s — this keeps an existing axis running without a drive/motor redesign.",
        "icon": "🛠️",
        "title": "Legacy machine tool / CNC axis maintenance"
      },
      {
        "desc": "Small/mid-torque indexing and web-handling axes on packaging lines built around Sigma-II hardware.",
        "icon": "📦",
        "title": "Packaging & converting machinery"
      },
      {
        "desc": "Direct swap for a failed Sigma-II axis in an existing line, avoiding a full drive/motor/cable re-engineering job.",
        "icon": "🤖",
        "title": "Assembly line retrofits"
      }
    ],
    "price_source": "ebay_ref",
    "sell_price_currency": "USD"
  },
  {
    "cat": "servo",
    "faq": [
      {
        "a": "Safe Torque Off certified to Category 3 / Performance Level D under ISO 13849 — the drive can safely remove motor torque as part of a machine safety circuit without external contactors.",
        "q": "What does STO CAT.3/D mean on the 2097-V34PR6-LM?"
      },
      {
        "a": "Kinetix 350 communicates over EtherNet/IP and is designed to integrate with Rockwell Automation Logix-family controllers — confirm your control architecture with us if you're unsure it fits.",
        "q": "Does this need a Logix controller to run?"
      },
      {
        "a": "Yes, in stock, genuine Allen-Bradley, sourced through official channels, ships within 24 hours.",
        "q": "Is this in stock and genuine Allen-Bradley?"
      }
    ],
    "spec": "Single-axis servo drive, 400/480VAC, 6.0A, STO CAT.3/D, EtherNet/IP, USA original",
    "brand": "Allen-Bradley",
    "model": "2097-V34PR6-LM",
    "photo": "2097-V34PR6-LM.jpg",
    "specs": [
      [
        "Type",
        "Single-axis servo drive"
      ],
      [
        "Voltage",
        "400/480 VAC"
      ],
      [
        "Rated current",
        "6.0 A"
      ],
      [
        "Safety",
        "STO CAT.3/D"
      ],
      [
        "Network",
        "EtherNet/IP"
      ],
      [
        "Series",
        "Kinetix 350"
      ],
      [
        "Origin",
        "USA (original)"
      ]
    ],
    "series": "Kinetix 350",
    "status": "instock",
    "linkedin": "2097-V34PR6-LM.png",
    "sell_price": 1911.68,
    "applications": [
      {
        "desc": "Kinetix 350 integrates directly into a Rockwell/Allen-Bradley EtherNet/IP control architecture — common where the rest of the line already runs Logix controllers.",
        "icon": "🤖",
        "title": "EtherNet/IP machine control integration"
      },
      {
        "desc": "Built-in STO (Safe Torque Off) to CAT.3/D lets the axis participate in a machine safety circuit without an external safety relay for torque removal.",
        "icon": "🛡️",
        "title": "Safety-rated axes"
      }
    ],
    "price_source": "ebay_ref",
    "sell_price_currency": "USD"
  },
  {
    "cat": "drives",
    "faq": [
      {
        "a": "30A applies in standard 3-wire (in-line) connection; 51A applies when wired in a Delta (inside-the-delta) configuration on the motor — confirm which wiring topology matches your installation before sizing.",
        "q": "What's the difference between the 3-wire and Delta current ratings on the 150-C30NBD?"
      },
      {
        "a": "Yes, in stock, genuine Allen-Bradley, sourced through official channels, ships within 24 hours.",
        "q": "Is this genuine Allen-Bradley and in stock?"
      }
    ],
    "spec": "Soft starter, 30A (3-wire)/51A (Delta), 3-phase 200–480V",
    "brand": "Allen-Bradley",
    "model": "150-C30NBD",
    "photo": "150-C30NBD.jpg",
    "specs": [
      [
        "Rated current",
        "30A (3-wire) / 51A (Delta)"
      ],
      [
        "Voltage",
        "3-phase 200-480V"
      ],
      [
        "Type",
        "Soft starter"
      ],
      [
        "Series",
        "SMC-3"
      ],
      [
        "Origin",
        "USA (original)"
      ]
    ],
    "series": "SMC-3",
    "status": "instock",
    "linkedin": "150-C30NBD.png",
    "sell_price": 402.36,
    "applications": [
      {
        "desc": "Reduces inrush current and mechanical shock on motor start/stop compared to direct-on-line starting — common on pumps, fans and conveyors where a full VFD isn't needed.",
        "icon": "🏭",
        "title": "Motor soft start/stop"
      }
    ],
    "price_source": "ebay_ref",
    "sell_price_currency": "USD"
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "Confirm your exact drive model against the ABB spare parts documentation or send us your drive's full nameplate — this is a specific internal board, not a universal part.",
        "q": "Which ABB drive series does the 3AFE68257913 fit?"
      },
      {
        "a": "Yes, in stock, genuine ABB, made in Finland, ships within 24 hours.",
        "q": "Is this genuine ABB and in stock?"
      }
    ],
    "spec": "Input bridge protection board, 3× Vishay components, RoHS, Finland original",
    "brand": "ABB",
    "model": "3AFE68257913",
    "photo": "3AFE68257913.jpg",
    "specs": [
      [
        "Type",
        "Input bridge protection board"
      ],
      [
        "Components",
        "3× Vishay components"
      ],
      [
        "Compliance",
        "RoHS"
      ],
      [
        "Origin",
        "Finland (original)"
      ]
    ],
    "series": "AIBP-51",
    "status": "instock",
    "applications": [
      {
        "desc": "Replacement protection board for the input rectifier bridge section of an ABB drive — used for board-level repair rather than replacing the whole drive.",
        "icon": "🔧",
        "title": "Drive input-bridge repair"
      }
    ]
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "Confirm your exact drive model against ABB spare parts documentation or send us your drive's full nameplate — this is a specific internal board, not a universal part.",
        "q": "Which ABB drive does the 3AFE68249457 fit?"
      },
      {
        "a": "Yes, in stock, genuine ABB, made in Finland, ships within 24 hours.",
        "q": "Is this genuine ABB and in stock?"
      }
    ],
    "spec": "Power supply board for drives, Finland original",
    "brand": "ABB",
    "model": "3AFE68249457",
    "photo": "3AFE68249457.jpg",
    "specs": [
      [
        "Type",
        "Power supply board for drives"
      ],
      [
        "Origin",
        "Finland (original)"
      ]
    ],
    "series": "APOW-01C + NRED-61",
    "status": "instock",
    "applications": [
      {
        "desc": "Board-level replacement for the internal power supply section of an ABB drive.",
        "icon": "🔧",
        "title": "Drive power-supply board repair"
      }
    ]
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "It's an IGBT gate driver board used in ABB ACS800 and ACS880 series industrial drives, built around the Fuji Electric 6MBI225U-120 IGBT module — it converts the drive's control signals into the gate signals needed to switch the power module and reports fault/status back to the drive.",
        "q": "What is the ABB 68561906A / AGDR-71C board used for?"
      },
      {
        "a": "Send us your ABB drive's full type code (from the nameplate) and, if visible, the IGBT module part number — we'll confirm whether the AGDR-71C / 68561906A is the correct board revision for your specific unit before you order.",
        "q": "How do I know if this is the right board for my drive?"
      },
      {
        "a": "We supply genuine ABB-sourced boards through official channels; if a tested-used option is also available for your specific need, we'll tell you clearly which one you're quoted — we don't sell mismatched or generically-compatible clones as ABB originals.",
        "q": "Is this a new or refurbished/repaired board?"
      },
      {
        "a": "Yes — if you need the power module as well as (or instead of) the gate driver board, tell us your drive's full type code and we'll quote both as a set or separately depending on what actually failed.",
        "q": "Can you also supply the matching Fuji 6MBI225U-120 IGBT module if that's the failed component?"
      },
      {
        "a": "Yes, this is an in-stock item — it ships within 24 hours via DHL, FedEx or UPS, with air freight typically arriving in 3–5 working days to most Asian, Middle Eastern and European destinations.",
        "q": "Is the 68561906A in stock and how fast can it ship?"
      },
      {
        "a": "Yes. Every Fouwell-supplied part is backed by a 12-month replacement warranty against manufacturing defects. Warranty doesn't cover damage from improper installation, incorrect wiring/voltage, or use outside ABB's official specifications.",
        "q": "Do you offer a warranty on this board?"
      },
      {
        "a": "Yes. Send your exact part number to info@fouwell.com and our engineers will confirm the current equivalent, availability and pricing — usually within one business day.",
        "q": "Can you help cross-reference an older or different ABB drive board part number?"
      }
    ],
    "spec": "IGBT gate drive board with Fuji 6MBI225U-120 module, for ACS800/ACS880",
    "brand": "ABB",
    "model": "68561906A",
    "photo": "68561906A.png",
    "specs": [
      [
        "Order code",
        "68561906A"
      ],
      [
        "Product type",
        "AGDR-71C — IGBT gate driver board"
      ],
      [
        "Used in",
        "ABB ACS800 and ACS880 series industrial drives"
      ],
      [
        "Key component",
        "Interfaces with a Fuji Electric 6MBI225U-120 IGBT module"
      ],
      [
        "Board function",
        "Converts low-level control signals into the gate drive signals needed to switch the power IGBT module, and reports fault/status back to the drive's control board"
      ],
      [
        "Handling",
        "ESD-sensitive board — anti-static precautions required during installation"
      ],
      [
        "Country of origin",
        "Finland (ABB official channel — original ABB drives spares business)"
      ]
    ],
    "series": "AGDR-71C",
    "status": "instock",
    "linkedin": "68561906A.png",
    "applications": [
      {
        "desc": "Common gate-driver replacement part for ACS800-series drives built around the Fuji 6MBI225U-120 IGBT module.",
        "icon": "⚙️",
        "title": "ACS800 general-purpose drives"
      },
      {
        "desc": "Also used in relevant ACS880 configurations sharing the same power module and gate-drive interface.",
        "icon": "🏭",
        "title": "ACS880 industrial drives"
      },
      {
        "desc": "Frequently sourced by panel builders and drive repair shops replacing a failed gate-driver stage rather than the entire power module or full drive.",
        "icon": "🔧",
        "title": "Drive repair & refurbishment"
      }
    ],
    "compatibility": [
      {
        "from": "Other AGDR-7xC board revisions",
        "note": "ABB has released multiple AGDR-7xC board revisions across ACS800/ACS880 generations — confirm your drive's exact type code and IGBT module (e.g. Fuji 6MBI225U-120) before ordering, since boards for different IGBT modules aren't interchangeable."
      },
      {
        "from": "Full ACS800/ACS880 power stage replacement",
        "note": "If the IGBT module itself (not just the gate driver) has failed, you'll need the module and board together — send us your drive's full type code and we'll confirm what's needed."
      }
    ]
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "It's the control panel cable linking an ABB drive's operator panel to the drive itself — confirm your exact drive model matches this cable's connector type before ordering.",
        "q": "What does the 3ABD64644521 cable connect?"
      },
      {
        "a": "Yes, in stock, genuine ABB, ships within 24 hours.",
        "q": "Is this genuine ABB and in stock?"
      }
    ],
    "spec": "Drive control panel cable, 3m",
    "brand": "ABB",
    "model": "3ABD64644521",
    "photo": "3ABD64644521.jpg",
    "specs": [
      [
        "Type",
        "Drive control panel cable"
      ],
      [
        "Length",
        "3 m"
      ]
    ],
    "series": "RPLC-03C",
    "status": "instock",
    "linkedin": "3ABD64644521.png",
    "applications": [
      {
        "desc": "Replacement cable connecting an ABB drive's control panel to the drive body — used when the original cable is damaged or missing.",
        "icon": "🔧",
        "title": "Drive control panel connection repair"
      }
    ]
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "Fibre optic provides electrical isolation between the high-voltage gate drive section and the main control board, avoiding noise coupling and providing safety isolation — standard practice in this class of drive electronics.",
        "q": "Why does this connection use fibre optic instead of copper wire?"
      },
      {
        "a": "Yes, in stock, genuine ABB, ships within 24 hours.",
        "q": "Is this genuine ABB and in stock?"
      }
    ],
    "spec": "Double plastic fibre optic cable, 5m, gate drive ↔ main control board",
    "brand": "ABB",
    "model": "61059113",
    "photo": "61059113.jpg",
    "specs": [
      [
        "Type",
        "Double plastic fibre optic cable"
      ],
      [
        "Length",
        "5 m"
      ],
      [
        "Application",
        "Gate drive ↔ main control board link"
      ]
    ],
    "series": "Plastic Fibre Optic",
    "status": "instock",
    "linkedin": "61059113.png",
    "applications": [
      {
        "desc": "Fibre optic link between an ABB drive's gate drive board and main control board — provides electrical isolation for the gate-firing signal path.",
        "icon": "🔌",
        "title": "Gate drive to main board signal isolation"
      }
    ]
  },
  {
    "cat": "controllers",
    "faq": [
      {
        "a": "No — Ethernet, 2×RS485 and CAN are all built into the CPU, so most small-machine communication needs are covered without add-on modules.",
        "q": "Does the AS228P-A need a separate communication module?"
      },
      {
        "a": "Yes, in stock, genuine Delta, ships within 24 hours.",
        "q": "Is this genuine Delta and in stock?"
      }
    ],
    "spec": "PLC CPU module, 16DI/12DO, 24VDC, built-in Ethernet + 2×RS485 + CAN, CE/UKCA/UL",
    "brand": "Delta",
    "model": "AS228P-A",
    "photo": "AS228P-A.jpg",
    "specs": [
      [
        "I/O",
        "16 DI / 12 DO"
      ],
      [
        "Power",
        "24 VDC"
      ],
      [
        "Communication",
        "Built-in Ethernet + 2× RS485 + CAN"
      ],
      [
        "Certification",
        "CE/UKCA/UL"
      ],
      [
        "Series",
        "AS200"
      ]
    ],
    "series": "AS200",
    "status": "instock",
    "linkedin": "AS228P-A.png",
    "sell_price": 356.59,
    "applications": [
      {
        "desc": "16DI/12DO CPU with built-in Ethernet and dual RS485+CAN suits small-to-mid machine control without extra communication modules.",
        "icon": "🏭",
        "title": "Compact machine control"
      }
    ],
    "price_source": "ebay_ref",
    "sell_price_currency": "USD"
  },
  {
    "cat": "servo",
    "faq": [
      {
        "a": "200-230VAC, CE/UKCA/UL certified.",
        "q": "What's the voltage range of the ASD-B3-0721-M?"
      },
      {
        "a": "ASDA-B3 drives pair with ECMA-series servo motors — confirm your exact motor model with us before ordering.",
        "q": "What Delta motor does this drive pair with?"
      },
      {
        "a": "Yes, in stock, genuine Delta, ships within 24 hours.",
        "q": "Is this in stock and genuine Delta?"
      }
    ],
    "spec": "750W servo drive, 200–230VAC, CE/UKCA/UL certified",
    "brand": "Delta",
    "model": "ASD-B3-0721-M",
    "photo": "ASD-B3-0721-M.jpg",
    "specs": [
      [
        "Rated output",
        "750 W"
      ],
      [
        "Voltage",
        "200–230 VAC"
      ],
      [
        "Certification",
        "CE/UKCA/UL"
      ],
      [
        "Series",
        "ASDA-B3"
      ]
    ],
    "series": "ASDA-B3",
    "status": "instock",
    "linkedin": "ASD-B3-0721-M.png",
    "sell_price": 381.09,
    "applications": [
      {
        "desc": "ASDA-B3 is Delta's current general-purpose servo line — machine tool, packaging and pick-and-place axes at the 750W class.",
        "icon": "🏭",
        "title": "General machine-axis servo drives"
      }
    ],
    "price_source": "ebay_ref",
    "sell_price_currency": "USD"
  },
  {
    "cat": "drives",
    "faq": [
      {
        "a": "0.4kW / 0.5HP, 3-phase 380-480V input, built-in EMC filter, CE/UL certified.",
        "q": "What's the power rating of the LSLV0004G100-4E0NN?"
      },
      {
        "a": "Yes, in stock, genuine LS Electric, ships within 24 hours.",
        "q": "Is this in stock and genuine LS Electric?"
      }
    ],
    "spec": "0.4kW/0.5HP inverter, 3-phase 380–480V, CE/UL, built-in EMC",
    "brand": "LS Electric",
    "model": "LSLV0004G100-4E0NN",
    "photo": "LSLV0004G100-4E0NN.jpg",
    "specs": [
      [
        "Power",
        "0.4 kW / 0.5 HP"
      ],
      [
        "Input",
        "3-phase 380–480 V"
      ],
      [
        "Series",
        "G100"
      ],
      [
        "EMC",
        "Built-in EMC filter"
      ],
      [
        "Certification",
        "CE/UL"
      ],
      [
        "Origin",
        "Korea"
      ]
    ],
    "series": "G100",
    "status": "instock",
    "linkedin": "LSLV0004G100-4E0NN.png",
    "applications": [
      {
        "desc": "Compact general-purpose inverter for small pumps, fans and conveyors at the sub-1kW class.",
        "icon": "🏭",
        "title": "Small machine speed control"
      }
    ]
  },
  {
    "cat": "controllers",
    "faq": [
      {
        "a": "No. It is an XGT positioning module used within a suitable PLC configuration.",
        "q": "Is the XGF-PD4H a PLC CPU?"
      },
      {
        "a": "The complete model is XGF-PD4H, with four axes and line driver pulse output.",
        "q": "What are its key identification points?"
      },
      {
        "a": "It describes the maximum output pulse rate, not guaranteed machine performance.",
        "q": "What does 4 Mpps describe?"
      },
      {
        "a": "No. Check the output interface, CPU, firmware, wiring and project requirements as well.",
        "q": "Can I order by axis count alone?"
      },
      {
        "a": "The available supply scope has not been established. Request an itemized quotation.",
        "q": "Are cables and connectors included?"
      },
      {
        "a": "Visit [Fouwell](https://www.fouwell.com/) and provide XGF-PD4H, quantity, destination and the relevant system information.",
        "q": "How do I request a quote?"
      }
    ],
    "spec": "LS Electric XGT 4-axis positioning module XGF-PD4H, line-driver pulse output, maximum output rate 4 Mpps, maximum encoder input 500 kpps, maximum connection distance 10 m",
    "brand": "LS Electric",
    "model": "XGF-PD4H",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/ls-electric-xgt-xgf-pd4h/10967.jpg",
    "specs": [
      [
        "Type",
        "Positioning module"
      ],
      [
        "Output",
        "Line-drive differential pulse"
      ],
      [
        "Axes",
        "4-axis"
      ],
      [
        "Certification",
        "UL/CE/KC"
      ],
      [
        "Origin",
        "Korea"
      ],
      [
        "Series",
        "XGT"
      ]
    ],
    "series": "XGT",
    "status": "instock",
    "linkedin": "XGF-PD4H.png",
    "overview": "The LS Electric XGF-PD4H is a four-axis positioning module for XGT PLC configurations. It provides line driver pulse output up to 4 Mpps for compatible drive interfaces. Use this page to identify the module and prepare a selection inquiry; confirm the CPU, firmware, wiring and required accessories before ordering.",
    "sell_price": 920.84,
    "overview_ru": "LS Electric XGF-PD4H — модуль позиционирования серии XGT для управления четырьмя осями. Он формирует импульсные команды через интерфейс Line Driver с частотой до 4 Mpps. Модуль рассматривают для совместимой конфигурации ПЛК и приводов. Перед заказом необходимо проверить модель CPU, версии программного обеспечения, электрический интерфейс и схему подключения оборудования.",
    "applications": [
      {
        "desc": "4-axis line-drive differential pulse output module for coordinating multiple stepper/servo axes from an LS Electric XGT PLC.",
        "icon": "🤖",
        "title": "Multi-axis pulse-driven positioning"
      }
    ],
    "price_source": "ebay_ref",
    "meta_description": "Review the LS Electric XGF-PD4H: four axes, line driver pulse output up to 4 Mpps. Check CPU versions, drive interface and wiring before requesting a quote.",
    "meta_description_ru": "XGF-PD4H серии XGT: 4 оси, выход Line Driver до 4 Mpps. Проверьте версию CPU, интерфейс привода и подключение перед заказом.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "drives",
    "faq": [
      {
        "a": "G (18.5kW) is the heavy-duty/constant-torque rating for loads like conveyors and compressors; P (22kW) is the variable-torque rating for fan/pump-type loads — the same physical unit is dual-rated depending on how it's configured.",
        "q": "What do the G and P ratings mean on the GD200A-018G/022P-4?"
      },
      {
        "a": "Yes, in stock, genuine INVT, ships within 24 hours.",
        "q": "Is this in stock and genuine INVT?"
      }
    ],
    "spec": "18.5kW (G heavy duty) / 22kW (P variable torque) inverter, 3-phase 380–440V",
    "brand": "INVT",
    "model": "GD200A-018G/022P-4",
    "specs": [
      [
        "Power",
        "18.5 kW (G, heavy duty) / 22 kW (P, variable torque)"
      ],
      [
        "Input",
        "3-phase 380–440 V"
      ],
      [
        "Series",
        "GD200A"
      ]
    ],
    "series": "GD200A",
    "status": "instock",
    "linkedin": "GD200A-018G_022P-4.png",
    "sell_price": 1110.59,
    "applications": [
      {
        "desc": "INVT's mainstream general-purpose inverter line, dual-rated for constant-torque (heavy duty) or variable-torque loads like fans and pumps at this power class.",
        "icon": "🏭",
        "title": "General-purpose motor control"
      }
    ],
    "price_source": "ebay_ref",
    "sell_price_currency": "USD"
  },
  {
    "cat": "hmi",
    "faq": [
      {
        "a": "Yes, IP65-rated front panel — suitable for cabinet-door mounting in washdown/dusty environments, subject to correct panel gasket installation.",
        "q": "Is the front of the PFXGP4301TADW washdown-rated?"
      },
      {
        "a": "GP4000 supports multi-protocol PLC communication over RS-232/485 and Ethernet — confirm your specific PLC brand/protocol with us if you're unsure of compatibility.",
        "q": "What PLCs does this GP4000-series HMI communicate with?"
      },
      {
        "a": "Yes, in stock, genuine Pro-face, ships within 24 hours.",
        "q": "Is this genuine Pro-face and in stock?"
      }
    ],
    "spec": "7.5\" TFT touchscreen, 640×480, RS-232/485 + Ethernet, IP65, DC24V",
    "brand": "Pro-face",
    "model": "PFXGP4301TADW",
    "photo": "PFXGP4301TADW.jpg",
    "specs": [
      [
        "Screen",
        "7.5\" TFT touchscreen"
      ],
      [
        "Resolution",
        "640×480"
      ],
      [
        "Communication",
        "RS-232/485 + Ethernet"
      ],
      [
        "Protection",
        "IP65 (front)"
      ],
      [
        "Power",
        "DC24V"
      ],
      [
        "Series",
        "GP4000"
      ]
    ],
    "series": "GP4000",
    "status": "instock",
    "linkedin": "PFXGP4301TADW.png",
    "sell_price": 292.71,
    "applications": [
      {
        "desc": "IP65-rated front panel suits mounting directly on a control cabinet door in washdown or dusty environments.",
        "icon": "🖥️",
        "title": "Machine operator interface"
      }
    ],
    "price_source": "ebay_ref",
    "sell_price_currency": "USD"
  },
  {
    "cat": "hmi",
    "faq": [
      {
        "a": "It's a Beckhoff CP6702 Panel PC — a full industrial PC (Celeron 1.4GHz, 2GB RAM, 20GB CFast storage) with a touchscreen, not a fixed-function HMI. It runs a full OS and your SCADA/HMI software.",
        "q": "Is this a full PC or a dedicated HMI panel?"
      },
      {
        "a": "Confirm the exact OS/image with us at RFQ — Beckhoff Panel PCs are typically offered in multiple Windows configurations depending on the order code.",
        "q": "What operating system does the CP6702 ship with?"
      },
      {
        "a": "Yes, in stock, genuine Beckhoff, ships within 24 hours.",
        "q": "Is this genuine Beckhoff and in stock?"
      }
    ],
    "spec": "15\" touch Panel PC, Celeron 1.4GHz, 2GB RAM, 20GB CFast, DC24V",
    "brand": "Beckhoff",
    "model": "CP6702-1028-0040",
    "specs": [
      [
        "Screen",
        "15\" touch Panel PC"
      ],
      [
        "Processor",
        "Celeron 1.4GHz"
      ],
      [
        "Memory",
        "2GB RAM"
      ],
      [
        "Storage",
        "20GB CFast"
      ],
      [
        "Power",
        "DC24V"
      ],
      [
        "Series",
        "CP6702"
      ]
    ],
    "series": "CP6702",
    "status": "instock",
    "linkedin": "CP6702-1028-0040.png",
    "sell_price": 9932.25,
    "applications": [
      {
        "desc": "Full Panel PC (not a dedicated HMI controller) — runs Windows-based SCADA/HMI software directly, suited to machines needing more processing power or software flexibility than a fixed-function HMI provides.",
        "icon": "🖥️",
        "title": "Panel PC for SCADA/HMI runtime"
      }
    ],
    "price_source": "ebay_ref",
    "sell_price_currency": "USD"
  },
  {
    "cat": "sensors",
    "faq": [
      {
        "a": "It's VEGA's ordering code encoding antenna type (PP horn), process connection, output signal, seal material and other build options for this specific 80GHz radar level sensor. Send us your full nameplate code and we can confirm the exact configuration or find the closest sourceable match.",
        "q": "What does the long order code on this VEGAPULS 6X mean?"
      },
      {
        "a": "They're different radar generations: the 6X operates at 80GHz with a narrower beam angle (better for tight nozzles and internal obstructions), while the 64 is VEGA's 26GHz compact line. They aren't interchangeable — the right choice depends on your tank geometry and process conditions, which we're happy to help confirm.",
        "q": "What's the difference between this VEGAPULS 6X and the VEGAPULS 64 you also sell?"
      },
      {
        "a": "Through Bluetooth using the VEGA Tools smartphone app, or via PACTware with the VEGA DTM — no need to open the housing or bring a special programming cable to site.",
        "q": "How do I configure or commission this sensor?"
      },
      {
        "a": "4–20mA with HART, in a standard 2-wire loop-powered configuration — compatible with most existing analog level-monitoring loops and PLC analog inputs.",
        "q": "What output signal does this unit provide?"
      },
      {
        "a": "Yes, this is an in-stock item — it ships within 24 hours via DHL, FedEx or UPS, with air freight typically arriving in 3–5 working days to most Asian, Middle Eastern and European destinations.",
        "q": "Is this VEGAPULS 6X in stock and how fast can it ship?"
      },
      {
        "a": "Yes. Every Fouwell-supplied part is backed by a 12-month replacement warranty against manufacturing defects. Warranty doesn't cover damage from improper installation, incorrect wiring/voltage, or use outside VEGA's official specifications.",
        "q": "Do you offer a warranty on this sensor?"
      },
      {
        "a": "Yes. Send your exact order code to info@fouwell.com and our engineers will confirm the current equivalent, availability and pricing — usually within one business day.",
        "q": "Can you help cross-reference an older or different VEGA part number?"
      }
    ],
    "spec": "80GHz radar level meter, PP horn antenna, 120m range, 4–20mA HART, IP66/68, Germany original",
    "brand": "VEGA",
    "model": "PS6X.2SWYDBXATKMKHAXXXXXXX",
    "photo": "PS6X.2SWYDBXATKMKHAXXXXXXX.jpg",
    "specs": [
      [
        "Order code",
        "PS6X.2SWYDBXATKMKHAXXXXXXX"
      ],
      [
        "Product type",
        "VEGAPULS 6X — 80GHz radar level transmitter"
      ],
      [
        "Antenna",
        "PP (polypropylene) horn antenna"
      ],
      [
        "Measuring range",
        "Up to 120 m"
      ],
      [
        "Output signal",
        "4–20mA HART (2-wire loop-powered)"
      ],
      [
        "Protection rating",
        "IP66/IP68"
      ],
      [
        "Commissioning",
        "Bluetooth (VEGA Tools smartphone app) or PACTware/DTM — no need to open the housing"
      ],
      [
        "Process connection",
        "Threaded or flanged per ordering code — confirm the exact connection size from your original order"
      ],
      [
        "Product line position",
        "6X series — VEGA's current 80GHz radar generation, successor to the earlier 26GHz 60-series (e.g. VEGAPULS 64, also in our catalog)"
      ],
      [
        "Country of origin",
        "Germany (VEGA official channel)"
      ]
    ],
    "series": "VEGAPULS 6X",
    "status": "instock",
    "linkedin": "PS6X.2SWYDBXATKMKHAXXXXXXX.png",
    "applications": [
      {
        "desc": "80GHz focusing handles dusty conditions and internal obstructions (agitators, ladders) common in solids storage better than lower-frequency radar.",
        "icon": "🛢️",
        "title": "Bulk solids & silo level"
      },
      {
        "desc": "Non-contact measurement with no moving parts — suited to tanks where fouling, foam or vapor would affect contact-based level sensors.",
        "icon": "💧",
        "title": "Liquid storage tanks"
      },
      {
        "desc": "The narrow beam angle and advanced signal processing filter out false echoes from condensation, agitator blades and turbulent surfaces.",
        "icon": "🏭",
        "title": "Process vessels with condensation/turbulence"
      }
    ],
    "compatibility": [
      {
        "from": "VEGAPULS 64 (26GHz, also in our catalog)",
        "note": "A different radar generation, not a direct swap — the 64 is VEGA's compact 26GHz line, the 6X is the newer 80GHz line with a narrower beam angle. Confirm which frequency your application was originally specified for before substituting."
      },
      {
        "from": "Earlier VEGAPULS 6X hardware/firmware revisions",
        "note": "Same 80GHz platform — send your exact order code (the long string on the nameplate) and we'll confirm parameter/output compatibility before shipment."
      }
    ]
  },
  {
    "cat": "sensors",
    "faq": [
      {
        "a": "Yes — IP66/IP67 Type 4X rating covers outdoor weather exposure directly. Confirm cable gland/connector installation is correctly sealed for full-rating protection.",
        "q": "Can the PS6X-222-2TC be mounted outdoors without extra protection?"
      },
      {
        "a": "A HART modem/communicator or a compatible DCS/PLC HART interface is needed for full digital configuration; the 4-20mA loop itself works with standard analog input cards.",
        "q": "Does this need a separate HART modem to configure?"
      },
      {
        "a": "Yes, in stock, genuine VEGA, made in Germany, ships within 24 hours.",
        "q": "Is this genuine VEGA and in stock?"
      }
    ],
    "spec": "80GHz radar level meter, outdoor IP66/IP67 Type 4X, 4–20mA HART, Germany original",
    "brand": "VEGA",
    "model": "PS6X-222-2TC",
    "photo": "VEGAPULS-6X.jpg",
    "specs": [
      [
        "Frequency",
        "80 GHz radar"
      ],
      [
        "Protection",
        "IP66/IP67 Type 4X"
      ],
      [
        "Output",
        "4-20mA HART"
      ],
      [
        "Application",
        "Outdoor level measurement"
      ],
      [
        "Series",
        "VEGAPULS 6X"
      ],
      [
        "Origin",
        "Germany"
      ]
    ],
    "series": "VEGAPULS 6X",
    "status": "instock",
    "linkedin": "PS6X-222-2TC.png",
    "applications": [
      {
        "desc": "80GHz radar with IP66/67 Type 4X protection handles outdoor weather exposure directly — no separate enclosure needed for the transmitter head.",
        "icon": "📡",
        "title": "Outdoor tank/silo level measurement"
      },
      {
        "desc": "4-20mA HART output integrates directly into existing DCS/PLC analog loops while still allowing digital configuration/diagnostics over HART.",
        "icon": "🏭",
        "title": "HART-integrated process control"
      }
    ]
  },
  {
    "cat": "sensors",
    "faq": [
      {
        "a": "Full stainless steel construction with PTFE — suited to hygienic (food/pharma) and chemically aggressive process media that would corrode standard sensor materials. Confirm exact chemical compatibility for your specific media with us or VEGA's compatibility charts.",
        "q": "What media is the PS64.RXHCAHXBM00M's wetted parts suited to?"
      },
      {
        "a": "30m measuring range, −1 to 10 bar process pressure rating.",
        "q": "What's the maximum measuring range and pressure rating?"
      },
      {
        "a": "Yes, in stock, genuine VEGA, made in Germany, ships within 24 hours.",
        "q": "Is this genuine VEGA and in stock?"
      }
    ],
    "spec": "80GHz compact radar, full stainless steel, PTFE, −1~10bar, 30m range, Germany original",
    "brand": "VEGA",
    "model": "PS64.RXHCAHXBM00M",
    "photo": "VEGAPULS-64.jpg",
    "specs": [
      [
        "Frequency",
        "80 GHz radar (compact)"
      ],
      [
        "Wetted material",
        "Full stainless steel + PTFE"
      ],
      [
        "Range",
        "−1 to 10 bar / 30 m"
      ],
      [
        "Series",
        "VEGAPULS 64"
      ],
      [
        "Origin",
        "Germany"
      ]
    ],
    "series": "VEGAPULS 64",
    "status": "instock",
    "linkedin": "PS64.RXHCAHXBM00M.png",
    "applications": [
      {
        "desc": "Full stainless-steel + PTFE wetted parts suit hygienic (food/pharma) or chemically aggressive process media where standard sensor materials would corrode.",
        "icon": "📡",
        "title": "Hygienic/chemical-resistant level measurement"
      },
      {
        "desc": "Rated to 10 bar, suited to pressurized tanks and reactors beyond what an atmospheric-only level sensor can handle.",
        "icon": "🧪",
        "title": "High-pressure vessel level measurement"
      }
    ]
  },
  {
    "cat": "sensors",
    "faq": [
      {
        "a": "Teach-in lets you set the sensor's switching/analog range directly at the sensor (button press at target positions) instead of programming it through a separate configuration tool.",
        "q": "What does teach-in mean on the 943-F4V-2D-1C0-300E?"
      },
      {
        "a": "Yes, in stock, genuine Honeywell, ships within 24 hours.",
        "q": "Is this genuine Honeywell and in stock?"
      }
    ],
    "spec": "Proximity sensor, analog 0–10V + switching output, teach-in, 15–30VDC",
    "brand": "Honeywell",
    "model": "943-F4V-2D-1C0-300E",
    "photo": "943-F4V-2D-1C0-300E.jpg",
    "specs": [
      [
        "Output",
        "Analog 0-10V + switching output"
      ],
      [
        "Feature",
        "Teach-in"
      ],
      [
        "Power",
        "15-30 VDC"
      ],
      [
        "Series",
        "943"
      ]
    ],
    "series": "943",
    "status": "instock",
    "sell_price": 709.04,
    "applications": [
      {
        "desc": "Combined analog 0-10V and switching output lets one sensor feed both a continuous PLC reading and a discrete alarm/trigger point.",
        "icon": "📏",
        "title": "Distance/level sensing with analog output"
      }
    ],
    "price_source": "ebay_ref",
    "sell_price_currency": "USD"
  },
  {
    "cat": "sensors",
    "faq": [
      {
        "a": "5mm nominal sensing distance for ferrous/non-ferrous metal targets, M12 housing, PNP NO 3-wire output.",
        "q": "What's the sensing distance of the Ni5-G12K-AP6X?"
      },
      {
        "a": "Yes, in stock, genuine TURCK, ships within 24 hours.",
        "q": "Is this genuine TURCK and in stock?"
      }
    ],
    "spec": "M12 inductive proximity switch, PNP NO 3-wire, Sn 5mm, 10–30VDC, CE/UL",
    "brand": "TURCK",
    "model": "Ni5-G12K-AP6X",
    "photo": "Ni5-G12K-AP6X.jpg",
    "specs": [
      [
        "Sensing distance",
        "5 mm"
      ],
      [
        "Output",
        "PNP NO, 3-wire"
      ],
      [
        "Housing",
        "M12"
      ],
      [
        "Power",
        "10-30 VDC"
      ],
      [
        "Certification",
        "CE/UL"
      ],
      [
        "Series",
        "Ni5-G12K"
      ]
    ],
    "series": "Ni5-G12K",
    "status": "instock",
    "linkedin": "Ni5-G12K-AP6X.png",
    "sell_price": 25.46,
    "applications": [
      {
        "desc": "M12 PNP inductive proximity switch for general presence/position detection on conveyors, indexing tables and machine guards.",
        "icon": "🔍",
        "title": "Standard machine proximity detection"
      }
    ],
    "price_source": "ebay_ref",
    "sell_price_currency": "USD"
  },
  {
    "cat": "sensors",
    "faq": [
      {
        "a": "240-4800 PSI adjustable setpoint range, stainless steel wetted parts, NEMA 4 enclosure, 10A switch rating.",
        "q": "What's the pressure range of the B2T-A48SS-P5?"
      },
      {
        "a": "Yes, in stock, genuine Barksdale, sourced from official channels, ships within 24 hours.",
        "q": "Is this genuine Barksdale and in stock?"
      }
    ],
    "spec": "Pressure switch, 240–4800 PSI, SS wetted parts, NEMA 4, 10A, USA original",
    "brand": "Barksdale",
    "model": "B2T-A48SS-P5",
    "photo": "B2T-A48SS-P5.jpg",
    "specs": [
      [
        "Range",
        "240–4800 PSI"
      ],
      [
        "Wetted parts",
        "Stainless steel"
      ],
      [
        "Enclosure",
        "NEMA 4"
      ],
      [
        "Switch rating",
        "10 A"
      ],
      [
        "Series",
        "B2T"
      ],
      [
        "Origin",
        "USA (original)"
      ]
    ],
    "series": "B2T",
    "status": "instock",
    "linkedin": "B2T-A48SS-P5.png",
    "sell_price": 866,
    "applications": [
      {
        "desc": "240-4800 PSI range with stainless wetted parts suits high-pressure hydraulic systems where a general-purpose pressure switch isn't rated high enough.",
        "icon": "🏭",
        "title": "High-pressure hydraulic/pneumatic monitoring"
      }
    ],
    "price_source": "ebay_ref",
    "sell_price_currency": "USD"
  },
  {
    "cat": "sensors",
    "faq": [
      {
        "a": "4096 steps per revolution (singleturn) × 4096 revolutions (multiturn) = 24-bit total absolute resolution — position is retained through power loss without a battery, unlike an incremental encoder.",
        "q": "What does 4096×4096 (24-bit) resolution mean on the OCD-DPC1B-1212-C100-H3P?"
      },
      {
        "a": "Yes, in stock, genuine POSITAL, made in Poland, ships within 24 hours.",
        "q": "Is this genuine POSITAL and in stock?"
      }
    ],
    "spec": "Multiturn absolute encoder, 4096×4096 (24-bit), Profibus DP, Made in Poland",
    "brand": "POSITAL",
    "model": "OCD-DPC1B-1212-C100-H3P",
    "photo": "OCD-DPC1B-1212-C100-H3P.jpg",
    "specs": [
      [
        "Type",
        "Multiturn absolute encoder"
      ],
      [
        "Resolution",
        "4096×4096 (24-bit)"
      ],
      [
        "Interface",
        "Profibus DP"
      ],
      [
        "Origin",
        "Poland"
      ],
      [
        "Series",
        "OCD-DPC1B"
      ]
    ],
    "series": "OCD-DPC1B",
    "status": "instock",
    "linkedin": "OCD-DPC1B-1212-C100-H3P.png",
    "sell_price": 635.63,
    "applications": [
      {
        "desc": "24-bit multiturn absolute resolution over Profibus DP suits crane, hoist and large-axis positioning where power-loss position retention and network integration both matter.",
        "icon": "🎯",
        "title": "Absolute position feedback on Profibus networks"
      }
    ],
    "price_source": "ebay_ref",
    "sell_price_currency": "USD"
  },
  {
    "cat": "sensors",
    "faq": [
      {
        "a": "500 pulses per revolution, differential ABZ output, wide 5-30VDC supply range.",
        "q": "What's the pulse resolution of the CSP50-8-500BZ-5-30TG5?"
      },
      {
        "a": "Yes, in stock, ships within 24 hours.",
        "q": "Is this in stock?"
      }
    ],
    "spec": "Incremental rotary encoder, 500PPR, 8mm shaft, DC5–30V, differential ABZ output",
    "brand": "CX",
    "model": "CSP50-8-500BZ-5-30TG5",
    "photo": "CSP50-8-500BZ-5-30TG5.jpg",
    "specs": [
      [
        "Type",
        "Incremental rotary encoder"
      ],
      [
        "Resolution",
        "500 PPR"
      ],
      [
        "Shaft",
        "8mm"
      ],
      [
        "Power",
        "DC5-30V"
      ],
      [
        "Output",
        "Differential ABZ"
      ],
      [
        "Series",
        "CSP50"
      ]
    ],
    "series": "CSP50",
    "status": "instock",
    "linkedin": "CSP50-8-500BZ-5-30TG5.png",
    "sell_price": 76.76,
    "applications": [
      {
        "desc": "500PPR incremental encoder with differential ABZ output for speed and relative-position feedback on servo/stepper motion axes.",
        "icon": "🎯",
        "title": "Speed/position feedback for motion control"
      }
    ],
    "price_source": "ebay_ref",
    "sell_price_currency": "USD"
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "No — it's a passive breakout module, purely wiring 32 screw terminals to the ribbon cable connector with no active signal conditioning.",
        "q": "Does the SKH-F48 include any active electronics?"
      },
      {
        "a": "Yes, in stock, genuine Weidmüller, made in Poland, ships within 24 hours.",
        "q": "Is this genuine Weidmüller and in stock?"
      }
    ],
    "spec": "Passive interface terminal module, 32-point screw terminal ↔ ribbon cable, DIN rail, CE, Made in Poland",
    "brand": "Weidmüller",
    "model": "SKH-F48",
    "photo": "SKH-F48.jpg",
    "specs": [
      [
        "Type",
        "Passive interface terminal module"
      ],
      [
        "Terminals",
        "32-point screw terminal ↔ ribbon cable"
      ],
      [
        "Mounting",
        "DIN rail"
      ],
      [
        "Certification",
        "CE"
      ],
      [
        "Origin",
        "Poland"
      ],
      [
        "Series",
        "SKH"
      ]
    ],
    "series": "SKH",
    "status": "instock",
    "linkedin": "SKH-F48.png",
    "sell_price": 33,
    "applications": [
      {
        "desc": "Breaks out a PLC's ribbon-cable I/O connector to individual screw terminals on a DIN rail, simplifying field wiring without a dedicated terminal block per point.",
        "icon": "🔌",
        "title": "PLC I/O signal breakout"
      }
    ],
    "price_source": "ebay_ref",
    "sell_price_currency": "USD"
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "Via DIP switches on the unit — no external programming tool needed, adjustable directly on the relay body.",
        "q": "How are the trip thresholds set on the U3N-400?"
      },
      {
        "a": "Yes, in stock, genuine FANOX, made in Spain, ships within 24 hours.",
        "q": "Is this genuine FANOX and in stock?"
      }
    ],
    "spec": "3-phase + neutral voltage monitoring relay, 400VAC, DIP-adjustable thresholds, 2 relay outputs, Made in Spain",
    "brand": "FANOX",
    "model": "U3N-400",
    "photo": "U3N-400.jpg",
    "specs": [
      [
        "Type",
        "3-phase + neutral voltage monitoring relay"
      ],
      [
        "Voltage",
        "400VAC"
      ],
      [
        "Adjustment",
        "DIP-adjustable thresholds"
      ],
      [
        "Outputs",
        "2 relay outputs"
      ],
      [
        "Origin",
        "Spain"
      ],
      [
        "Series",
        "U3N"
      ]
    ],
    "series": "U3N",
    "status": "instock",
    "linkedin": "U3N-400.png",
    "sell_price": 209.95,
    "applications": [
      {
        "desc": "Monitors 3-phase + neutral supply for under/over-voltage and phase-loss conditions, tripping motor circuits before a voltage fault causes motor damage.",
        "icon": "⚡",
        "title": "Phase-loss/voltage-fault protection"
      }
    ],
    "price_source": "ebay_ref",
    "sell_price_currency": "USD"
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "Follow your hydraulic system's maintenance schedule or filter differential-pressure indicator — replacement interval depends on system contamination load, not a fixed universal number.",
        "q": "How often should the 1.0630-H6XL-A00-0-M be replaced?"
      },
      {
        "a": "Yes, in stock, genuine Bosch Rexroth, made in Germany, ships within 24 hours.",
        "q": "Is this genuine Bosch Rexroth and in stock?"
      }
    ],
    "spec": "Replacement hydraulic filter element, German factory original",
    "brand": "Bosch Rexroth",
    "model": "1.0630-H6XL-A00-0-M",
    "photo": "1.0630-H6XL-A00-0-M.jpg",
    "specs": [
      [
        "Type",
        "Hydraulic filter element"
      ],
      [
        "Origin",
        "Germany (factory original)"
      ]
    ],
    "series": "H6XL",
    "status": "instock",
    "sell_price": 234.8,
    "applications": [
      {
        "desc": "Scheduled replacement element for hydraulic filter housings using the H6XL series — keeping hydraulic fluid clean to protect pumps and valves from contamination wear.",
        "icon": "🔧",
        "title": "Hydraulic system filter replacement"
      }
    ],
    "price_source": "ebay_ref",
    "sell_price_currency": "USD"
  },
  {
    "cat": "sensors",
    "faq": [
      {
        "a": "Yes — this is a custom-spec conductive-plastic potentiometer; send your required resistance value and travel range and we'll confirm what's available/producible.",
        "q": "Can the resistance/travel range be customized on the WDJ36-II?"
      },
      {
        "a": "Bulk stock available — send your required quantity and specification for a quote.",
        "q": "Is this in stock?"
      }
    ],
    "spec": "Precision conductive-plastic potentiometer, custom resistance/travel, bulk stock",
    "brand": "Tianhe",
    "model": "WDJ36-II",
    "photo": "WDJ36-II.jpg",
    "specs": [
      [
        "Type",
        "Precision conductive-plastic potentiometer"
      ],
      [
        "Resistance/travel",
        "Custom (per order)"
      ],
      [
        "Series",
        "WDJ36"
      ]
    ],
    "series": "WDJ36",
    "status": "instock",
    "linkedin": "WDJ36-II.png",
    "sell_price": 87.97,
    "applications": [
      {
        "desc": "Conductive-plastic potentiometer for position/angle feedback where a custom resistance and travel range is needed for the application, rather than a fixed off-the-shelf spec.",
        "icon": "📏",
        "title": "Custom position feedback"
      }
    ],
    "price_source": "ebay_ref",
    "sell_price_currency": "USD"
  },
  {
    "cat": "drives",
    "faq": [
      {
        "a": "The 1350r/min motor speed is reduced to roughly 67.5r/min at the output shaft through the built-in 20:1 gear ratio.",
        "q": "What output speed does the 5GN-20-K give with its 20:1 gearhead?"
      },
      {
        "a": "Yes, in stock, ships within 24 hours.",
        "q": "Is this in stock?"
      }
    ],
    "spec": "Single-phase AC gear motor, 120W, 220V 60Hz, 1350r/min, 20:1 ratio",
    "brand": "DPG",
    "model": "5GN-20-K",
    "photo": "5GN-20-K.jpg",
    "specs": [
      [
        "Power",
        "120 W"
      ],
      [
        "Voltage",
        "220 V, 60 Hz"
      ],
      [
        "Speed",
        "1350 r/min (motor), 20:1 gear ratio"
      ],
      [
        "Type",
        "Single-phase AC gear motor"
      ],
      [
        "Series",
        "5IK120GN-CF"
      ]
    ],
    "series": "5IK120GN-CF",
    "status": "instock",
    "linkedin": "5GN-20-K.png",
    "sell_price": 257.21,
    "applications": [
      {
        "desc": "20:1 gear ratio brings 1350r/min motor speed down to a low-speed output shaft suited to indexing tables, small conveyors and mixers.",
        "icon": "⚙️",
        "title": "Low-speed indexing drives"
      }
    ],
    "price_source": "ebay_ref",
    "sell_price_currency": "USD"
  },
  {
    "cat": "servo",
    "faq": [
      {
        "a": "80mm frame (80ST series), 0.75kW rated output, 2.39N·m rated torque, 3000RPM rated speed, 220V.",
        "q": "What's the frame size and rating of the 80ST-M02430?"
      },
      {
        "a": "Yes, in stock, ships within 24 hours.",
        "q": "Is this in stock?"
      }
    ],
    "spec": "0.75kW AC servo motor, 220V, 2.39N·m, 3000RPM",
    "brand": "General",
    "model": "80ST-M02430",
    "specs": [
      [
        "Rated output",
        "0.75 kW"
      ],
      [
        "Voltage",
        "220 V"
      ],
      [
        "Rated torque",
        "2.39 N·m"
      ],
      [
        "Rated speed",
        "3000 RPM"
      ],
      [
        "Frame",
        "80ST"
      ]
    ],
    "series": "80ST",
    "status": "instock",
    "linkedin": "R88M-KE75030H.png",
    "sell_price": 364.94,
    "applications": [
      {
        "desc": "80ST-frame AC servo motor for general machine positioning axes at the sub-1kW class.",
        "icon": "🏭",
        "title": "General AC servo axes"
      }
    ],
    "price_source": "ebay_ref",
    "sell_price_currency": "USD"
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "Not recommended — capacitor-switching contactors are built to handle the high inrush current of charging a capacitor bank on closing; a standard motor contactor substituted here typically has a much shorter service life or fails outright.",
        "q": "Can a standard AC contactor be used instead of the UA75-30-00RA for capacitor switching?"
      },
      {
        "a": "Yes, in stock, genuine ABB, ships within 24 hours.",
        "q": "Is this genuine ABB and in stock?"
      }
    ],
    "spec": "The ABB UA75-30-00RA is a capacitor-switching contactor rated for 400V/60kvar power factor correction duty",
    "brand": "ABB",
    "model": "UA75-30-00RA",
    "photo": "UA75-30-00RA.jpg",
    "specs": [
      [
        "Type",
        "Capacitor-switching contactor"
      ],
      [
        "Rating",
        "400V / 60kvar power factor correction"
      ]
    ],
    "series": "UA75",
    "status": "instock",
    "sell_price": 281.12,
    "applications": [
      {
        "desc": "Specifically designed to switch capacitor banks for power-factor correction — standard AC contactors aren't rated for the high inrush current of capacitor switching and can fail prematurely if substituted.",
        "icon": "⚡",
        "title": "Power factor correction switching"
      }
    ],
    "price_source": "ebay_ref",
    "sell_price_currency": "USD"
  },
  {
    "cat": "sensors",
    "faq": [
      {
        "a": "No — it's an auto-reset switch, it re-engages automatically once pressure returns within the adjustable 1-6 kgf/cm² range (1-4 kgf/cm² differential).",
        "q": "Does the X-PK506 need to be manually reset after tripping?"
      },
      {
        "a": "Yes, in stock, genuine AirTAC, ships within 24 hours.",
        "q": "Is this genuine AirTAC and in stock?"
      }
    ],
    "spec": "The AirTAC X-PK506 is a mechanical pressure switch with auto-reset, adjustable 1-6 kgf/cm² range and 1-4 kgf/cm² differential",
    "brand": "AirTAC",
    "model": "X-PK506",
    "photo": "X-PK506.jpg",
    "specs": [
      [
        "Type",
        "Mechanical pressure switch"
      ],
      [
        "Reset",
        "Auto-reset"
      ],
      [
        "Range",
        "1-6 kgf/cm² (adjustable)"
      ],
      [
        "Differential",
        "1-4 kgf/cm²"
      ],
      [
        "Series",
        "PK506"
      ]
    ],
    "series": "PK506",
    "status": "instock",
    "sell_price": 29.45,
    "applications": [
      {
        "desc": "Auto-reset mechanical pressure switch for compressed-air/pneumatic circuit monitoring — no manual reset needed after a pressure excursion clears.",
        "icon": "🏭",
        "title": "Pneumatic system pressure monitoring"
      }
    ],
    "price_source": "ebay_ref",
    "sell_price_currency": "USD"
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "PTFE seals are broadly chemical-resistant and suited to steam, hot water and many process fluids — confirm exact chemical/temperature compatibility for your specific media against Bürkert's compatibility data.",
        "q": "What media is the PTFE seal on the ID-No-00007225 suited to?"
      },
      {
        "a": "Yes, in stock, genuine Bürkert, ships within 24 hours.",
        "q": "Is this genuine Bürkert and in stock?"
      }
    ],
    "spec": "The Burkert Type 2000 (ID-No 00007225) is a pneumatically actuated 2/2-way angle seat valve, DN25/PN25, with PTFE seal and G1 threaded connection",
    "brand": "Bürkert",
    "model": "ID-No-00007225",
    "photo": "ID-No-00007225.jpg",
    "specs": [
      [
        "Type",
        "Pneumatically actuated 2/2-way angle seat valve"
      ],
      [
        "Size",
        "DN25/PN25"
      ],
      [
        "Seal",
        "PTFE"
      ],
      [
        "Connection",
        "G1 threaded"
      ],
      [
        "Series",
        "Type 2000"
      ]
    ],
    "series": "Type 2000",
    "status": "instock",
    "sell_price": 219.22,
    "applications": [
      {
        "desc": "Angle-seat design gives a straighter flow path and lower pressure drop than a standard globe valve at this size, suited to steam, hot water and process fluid on/off duty.",
        "icon": "🏭",
        "title": "Process fluid on/off control"
      }
    ],
    "price_source": "web_ref",
    "sell_price_currency": "USD",
    "slug": "burkert-type-2000-id-no-00007225"
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "No — it's self-acting, using the thermal expansion of a sensor element to modulate the valve directly, no external power or control signal required.",
        "q": "Does the AVTA15-003N2182 need electrical power or a separate controller to work?"
      },
      {
        "a": "Yes, in stock, genuine Danfoss, ships within 24 hours.",
        "q": "Is this genuine Danfoss and in stock?"
      }
    ],
    "spec": "Self-acting water regulating valve, DN15, PN16, 50-90C temperature control range, no external power required",
    "brand": "Danfoss",
    "model": "AVTA15-003N2182",
    "photo": "AVTA15-003N2182.jpg",
    "specs": [
      [
        "Type",
        "Self-acting water regulating valve"
      ],
      [
        "Size",
        "DN15"
      ],
      [
        "Pressure",
        "PN16"
      ],
      [
        "Temperature range",
        "50–90°C"
      ],
      [
        "Power",
        "No external power required"
      ],
      [
        "Series",
        "AVTA"
      ]
    ],
    "series": "AVTA",
    "status": "instock",
    "sell_price": 415.9,
    "applications": [
      {
        "desc": "Modulates water flow to maintain a set temperature using only the process medium's own thermal expansion — no electrical power, controller or actuator needed, useful in locations without control power available.",
        "icon": "🌡️",
        "title": "Self-acting temperature control"
      }
    ],
    "price_source": "ebay_ref",
    "sell_price_currency": "USD"
  },
  {
    "cat": "hmi",
    "faq": [
      {
        "a": "Yes — it has built-in cloud SCADA support alongside WiFi connectivity, letting you monitor/configure it without a local wired network connection (confirm data/cloud service requirements with us if this matters for your deployment).",
        "q": "Can the B7H-W be monitored remotely over the cloud?"
      },
      {
        "a": "Yes, in stock, genuine Haiwell, ships within 24 hours.",
        "q": "Is this genuine Haiwell and in stock?"
      }
    ],
    "spec": "7-inch WiFi-enabled intelligent HMI touch panel with built-in cloud SCADA support",
    "brand": "Haiwell",
    "model": "B7H-W",
    "photo": "B7H-W.jpg",
    "specs": [
      [
        "Screen",
        "7-inch"
      ],
      [
        "Connectivity",
        "Built-in WiFi"
      ],
      [
        "Feature",
        "Cloud SCADA support"
      ],
      [
        "Series",
        "B7H"
      ]
    ],
    "series": "B7H",
    "status": "instock",
    "applications": [
      {
        "desc": "Built-in WiFi and cloud SCADA support let this HMI be monitored/configured remotely, without running a dedicated wired network to the panel.",
        "icon": "📶",
        "title": "Remote-accessible small machine HMI"
      }
    ]
  },
  {
    "cat": "sensors",
    "faq": [
      {
        "a": "Yes — it's an intelligent counter/length meter that can be configured for either function depending on your input sensor and application setup.",
        "q": "Does the JK76 do both counting and length measurement?"
      },
      {
        "a": "Yes, in stock, ships within 24 hours.",
        "q": "Is this in stock?"
      }
    ],
    "spec": "Intelligent digital counter/length meter for production line counting and length measurement",
    "brand": "JAKON",
    "model": "JK76",
    "photo": "JK76.jpg",
    "specs": [
      [
        "Type",
        "Intelligent digital counter / length meter"
      ],
      [
        "Application",
        "Production line counting and length measurement"
      ],
      [
        "Series",
        "JK76"
      ]
    ],
    "series": "JK76",
    "status": "instock",
    "applications": [
      {
        "desc": "Digital counter for tallying parts/cycles on a production line, typically fed from a proximity sensor or photoelectric switch trigger.",
        "icon": "🔢",
        "title": "Production line piece counting"
      },
      {
        "desc": "Configurable for length measurement mode alongside counting — for material fed past a rotary encoder or similar pulse source.",
        "icon": "📏",
        "title": "In-line length measurement"
      }
    ]
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "Yes — it has an air/hand operated override in addition to the 24VDC solenoid, useful for maintenance or troubleshooting without needing to energize the coil.",
        "q": "Can the 250B-611JA be actuated manually without electrical power?"
      },
      {
        "a": "Yes, in stock, genuine MAC Valves, ships within 24 hours.",
        "q": "Is this genuine MAC and in stock?"
      }
    ],
    "spec": "3/4-way solenoid and air/hand operated valve, 24VDC 8.5W coil, 25-150 PSI",
    "brand": "MAC",
    "model": "250B-611JA",
    "photo": "250B-611JA.jpg",
    "specs": [
      [
        "Type",
        "3/4-way solenoid and air/hand operated valve"
      ],
      [
        "Coil",
        "24VDC, 8.5W"
      ],
      [
        "Pressure range",
        "25-150 PSI"
      ],
      [
        "Series",
        "250B"
      ]
    ],
    "series": "250B",
    "status": "instock",
    "applications": [
      {
        "desc": "3/4-way valve switches air to single or double-acting pneumatic cylinders; combined solenoid + manual air/hand override lets the machine be actuated for maintenance without electrical power.",
        "icon": "🏭",
        "title": "Pneumatic actuator control"
      }
    ]
  },
  {
    "cat": "controllers",
    "faq": [
      {
        "a": "It is an FX3U-compatible PLC main unit identified under the PWERUN brand.",
        "q": "What is PWERUN FX3U-30MR?"
      },
      {
        "a": "No. It must not be specified or purchased as a genuine Mitsubishi product.",
        "q": "Is this a Mitsubishi original?"
      },
      {
        "a": "Only after confirming that the brand, revision and configuration match. A shared model name is insufficient.",
        "q": "Can I use specifications from another FX3U-30MR listing?"
      },
      {
        "a": "Obtain the exact revision documentation, compare instructions, registers and I/O mapping, and perform functional testing.",
        "q": "How should I assess program compatibility?"
      },
      {
        "a": "Confirm the supply rating, terminals, I/O arrangement, output loads, interfaces and installation requirements from the actual unit's documentation.",
        "q": "What is needed before installation?"
      },
      {
        "a": "Submit PWERUN FX3U-30MR, quantity, destination and configuration details through [Fouwell](https://www.fouwell.com/). Attach the existing unit label if replacement is intended.",
        "q": "How do I request a quotation?"
      }
    ],
    "spec": "The FX3U-30MR is an FX3U instruction-set compatible PLC control board manufactured by PWERUN (not a genuine Mitsubishi product)",
    "brand": "Mitsubishi Electric",
    "model": "FX3U-30MR",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/pwerun-fx3u-compatible-fx3u-30mr/10842.jpg",
    "specs": [
      [
        "Type",
        "FX3U instruction-set compatible PLC control board"
      ],
      [
        "Manufacturer",
        "PWERUN (not genuine Mitsubishi)"
      ],
      [
        "I/O count",
        "30 points class (per FX3U-30MR naming)"
      ]
    ],
    "series": "",
    "status": "instock",
    "overview": "PWERUN FX3U-30MR is an FX3U-compatible PLC main unit, not a genuine Mitsubishi product. It is a candidate for control projects that accept compatible hardware, subject to configuration and application verification. Before selection, review the exact unit's supply, I/O, program requirements and connected devices rather than relying on its model name alone.",
    "sell_price": 42.09,
    "overview_ru": "PWERUN FX3U-30MR — базовый блок ПЛК серии FX3U-compatible, не оригинальное изделие Mitsubishi. Его можно рассматривать для задач управления, в которых допускается совместимое оборудование, только после проверки конкретного исполнения. Перед заказом сопоставьте документацию устройства с требованиями к питанию, входам, выходам, программе и подключаемым устройствам. Совпадение обозначений само по себе не подтверждает взаимозаменяемость.",
    "applications": [
      {
        "desc": "Instruction-set compatible board for machines running FX3U-based programs where a lower-cost compatible option is acceptable — not a genuine Mitsubishi part.",
        "icon": "🔧",
        "title": "Cost-sensitive FX3U-compatible replacement"
      }
    ],
    "price_source": "ebay_ref",
    "meta_description": "Review the PWERUN FX3U-30MR FX3U-compatible PLC identity and selection requirements. Not a genuine Mitsubishi product. Request a configuration review.",
    "meta_description_ru": "ПЛК PWERUN FX3U-30MR: проверка исполнения, программы и подключений перед заказом. Не является оригинальным изделием Mitsubishi.",
    "sell_price_currency": "USD",
    "slug": "pwerun-fx3u-compatible-fx3u-30mr"
  },
  {
    "cat": "sensors",
    "faq": [
      {
        "a": "100mA max load current, 10-30VDC supply, fixed 2m cable.",
        "q": "What's the load current rating of the E2E-X18MB1D30?"
      },
      {
        "a": "Yes, in stock, genuine OMRON, ships within 24 hours.",
        "q": "Is this genuine OMRON and in stock?"
      }
    ],
    "spec": "The OMRON E2E-X18MB1D30 is an inductive proximity sensor, 10-30VDC, with 2m cable and 100mA max load current",
    "brand": "OMRON",
    "model": "E2E-X18MB1D30",
    "photo": "E2E-X18MB1D30.jpg",
    "specs": [
      [
        "Type",
        "Inductive proximity sensor"
      ],
      [
        "Voltage",
        "10-30 VDC"
      ],
      [
        "Cable",
        "2m"
      ],
      [
        "Max load current",
        "100 mA"
      ],
      [
        "Series",
        "E2E"
      ]
    ],
    "series": "E2E",
    "status": "instock",
    "sell_price": 127.8,
    "applications": [
      {
        "desc": "General-purpose inductive proximity sensor for presence/position detection on conveyors and machine guards.",
        "icon": "🔍",
        "title": "Standard machine proximity detection"
      }
    ],
    "price_source": "ebay_ref",
    "sell_price_currency": "USD"
  },
  {
    "cat": "sensors",
    "faq": [
      {
        "a": "12-24VDC, fixed 2m cable.",
        "q": "What's the voltage range of the E2E-X1R5F2?"
      },
      {
        "a": "Yes, in stock, genuine OMRON, ships within 24 hours.",
        "q": "Is this genuine OMRON and in stock?"
      }
    ],
    "spec": "The OMRON E2E-X1R5F2 is an inductive proximity sensor, 12-24VDC, with 2m cable",
    "brand": "OMRON",
    "model": "E2E-X1R5F2",
    "photo": "E2E-X1R5F2.jpg",
    "specs": [
      [
        "Type",
        "Inductive proximity sensor"
      ],
      [
        "Voltage",
        "12-24 VDC"
      ],
      [
        "Cable",
        "2m"
      ],
      [
        "Series",
        "E2E"
      ]
    ],
    "series": "E2E",
    "status": "instock",
    "sell_price": 187.99,
    "applications": [
      {
        "desc": "Small-body E2E sensor for tight-clearance mounting locations on machine guards and part-detection points.",
        "icon": "🔍",
        "title": "Compact-body proximity detection"
      }
    ],
    "price_source": "ebay_ref",
    "sell_price_currency": "USD"
  },
  {
    "cat": "servo",
    "faq": [
      {
        "a": "MINAS-series motors pair with MINAS-series servo drives (A5/A6 generation, confirm which with your nameplate) — send us your exact drive model and cable configuration before ordering.",
        "q": "What Panasonic drive pairs with the MSM15205C?"
      },
      {
        "a": "Yes, in stock, genuine Panasonic, ships within 24 hours.",
        "q": "Is this in stock and genuine Panasonic?"
      }
    ],
    "spec": "MINAS-series AC servo motor, 1.5kW, 3-phase 200V, 3000rpm rated speed, 4.77Nm rated torque",
    "brand": "Panasonic",
    "model": "MSM15205C",
    "photo": "MSM15205C.jpg",
    "specs": [
      [
        "Rated output",
        "1.5 kW"
      ],
      [
        "Voltage",
        "3-phase 200 V"
      ],
      [
        "Rated speed",
        "3000 rpm"
      ],
      [
        "Rated torque",
        "4.77 N·m"
      ],
      [
        "Series",
        "MINAS"
      ]
    ],
    "series": "MINAS",
    "status": "instock",
    "applications": [
      {
        "desc": "MINAS is Panasonic's servo motor line for general and precision positioning axes — this 1.5kW/4.77N·m class fits mid-size machine and robotics axes.",
        "icon": "🏭",
        "title": "Precision machine-axis positioning"
      }
    ]
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "1NO+1NC auxiliary contacts provide status feedback to the control circuit (e.g. confirming the contactor is actually closed) separate from the main power contacts.",
        "q": "What do the auxiliary contacts on the LC1D32M7 do?"
      },
      {
        "a": "Yes, in stock, genuine Schneider Electric, ships within 24 hours.",
        "q": "Is this genuine Schneider and in stock?"
      }
    ],
    "spec": "The Schneider LC1D32M7 is a TeSys D series AC contactor rated 32A continuous current, 220V coil, with 1NO+1NC auxiliary contacts",
    "brand": "Schneider Electric",
    "model": "LC1D32M7",
    "photo": "LC1D32M7.jpg",
    "specs": [
      [
        "Type",
        "AC contactor"
      ],
      [
        "Rated current",
        "32A continuous"
      ],
      [
        "Coil voltage",
        "220V"
      ],
      [
        "Auxiliary contacts",
        "1NO+1NC"
      ],
      [
        "Series",
        "TeSys D"
      ]
    ],
    "series": "TeSys D",
    "status": "instock",
    "sell_price": 90.93,
    "applications": [
      {
        "desc": "TeSys D is Schneider's mainstream contactor line — motor starters, lighting and general load switching at this 32A class.",
        "icon": "🏭",
        "title": "Motor and general load switching"
      }
    ],
    "price_source": "ebay_ref",
    "sell_price_currency": "USD",
    "slug": "schneider-tesys-d-lc1d32m7"
  },
  {
    "cat": "drives",
    "faq": [
      {
        "a": "Yes — it's a Double Motor Module, meaning two fully independent 9A/3AC400V outputs sharing one DC600V bus fed from your SINAMICS S120 infeed module.",
        "q": "Can the two outputs on the 6SL3120-2TE21-0AA4 be used independently?"
      },
      {
        "a": "DRIVE-CLiQ is Siemens' digital drive-system bus connecting this module to the S120 control unit and other DRIVE-CLiQ-capable components (motors, encoders, other power modules) — 4 ports are provided on this unit.",
        "q": "What does DRIVE-CLiQ connect to?"
      },
      {
        "a": "Yes, in stock, genuine Siemens, ships within 24 hours.",
        "q": "Is this in stock and genuine Siemens?"
      }
    ],
    "spec": "The Siemens 6SL3120-2TE21-0AA4 is a SINAMICS S120 Double Motor Module with two independent 9A outputs at 3AC 400V, fed from a common DC600V bus, with 4x DRIVE-CLiQ interfaces",
    "brand": "Siemens",
    "model": "6SL3120-2TE21-0AA4",
    "photo": "6SL3120-2TE21-0AA4.jpg",
    "specs": [
      [
        "Type",
        "Double Motor Module"
      ],
      [
        "Output",
        "2× independent 9 A outputs, 3AC 400 V"
      ],
      [
        "DC bus",
        "Common DC600V bus (fed from a SINAMICS S120 infeed)"
      ],
      [
        "Interfaces",
        "4× DRIVE-CLiQ"
      ],
      [
        "Series",
        "SINAMICS S120"
      ]
    ],
    "series": "SINAMICS S120",
    "status": "instock",
    "sell_price": 628.06,
    "applications": [
      {
        "desc": "One Double Motor Module drives two independent axes off a shared DC bus — common in SINAMICS S120 multi-axis machine tool and packaging line setups.",
        "icon": "🏭",
        "title": "Multi-axis machine control"
      }
    ],
    "price_source": "ebay_ref",
    "sell_price_currency": "USD"
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "It identifies this as a Siemens SITOP PSU8200 series switched-mode power supply with 3AC 400–500V input and 24V/40A DC output, adjustable 24–28V. Fouwell sources it through official Siemens channels with full traceability.",
        "q": "What does the order code 6EP3437-8SB00-0AY0 tell me about this unit?"
      },
      {
        "a": "Yes — the rated input range (3AC 400–500V) covers both directly; no step-down transformer is needed within that band.",
        "q": "Can I run this directly from a 400V or 500V 3-phase supply without a transformer?"
      },
      {
        "a": "Yes, the output is adjustable from 24V up to 28V DC — useful for compensating cable voltage drop on long DC runs to remote I/O or actuators.",
        "q": "Can I adjust the output voltage, and by how much?"
      },
      {
        "a": "The PSU8200 series is designed to support parallel operation for redundant/N+1 setups. Confirm the exact redundancy module/wiring for your configuration with our engineers when you request a quote.",
        "q": "Can multiple PSU8200 units be paralleled for redundancy?"
      },
      {
        "a": "Yes — this is an in-stock, genuine Siemens unit, 100% inspected before shipping, and ships within 24 hours via DHL/FedEx/UPS.",
        "q": "Is this in stock, and is it genuine Siemens?"
      },
      {
        "a": "We don't currently have a verified original-Siemens datasheet on file for 6EP3437-8SB00-0AY0 specifically — send a request and we'll source the correct document from Siemens before shipment rather than send you a generic SITOP PSU8200 sheet that may not match this exact variant.",
        "q": "Do you have the official Siemens datasheet on file for this exact order code?"
      }
    ],
    "spec": "The Siemens 6EP3437-8SB00-0AY0 is a SITOP PSU8200 series switched-mode power supply, 3AC 400-500V input, DC24V/40A output, adjustable 24-28V",
    "brand": "Siemens",
    "model": "6EP3437-8SB00-0AY0",
    "photo": "6EP3437-8SB00-0AY0.jpg",
    "specs": [
      [
        "Order code (MLFB)",
        "6EP3437-8SB00-0AY0"
      ],
      [
        "Product line",
        "SITOP PSU8200"
      ],
      [
        "Input",
        "3 AC 400–500 V"
      ],
      [
        "Output voltage",
        "24–28 V DC, adjustable"
      ],
      [
        "Output current",
        "40 A"
      ],
      [
        "Mounting",
        "DIN rail (TS 35)"
      ],
      [
        "Redundancy",
        "Supports parallel/redundant operation with other PSU8200 units (Siemens SITOP redundancy module required)"
      ]
    ],
    "series": "SITOP PSU8200",
    "status": "instock",
    "sell_price": 314.69,
    "applications": [
      {
        "desc": "Primary 24V DC supply for PLC, HMI, sensor and actuator loads in a machine or panel build — the standard role for a SITOP-class supply.",
        "icon": "🏭",
        "title": "Control cabinet 24V backbone"
      },
      {
        "desc": "Stable 24V rail for PID loops, instrumentation and remote I/O in water/utility and process control panels.",
        "icon": "💧",
        "title": "Process & utility control"
      },
      {
        "desc": "PSU8200 units are designed to run in parallel for N+1 redundancy — used where a single power supply failure can't be allowed to stop the line.",
        "icon": "🔁",
        "title": "Redundant/critical-load setups"
      }
    ],
    "price_source": "ebay_ref",
    "sell_price_currency": "USD"
  },
  {
    "cat": "sensors",
    "faq": [
      {
        "a": "2mm nominal sensing distance for metal targets, PNP NO 3-wire output, 12-48VDC.",
        "q": "What's the sensing distance of the XS512BLPAL5?"
      },
      {
        "a": "Yes, in stock, genuine Telemecanique (Schneider Electric brand), ships within 24 hours.",
        "q": "Is this genuine Telemecanique and in stock?"
      }
    ],
    "spec": "The Telemecanique XS512BLPAL5 is an inductive proximity switch with 2mm sensing distance, PNP NO 3-wire output, 12-48VDC",
    "brand": "Telemecanique",
    "model": "XS512BLPAL5",
    "photo": "XS512BLPAL5.jpg",
    "specs": [
      [
        "Type",
        "Inductive proximity switch"
      ],
      [
        "Sensing distance",
        "2 mm"
      ],
      [
        "Output",
        "PNP NO, 3-wire"
      ],
      [
        "Voltage",
        "12-48 VDC"
      ],
      [
        "Series",
        "XS5"
      ]
    ],
    "series": "XS5",
    "status": "instock",
    "applications": [
      {
        "desc": "M12-class inductive switch for standard presence/position detection in machine guards and indexing stations.",
        "icon": "🔍",
        "title": "Compact proximity detection"
      }
    ]
  },
  {
    "cat": "servo",
    "faq": [
      {
        "a": "Sigma-V motors pair with Sigma-V-series (SGDV) servo drives — confirm your exact drive model and cable configuration with us before ordering.",
        "q": "What Yaskawa drive pairs with the SGMGV-13DDA6H?"
      },
      {
        "a": "Yaskawa's current servo generation is Sigma-7, but there's no single confirmed drop-in replacement for the SGMGV-13DDA6H on file — flange size, shaft, brake and connector configuration all need to match. Send us your full nameplate details and we'll check current options.",
        "q": "Is there a current-generation replacement?"
      },
      {
        "a": "Yes, in stock, genuine Yaskawa, ships within 24 hours.",
        "q": "Is this genuine Yaskawa and in stock?"
      }
    ],
    "spec": "The Yaskawa SGMGV-13DDA6H is a Sigma-V series AC servo motor rated 1.3kW, 400V, 1500rpm rated speed, 8.34Nm rated torque, with incremental encoder",
    "brand": "Yaskawa",
    "model": "SGMGV-13DDA6H",
    "photo": "SGMGV-13DDA6H.jpg",
    "specs": [
      [
        "Rated output",
        "1.3 kW"
      ],
      [
        "Voltage",
        "400 V"
      ],
      [
        "Rated speed",
        "1500 rpm"
      ],
      [
        "Rated torque",
        "8.34 N·m"
      ],
      [
        "Encoder",
        "Incremental"
      ],
      [
        "Series",
        "Sigma-V"
      ]
    ],
    "series": "Sigma-V",
    "status": "instock",
    "sell_price": 3735.45,
    "applications": [
      {
        "desc": "Sigma-V was Yaskawa's standard servo generation before Sigma-7 — used to keep existing machines built on this generation running.",
        "icon": "🛠️",
        "title": "Legacy machine tool / CNC axis maintenance"
      },
      {
        "desc": "1500rpm rated speed with 8.34N·m torque suits axes needing more torque at lower speed than a typical 3000rpm servo motor provides.",
        "icon": "🤖",
        "title": "High-torque low-speed axes"
      }
    ],
    "price_source": "web_ref",
    "sell_price_currency": "USD"
  },
  {
    "cat": "sensors",
    "faq": [
      {
        "a": "Yes — it supports 2/3/4-wire sensor connections across its 4 analog current inputs, so mixed sensor types can connect to the same module.",
        "q": "Can the AC3216 accept sensors with different wire counts?"
      },
      {
        "a": "Yes, in stock, genuine ifm, ships within 24 hours.",
        "q": "Is this genuine ifm and in stock?"
      }
    ],
    "spec": "The ifm AC3216 is a SmartLine AS-Interface I/O module with 4 analog current inputs (4-20mA each), IP20, supporting 2/3/4-wire sensor connections",
    "brand": "ifm",
    "model": "AC3216",
    "photo": "AC3216.jpg",
    "specs": [
      [
        "Type",
        "SmartLine AS-Interface I/O module"
      ],
      [
        "Inputs",
        "4× analog current (4-20mA)"
      ],
      [
        "Protection",
        "IP20"
      ],
      [
        "Wiring",
        "2/3/4-wire sensor support"
      ],
      [
        "Series",
        "SmartLine"
      ]
    ],
    "series": "SmartLine",
    "status": "instock",
    "sell_price": 707.41,
    "applications": [
      {
        "desc": "Brings 4 analog 4-20mA sensor signals onto an AS-Interface network, letting analog sensors share the same bus wiring as digital AS-i devices instead of running separate analog cabling to the PLC.",
        "icon": "🔌",
        "title": "AS-Interface analog sensor integration"
      }
    ],
    "price_source": "ebay_ref",
    "sell_price_currency": "USD"
  },
  {
    "cat": "sensors",
    "faq": [
      {
        "a": "NPN open-collector output, 2500 pulses per revolution, wide DC5-24V supply range.",
        "q": "What output type does the E6C2-CWZ6C 2500P/R use?"
      },
      {
        "a": "Yes, in stock, genuine OMRON, ships within 24 hours.",
        "q": "Is this genuine OMRON and in stock?"
      }
    ],
    "spec": "Incremental rotary encoder, 50mm body, 2500 pulses/revolution, NPN open-collector output, DC5-24V",
    "brand": "OMRON",
    "model": "E6C2-CWZ6C 2500P/R",
    "specs": [
      [
        "Type",
        "Incremental rotary encoder"
      ],
      [
        "Body size",
        "50 mm"
      ],
      [
        "Resolution",
        "2500 pulses/revolution"
      ],
      [
        "Output",
        "NPN open-collector"
      ],
      [
        "Power",
        "DC5-24V"
      ],
      [
        "Series",
        "E6C2-C"
      ]
    ],
    "series": "E6C2-C",
    "status": "instock",
    "sell_price": 46.97,
    "applications": [
      {
        "desc": "2500PPR incremental encoder for speed and relative-position feedback on general motion-control axes and conveyor speed monitoring.",
        "icon": "🎯",
        "title": "Speed/position feedback for motion control"
      }
    ],
    "price_source": "procurement_quote_min",
    "sell_price_currency": "USD"
  },
  {
    "cat": "servo",
    "faq": [
      {
        "a": "Keyed shaft, per the -S2 suffix — confirm this matches your existing coupling before ordering, since OMRON G5 motors are also offered with smooth-shaft variants.",
        "q": "Is the R88M-K1K530H-S2 keyed or smooth shaft?"
      },
      {
        "a": "G5-series motors pair with Accurax/G5-series servo drives — confirm your exact drive model with us before ordering.",
        "q": "What OMRON drive pairs with this motor?"
      },
      {
        "a": "Yes, in stock, genuine OMRON, ships within 24 hours.",
        "q": "Is this genuine OMRON and in stock?"
      }
    ],
    "spec": "G5 series AC servo motor, 1.5kW, 200V, 3000rpm, incremental encoder, keyed shaft",
    "brand": "OMRON",
    "model": "R88M-K1K530H-S2",
    "specs": [
      [
        "Rated output",
        "1.5 kW"
      ],
      [
        "Voltage",
        "200 V"
      ],
      [
        "Rated speed",
        "3000 rpm"
      ],
      [
        "Encoder",
        "Incremental"
      ],
      [
        "Shaft",
        "Keyed"
      ],
      [
        "Series",
        "G5"
      ]
    ],
    "series": "G5",
    "status": "instock",
    "sell_price": 187.85,
    "applications": [
      {
        "desc": "1.5kW-class G5 servo motor for mid-size positioning axes, keyed shaft suited to direct mechanical coupling without a clamp-type hub.",
        "icon": "🏭",
        "title": "Machine tool and material-handling axes"
      }
    ],
    "price_source": "procurement_quote_min",
    "sell_price_currency": "USD"
  },
  {
    "cat": "controllers",
    "faq": [
      {
        "a": "It identifies this specific BaseUnit's power routing and terminal configuration within the ET200SP BaseUnit family — confirm compatibility with your specific I/O module before ordering if you're unsure.",
        "q": "What does the BU15-P16+A0+2D variant code mean?"
      },
      {
        "a": "Yes, FM/ATEX/IECEx certified for hazardous locations — confirm the exact zone/division rating required for your installation against the certificate before purchase.",
        "q": "Is this certified for hazardous-area installation?"
      },
      {
        "a": "Yes, in stock, genuine Siemens, made in Germany, ships within 24 hours.",
        "q": "Is this genuine Siemens and in stock?"
      }
    ],
    "spec": "SIMATIC ET200SP BaseUnit, type BU15-P16+A0+2D, 24V DC/10A supply, FM/ATEX/IECEx certified for hazardous locations, made in Germany",
    "brand": "Siemens",
    "model": "6ES7193-6BP00-0DA0",
    "specs": [
      [
        "Type",
        "SIMATIC ET200SP BaseUnit"
      ],
      [
        "Variant",
        "BU15-P16+A0+2D"
      ],
      [
        "Power",
        "24 V DC / 10 A supply"
      ],
      [
        "Certification",
        "FM/ATEX/IECEx (hazardous locations)"
      ],
      [
        "Origin",
        "Germany"
      ]
    ],
    "series": "SIMATIC ET200SP",
    "status": "instock",
    "sell_price": 44.99,
    "applications": [
      {
        "desc": "FM/ATEX/IECEx certification allows this ET200SP BaseUnit to be used in classified hazardous-area installations (oil & gas, chemical processing) where standard I/O bases aren't rated.",
        "icon": "⚠️",
        "title": "Hazardous-location remote I/O"
      }
    ],
    "price_source": "ebay_ref",
    "sell_price_currency": "USD"
  },
  {
    "cat": "controllers",
    "faq": [
      {
        "a": "Yes, it's compatible with both the CJ1 and CJ2 series.",
        "q": "Does the CJ1W-NC413 work with both CJ1 and CJ2 PLCs?"
      },
      {
        "a": "Yes, in stock, genuine OMRON, ships within 24 hours.",
        "q": "Is this genuine OMRON and in stock?"
      }
    ],
    "spec": "CJ series position control unit, 4-axis pulse output (open collector), compatible with CJ1/CJ2 series PLC",
    "brand": "OMRON",
    "model": "CJ1W-NC413",
    "specs": [
      [
        "Type",
        "Position control unit"
      ],
      [
        "Axes",
        "4-axis"
      ],
      [
        "Output",
        "Pulse output (open collector)"
      ],
      [
        "Compatibility",
        "CJ1/CJ2 series PLC"
      ]
    ],
    "series": "CJ1",
    "status": "instock",
    "sell_price": 313.11,
    "applications": [
      {
        "desc": "4-axis open-collector pulse output module for coordinating stepper/servo axes from a CJ1/CJ2-series OMRON PLC.",
        "icon": "🤖",
        "title": "Multi-axis pulse positioning"
      }
    ],
    "price_source": "procurement_quote_min",
    "sell_price_currency": "USD"
  },
  {
    "cat": "hmi",
    "faq": [
      {
        "a": "GOT2000 supports Mitsubishi's FX/Q/L/iQ-R PLC families natively over its Ethernet port, plus multi-vendor protocols — confirm your exact PLC model with us if unsure of compatibility.",
        "q": "What PLCs does the GS2107-WTBD-N connect to natively?"
      },
      {
        "a": "Yes, in stock, genuine Mitsubishi, ships within 24 hours.",
        "q": "Is this genuine Mitsubishi and in stock?"
      }
    ],
    "spec": "GOT2000 series 7\" wide TFT touch panel, WVGA (800x480), DC24V, Ethernet port",
    "brand": "Mitsubishi Electric",
    "model": "GS2107-WTBD-N",
    "specs": [
      [
        "Screen",
        "7\" wide TFT touch panel"
      ],
      [
        "Resolution",
        "WVGA (800×480)"
      ],
      [
        "Power",
        "DC24V"
      ],
      [
        "Communication",
        "Ethernet port"
      ],
      [
        "Series",
        "GOT2000"
      ]
    ],
    "series": "GOT2000",
    "status": "instock",
    "sell_price": 145.6,
    "applications": [
      {
        "desc": "GOT2000 is Mitsubishi's current HMI line — this 7\" WVGA model gives more screen resolution than the older GOT1000 generation at a comparable size.",
        "icon": "🖥️",
        "title": "Machine operator interface"
      }
    ],
    "price_source": "procurement_quote_min",
    "sell_price_currency": "USD",
    "slug": "mitsubishi-got2000-gs2107-wtbd-n"
  },
  {
    "cat": "controllers",
    "faq": [
      {
        "a": "No — MELSEC-AnS is a discontinued Mitsubishi series and we have not identified an official replacement CPU for it. Fouwell sources remaining legacy stock through our supplier network; send your application details and we'll confirm current availability.",
        "q": "Is the A2USCPU-S1 still in production?"
      },
      {
        "a": "14k program steps, 1024-point I/O control scale.",
        "q": "What's the program capacity and I/O scale?"
      }
    ],
    "spec": "MELSEC-AnS series CPU module, 1024-point control scale, 14k-step program capacity. Discontinued — legacy stock sourced by Fouwell",
    "brand": "Mitsubishi Electric",
    "model": "A2USCPU-S1",
    "specs": [
      [
        "Type",
        "CPU module"
      ],
      [
        "I/O scale",
        "1024-point"
      ],
      [
        "Program capacity",
        "14k steps"
      ],
      [
        "Series",
        "MELSEC-AnS"
      ],
      [
        "Lifecycle",
        "Discontinued — legacy stock only"
      ]
    ],
    "series": "MELSEC-AnS",
    "status": "discont",
    "sell_price": 64.35,
    "applications": [
      {
        "desc": "Sourced as legacy stock to keep older MELSEC-AnS-based machines running until a planned control system upgrade.",
        "icon": "🔧",
        "title": "Legacy MELSEC-AnS machine maintenance"
      }
    ],
    "price_source": "procurement_quote_min",
    "sell_price_currency": "USD",
    "slug": "mitsubishi-melsec-ans-a2uscpu-s1"
  },
  {
    "cat": "controllers",
    "faq": [
      {
        "a": "Dual ports allow daisy-chaining multiple devices on the network without a separate switch — common in machine-level Ethernet/IP or EtherCAT-style topologies (confirm your protocol needs against the CP2E-N spec).",
        "q": "Why does the CP2E-N60DT-D have two Ethernet ports?"
      },
      {
        "a": "Yes, in stock, genuine OMRON, ships within 24 hours.",
        "q": "Is this genuine OMRON and in stock?"
      }
    ],
    "spec": "CP2E-N series programmable controller, 36 digital inputs, 24 transistor (NPN) outputs, dual Ethernet ports",
    "brand": "OMRON",
    "model": "CP2E-N60DT-D",
    "specs": [
      [
        "Digital inputs",
        "36"
      ],
      [
        "Digital outputs",
        "24 (transistor, NPN)"
      ],
      [
        "Communication",
        "Dual Ethernet ports"
      ],
      [
        "Series",
        "CP2E-N"
      ]
    ],
    "series": "CP2E-N",
    "status": "instock",
    "sell_price": 201.93,
    "applications": [
      {
        "desc": "36DI/24DO NPN-output CPU with dual Ethernet — enough I/O for a mid-complexity machine without expansion racks, and dual ports simplify daisy-chained network topology.",
        "icon": "🏭",
        "title": "Mid-size machine control"
      }
    ],
    "price_source": "procurement_quote_min",
    "sell_price_currency": "USD"
  },
  {
    "cat": "controllers",
    "faq": [
      {
        "a": "Yes — this is a configurable DI/DO module, each channel can be set as digital input or output per your application.",
        "q": "Can each of the 16 channels be independently set as input or output?"
      },
      {
        "a": "Yes, in stock, genuine ABB, ships within 24 hours.",
        "q": "Is this genuine ABB and in stock?"
      }
    ],
    "spec": "AC500 series S500 digital I/O module, 16 configurable DI/DO channels, 24VDC/0.5A",
    "brand": "ABB",
    "model": "DC522",
    "specs": [
      [
        "Channels",
        "16 (configurable DI/DO)"
      ],
      [
        "Power supply",
        "24 VDC"
      ],
      [
        "Output current",
        "0.5 A"
      ],
      [
        "Series",
        "AC500 (S500 I/O module)"
      ]
    ],
    "series": "AC500",
    "status": "instock",
    "sell_price": 211.35,
    "applications": [
      {
        "desc": "16-channel configurable digital I/O expansion for an existing ABB AC500 PLC system.",
        "icon": "🏭",
        "title": "AC500 I/O expansion"
      }
    ],
    "price_source": "procurement_quote_min",
    "sell_price_currency": "USD"
  },
  {
    "cat": "controllers",
    "faq": [
      {
        "a": "32 digital inputs, 24VDC, 1-wire connection.",
        "q": "How many inputs does the DI524 provide?"
      },
      {
        "a": "Yes, in stock, genuine ABB, ships within 24 hours.",
        "q": "Is this genuine ABB and in stock?"
      }
    ],
    "spec": "AC500 series S500 digital input module, 32 DI channels, 24VDC, 1-wire",
    "brand": "ABB",
    "model": "DI524",
    "specs": [
      [
        "Channels",
        "32 DI"
      ],
      [
        "Power supply",
        "24 VDC"
      ],
      [
        "Wiring",
        "1-wire"
      ],
      [
        "Series",
        "AC500 (S500 module)"
      ]
    ],
    "series": "AC500",
    "status": "instock",
    "sell_price": 318.29,
    "applications": [
      {
        "desc": "32-channel digital input expansion for an existing ABB AC500 PLC system, for machines with a large number of sensors/switches to monitor.",
        "icon": "🏭",
        "title": "High-density digital input expansion"
      }
    ],
    "price_source": "web_ref",
    "sell_price_currency": "USD"
  },
  {
    "cat": "sensors",
    "faq": [
      {
        "a": "We disclose this openly rather than assume: our sourcing inquiry recorded this part's status as active, but two independent quote sources both flagged it as a discontinued part with a replacement/compatible unit being what's actually available — not confirmed new-production ABB stock. We have not identified the specific replacement model. If you need a verified-genuine ABB original, tell us and we'll confirm sourcing options before you order; if a compatible equivalent is acceptable, we can proceed on that basis with the same disclosure to you in writing.",
        "q": "Is this a genuine ABB original part?"
      },
      {
        "a": "Because we can't currently back that specific claim for this part number — see the previous answer. We'd rather tell you the real sourcing picture than make a claim we can't stand behind.",
        "q": "Why does the listing not say '100% Genuine ABB'?"
      }
    ],
    "spec": "Inductive proximity sensor, 2mm sensing distance, square PBT housing. Sourcing note: original part status disputed (see FAQ)",
    "brand": "ABB",
    "model": "SIF2-B28N-V 0,2-PO",
    "specs": [
      [
        "Type",
        "Inductive proximity sensor"
      ],
      [
        "Sensing distance",
        "2 mm"
      ],
      [
        "Housing",
        "Square PBT"
      ],
      [
        "Series",
        "SIF2"
      ]
    ],
    "series": "SIF2",
    "status": "instock",
    "sell_price": 125.24,
    "applications": [
      {
        "desc": "General-purpose square-body inductive sensor for presence/position detection on machine guards and indexing stations.",
        "icon": "🔍",
        "title": "Standard proximity detection"
      }
    ],
    "price_source": "procurement_quote_min",
    "sell_price_currency": "USD"
  },
  {
    "cat": "sensors",
    "faq": [
      {
        "a": "IP65-rated enclosure, suitable for dusty/washdown-prone environments subject to correct cable gland installation.",
        "q": "Is the SM 10 T17S rated for outdoor/washdown use?"
      },
      {
        "a": "Yes, in stock, genuine ASA-Schalttechnik, ships within 24 hours.",
        "q": "Is this genuine ASA-Schalttechnik and in stock?"
      }
    ],
    "spec": "Limit switch, 250VAC 10A, IP65, order no. 8032 0629",
    "brand": "ASA",
    "model": "SM 10 T17S",
    "specs": [
      [
        "Type",
        "Limit switch"
      ],
      [
        "Rating",
        "250VAC, 10A"
      ],
      [
        "Protection",
        "IP65"
      ],
      [
        "Order no.",
        "8032 0629"
      ],
      [
        "Series",
        "SM 10"
      ]
    ],
    "series": "SM 10",
    "status": "instock",
    "sell_price": 81.41,
    "applications": [
      {
        "desc": "IP65-rated mechanical limit switch for end-of-travel or guard-interlock detection on machine axes and doors.",
        "icon": "🔒",
        "title": "Machine guard/position limit sensing"
      }
    ],
    "price_source": "procurement_quote_min",
    "sell_price_currency": "USD",
    "slug": "asa-schalttechnik-sm-10-sm-10-t17s"
  },
  {
    "cat": "sensors",
    "faq": [
      {
        "a": "T-slot mount, designed to slide into the T-slot groove on compatible pneumatic cylinders.",
        "q": "What cylinder mounting does the AG-39DF fit?"
      },
      {
        "a": "Yes, in stock, genuine AlifTech, ships within 24 hours.",
        "q": "Is this genuine AlifTech and in stock?"
      }
    ],
    "spec": "Magnetic switch, 2-wire electronic, normally open, T-slot mount",
    "brand": "AlifTech",
    "model": "AG-39DF",
    "specs": [
      [
        "Type",
        "Magnetic switch"
      ],
      [
        "Wiring",
        "2-wire electronic"
      ],
      [
        "Contact",
        "Normally open"
      ],
      [
        "Mounting",
        "T-slot"
      ],
      [
        "Series",
        "AG-39"
      ]
    ],
    "series": "AG-39",
    "status": "instock",
    "sell_price": 5.48,
    "applications": [
      {
        "desc": "T-slot mount magnetic reed/electronic switch for detecting piston position on T-slot pneumatic cylinders.",
        "icon": "🔩",
        "title": "Pneumatic cylinder position sensing"
      }
    ],
    "price_source": "procurement_quote_min",
    "sell_price_currency": "USD"
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "Four independent pole sets, each with one normally-open and one normally-closed contact — lets one relay switch up to 4 separate circuits (or provide both NO and NC signalling) from a single coil trigger.",
        "q": "What does 4PDT (4NO/4NC) mean on the SZR-LY4-N1-AC220V?"
      },
      {
        "a": "Yes, in stock, ships within 24 hours.",
        "q": "Is this in stock?"
      }
    ],
    "spec": "Interposing relay, 4PDT (4NO/4NC), 10A, 220VAC coil, LED indicator",
    "brand": "Honeywell",
    "model": "SZR-LY4-N1-AC220V",
    "specs": [
      [
        "Type",
        "Interposing relay"
      ],
      [
        "Contact configuration",
        "4PDT (4NO/4NC)"
      ],
      [
        "Rated current",
        "10A"
      ],
      [
        "Coil voltage",
        "220VAC"
      ],
      [
        "Indicator",
        "LED"
      ],
      [
        "Series",
        "SZR-LY"
      ]
    ],
    "series": "SZR-LY",
    "status": "instock",
    "sell_price": 18.79,
    "applications": [
      {
        "desc": "Isolates and amplifies a PLC's low-power output to switch a higher-current field load, protecting the PLC output card from direct load switching.",
        "icon": "🔌",
        "title": "PLC output signal interposing"
      }
    ],
    "price_source": "procurement_quote_min",
    "sell_price_currency": "USD"
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "SCS13 stainless steel body construction resists corrosion from many process fluids and washdown environments that would attack a standard brass or aluminum valve body — confirm exact chemical compatibility for your specific media.",
        "q": "What makes the MD-15WAG-SCS13-M16 suited to corrosive environments?"
      },
      {
        "a": "Yes, in stock, ships within 24 hours.",
        "q": "Is this in stock?"
      }
    ],
    "spec": "Solenoid valve, SCS13 stainless steel body, PT 1/2 port, DC24V, normally closed",
    "brand": "QUEEN",
    "model": "MD-15WAG-SCS13-M16",
    "specs": [
      [
        "Type",
        "Solenoid valve"
      ],
      [
        "Body material",
        "SCS13 stainless steel"
      ],
      [
        "Port size",
        "PT 1/2"
      ],
      [
        "Voltage",
        "DC24V"
      ],
      [
        "Default state",
        "Normally closed"
      ],
      [
        "Series",
        "MD"
      ]
    ],
    "series": "MD",
    "status": "instock",
    "sell_price": 29.75,
    "applications": [
      {
        "desc": "SCS13 stainless-steel body suits process fluids or environments where a standard brass/aluminum valve body would corrode — food, chemical or marine-adjacent installations.",
        "icon": "🏭",
        "title": "Corrosion-resistant fluid control"
      }
    ],
    "price_source": "procurement_quote_min",
    "sell_price_currency": "USD"
  },
  {
    "cat": "controllers",
    "faq": [
      {
        "a": "Yes, FM/ATEX/IECEx certified — confirm the exact zone/division rating your installation requires against the certificate before purchase.",
        "q": "Is this module certified for hazardous locations?"
      },
      {
        "a": "Yes, in stock, genuine Siemens, made in Germany, ships within 24 hours.",
        "q": "Is this genuine Siemens and in stock?"
      }
    ],
    "spec": "SIMATIC ET200SP digital input module, 16x24VDC, FM/ATEX/IECEx certified for hazardous locations, made in Germany",
    "brand": "Siemens",
    "model": "6ES7131-6BH01-0BA0",
    "specs": [
      [
        "Type",
        "SIMATIC ET200SP digital input module"
      ],
      [
        "Inputs",
        "16× 24VDC"
      ],
      [
        "Certification",
        "FM/ATEX/IECEx (hazardous locations)"
      ],
      [
        "Origin",
        "Germany"
      ]
    ],
    "series": "SIMATIC ET200SP",
    "status": "instock",
    "sell_price": 73.41,
    "applications": [
      {
        "desc": "FM/ATEX/IECEx-certified DI module for classified hazardous-area installations within an ET200SP remote I/O station.",
        "icon": "⚠️",
        "title": "Hazardous-location digital input"
      }
    ],
    "price_source": "ebay_ref",
    "sell_price_currency": "USD"
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "Direct digital motor status/diagnostics (current, trip cause, etc.) back to the PLC over the network, instead of only a hard-wired trip contact — useful for predictive maintenance and faster fault diagnosis.",
        "q": "What does PROFIBUS DP give me over a standard overload relay?"
      },
      {
        "a": "Yes, in stock, genuine Siemens, made in Germany, ships within 24 hours.",
        "q": "Is this genuine Siemens and in stock?"
      }
    ],
    "spec": "SIMOCODE pro S motor protection basic unit, AC110-240V, PROFIBUS DP, 2×NO auxiliary contacts, made in Germany",
    "brand": "Siemens",
    "model": "3UF7020-1AU01-0",
    "specs": [
      [
        "Type",
        "SIMOCODE pro S motor protection basic unit"
      ],
      [
        "Voltage",
        "AC 110–240 V"
      ],
      [
        "Communication",
        "PROFIBUS DP"
      ],
      [
        "Contacts",
        "2× NO auxiliary"
      ],
      [
        "Origin",
        "Germany"
      ]
    ],
    "series": "SIMOCODE pro S",
    "status": "instock",
    "sell_price": 259.73,
    "applications": [
      {
        "desc": "SIMOCODE pro S combines motor protection with PROFIBUS DP communication, letting the PLC read motor status/diagnostics directly instead of just hard-wired trip contacts.",
        "icon": "🏭",
        "title": "Networked motor protection"
      }
    ],
    "price_source": "ebay_ref",
    "sell_price_currency": "USD"
  },
  {
    "cat": "controllers",
    "faq": [
      {
        "a": "Yes — relay outputs (unlike transistor outputs) can switch both AC (up to 250VAC) and DC (up to 30VDC) loads directly, rated 2A per point.",
        "q": "Can this module switch AC loads directly?"
      },
      {
        "a": "Yes, SM1222 signal modules are compatible across the S7-1200 CPU family (1211C/1212C/1214C/1215C/1217C).",
        "q": "Does this fit any S7-1200 CPU?"
      },
      {
        "a": "Yes, in stock, genuine Siemens, ships within 24 hours.",
        "q": "Is this genuine Siemens and in stock?"
      }
    ],
    "spec": "SIMATIC S7-1200 SM1222 digital output module, 16x relay, 30VDC/250VAC 2A/pt",
    "brand": "Siemens",
    "model": "6ES7222-1HH32-0XB0",
    "specs": [
      [
        "Type",
        "SIMATIC S7-1200 SM1222 digital output module"
      ],
      [
        "Outputs",
        "16× relay"
      ],
      [
        "Rating",
        "30 VDC / 250 VAC, 2A per point"
      ],
      [
        "Series",
        "S7-1200 signal modules"
      ]
    ],
    "series": "SIMATIC S7-1200 SM1222",
    "status": "instock",
    "sell_price": 105.81,
    "applications": [
      {
        "desc": "16 relay outputs add switching capacity for contactors, solenoids and pilot lights beyond an S7-1200 CPU's onboard transistor outputs — relay outputs also handle AC loads directly, unlike transistor outputs.",
        "icon": "🏭",
        "title": "S7-1200 relay output expansion"
      }
    ],
    "price_source": "ebay_ref",
    "sell_price_currency": "USD"
  },
  {
    "cat": "sensors",
    "faq": [
      {
        "a": "Non-contact — magnetostrictive rod sensors measure the position of a free-floating magnet along the rod without physical contact, avoiding the wear point of a contact-type potentiometer.",
        "q": "Is the BTL7-E570-M0400-K-SR32 contact or non-contact measurement?"
      },
      {
        "a": "400mm range, 4-20mA analog output, M12 8-pin connector.",
        "q": "What's the measuring range and output signal?"
      },
      {
        "a": "Yes, in stock, genuine Balluff, ships within 24 hours.",
        "q": "Is this genuine Balluff and in stock?"
      }
    ],
    "spec": "Micropulse magnetostrictive displacement sensor, rod style, 4-20mA output, 400mm range, M12 8-pin",
    "brand": "Balluff",
    "model": "BTL7-E570-M0400-K-SR32",
    "specs": [
      [
        "Type",
        "Micropulse magnetostrictive displacement sensor"
      ],
      [
        "Style",
        "Rod"
      ],
      [
        "Output",
        "4-20mA"
      ],
      [
        "Range",
        "400mm"
      ],
      [
        "Connector",
        "M12 8-pin"
      ],
      [
        "Series",
        "BTL7"
      ]
    ],
    "series": "BTL7",
    "status": "instock",
    "sell_price": 969.99,
    "applications": [
      {
        "desc": "Magnetostrictive rod-style sensors are commonly installed inside a hydraulic cylinder bore for continuous, non-contact absolute position feedback without the wear of a contact potentiometer.",
        "icon": "📏",
        "title": "Continuous position feedback on hydraulic cylinders"
      },
      {
        "desc": "4-20mA analog output integrates directly into standard PLC analog input cards for linear position feedback on presses, injection molding machines and material-handling axes.",
        "icon": "🏭",
        "title": "Linear axis position measurement"
      }
    ],
    "price_source": "procurement_quote_min",
    "sell_price_currency": "USD"
  },
  {
    "cat": "servo",
    "faq": [
      {
        "a": "The Lenze 9300 series has been discontinued and we have not identified an official replacement model for it. The only sourcing lead we've found is refurbished stock, not new production — send your application details and we'll confirm current availability and condition before you order.",
        "q": "Is the EVS9324-ES still available, and is there a current-production replacement?"
      },
      {
        "a": "3.0kW rated power, 3/PE AC 400-480V input, 7A output current.",
        "q": "What's the power/current rating?"
      }
    ],
    "spec": "9300 series servo inverter, 3.0kW, 3/PE AC 400-480V input, 7A output",
    "brand": "Lenze",
    "model": "EVS9324-ES",
    "specs": [
      [
        "Power",
        "3.0 kW"
      ],
      [
        "Input",
        "3/PE AC 400–480 V"
      ],
      [
        "Output current",
        "7 A"
      ],
      [
        "Series",
        "9300"
      ],
      [
        "Lifecycle",
        "Discontinued — no official replacement identified"
      ]
    ],
    "series": "9300",
    "status": "discont",
    "sell_price": 1125.68,
    "applications": [
      {
        "desc": "Sourced as refurbished stock to keep existing Lenze 9300-based servo axes running until a planned control system upgrade.",
        "icon": "🔧",
        "title": "Legacy 9300-series machine maintenance"
      }
    ],
    "price_source": "procurement_quote_min",
    "condition_note": "The only sourcing lead we have found for this part number is refurbished stock, not new production.",
    "condition_note_ru": "Единственный найденный источник этой детали — восстановленные единицы, не новое производство.",
    "sell_price_currency": "USD",
    "no_known_replacement": true
  },
  {
    "cat": "controllers",
    "spec": "WECON LX3V-2TC-BD board-type 2-channel thermocouple input expansion for LX3V series PLC, new sealed stock, 2 units",
    "brand": "WECON",
    "model": "LX3V-2TC-BD",
    "series": "LX3V",
    "status": "instock",
    "sell_price": 234.26,
    "price_source": "ebay_ref",
    "sell_price_currency": "USD"
  },
  {
    "cat": "controllers",
    "spec": "WECON LX3V-1616MR-A 32-point PLC host, 16 digital inputs, 16 relay outputs, dual serial ports, AC85-264V power, new sealed stock, 2 units",
    "brand": "WECON",
    "model": "LX3V-1616MR-A",
    "series": "LX3V",
    "status": "instock",
    "sell_price": 591.61,
    "price_source": "ebay_ref",
    "sell_price_currency": "USD"
  },
  {
    "cat": "hmi",
    "spec": "WECON PI3070ig-0 7-inch touchscreen HMI, 800x480 resolution, USB/Ethernet/dual serial ports, DC24V power, new sealed stock, 2 units",
    "brand": "WECON",
    "model": "PI3070ig-0",
    "series": "PI3070",
    "status": "instock",
    "sell_price": 250.15,
    "price_source": "ebay_ref",
    "sell_price_currency": "USD"
  },
  {
    "cat": "drives",
    "spec": "0.55kW frequency inverter, 1x240V single-phase input, 8200 vector series, Made in France",
    "brand": "Lenze",
    "model": "E82EV551K2C",
    "series": "8200 vector",
    "status": "instock",
    "sell_price": 375.24,
    "price_source": "ebay_ref",
    "sell_price_currency": "USD"
  },
  {
    "cat": "sensors",
    "spec": "Non-contact infrared thermometer, 0-500°C range, 24V DC, unbranded/OEM-spec, Made in China",
    "brand": "Generic",
    "model": "S11-M3",
    "series": "S11-M",
    "status": "instock",
    "sell_price": 131.47,
    "price_source": "web_ref",
    "sell_price_currency": "USD"
  },
  {
    "cat": "sensors",
    "spec": "GigE monochrome industrial camera, Sony Pregius IMX264, 2448x2048 (5MP), up to 24fps, PoE, Designed in Germany",
    "brand": "The Imaging Source",
    "model": "DMK-33GX264",
    "series": "DMK 33G",
    "status": "instock",
    "sell_price": 914,
    "price_source": "web_ref",
    "sell_price_currency": "USD",
    "slug": "imagingsource-dmk-33g-dmk-33gx264"
  },
  {
    "cat": "hmi",
    "spec": "7\" HMI touchscreen, 800x600, 65,535 colors, built-in Ethernet + 2 COM + 1 extension COM, CE/UL certified",
    "brand": "Delta",
    "model": "DOP-107EG",
    "series": "DOP-100",
    "status": "instock",
    "sell_price": 329.75,
    "price_source": "ebay_ref",
    "sell_price_currency": "USD"
  },
  {
    "cat": "hmi",
    "spec": "10.1\" widescreen HMI touchscreen, 1024x600 (WVGA), 16-bit color, Ethernet + 2 serial ports, UL/UKCA/CE/EAC certified",
    "brand": "Delta",
    "model": "DOP-110WS",
    "series": "DOP-100",
    "status": "instock",
    "sell_price": 356.16,
    "price_source": "ebay_ref",
    "sell_price_currency": "USD"
  },
  {
    "cat": "controllers",
    "spec": "DVP-ES2 series 8-point relay output expansion module, 24VDC, 2.0A 250VAC, CE/UL/KC certified",
    "brand": "Delta",
    "model": "DVP08XN211R",
    "series": "DVP-ES2",
    "status": "instock",
    "sell_price": 119.91,
    "price_source": "ebay_ref",
    "sell_price_currency": "USD"
  },
  {
    "cat": "controllers",
    "spec": "DVP-EX2 series compact PLC CPU, 8DI/6DO relay output, built-in 4AI/2AO, 32-bit CPU, CE/UL/EAC certified",
    "brand": "Delta",
    "model": "DVP20EX200R",
    "series": "DVP-EX2",
    "status": "instock",
    "sell_price": 287.43,
    "price_source": "ebay_ref",
    "sell_price_currency": "USD"
  },
  {
    "cat": "hmi",
    "spec": "Touchscreen HMI, 10.5–28 VDC nameplate input, COM1 RS232 / COM2 RS485 markings, USB-A and RJ45 connectors photographed",
    "brand": "Weintek",
    "model": "TK8071iP",
    "series": "TK",
    "status": "instock",
    "overview": "The Weinview TK8071iP is a touchscreen HMI. The photographed unit carries a 10.5–28V DC supply label and COM1 RS232 / COM2 RS485 markings. Fouwell has new original stock with actual unit photographs. For a replacement quote, provide the existing panel label, project backup details and communication wiring requirements.",
    "sell_price": 156.92,
    "overview_ru": "Weinview TK8071iP — сенсорная панель оператора. На шильдике указано питание 10,5–28 В DC; на корпусе обозначены COM1 RS232 и COM2 RS485. Новый оригинальный товар в наличии. Перед заказом замены сверьте резервную копию проекта, версию программного обеспечения и схему подключения. Для расчёта предложения отправьте фото шильдика, количество и страну доставки.",
    "price_source": "ebay_ref",
    "meta_description": "TK8071iP: 10.5–28V DC supply label. COM1 RS232 · COM2 RS485. Request a quote from Fouwell.",
    "meta_description_ru": "TK8071iP: новый оригинальный товар в наличии. Отправьте шильдик и требования для расчёта предложения Fouwell.",
    "sell_price_currency": "USD",
    "slug": "weinview-tk-tk8071ip"
  },
  {
    "cat": "hmi",
    "spec": "7-inch handheld HMI, 1024×600 resistive touchscreen, 10m cable version marked on the unit label",
    "brand": "Kinco",
    "model": "SZ7PE(10m)",
    "series": "SZ",
    "status": "instock",
    "overview": "The Kinco SZ7PE(10m) is a handheld HMI with a 7-inch, 1024 × 600 display. Its label identifies the 10m cable version; actual length has not been measured. Fouwell has new original stock. Review cable termination, communication requirements and emergency-stop integration before ordering the terminal for your machine.",
    "overview_ru": "Kinco SZ7PE(10m) — ручная панель оператора с экраном 7 дюймов, 1024 × 600. Маркировка указывает исполнение с кабелем 10 м; фактическая длина не измерялась. На фотографиях видны органы управления и концы кабеля. Новый оригинальный товар в наличии. Перед заказом проверьте подключение, требования к связи и схему аварийного останова.",
    "meta_description": "SZ7PE(10m): 10m version on the unit label. 7-inch · 1024 × 600 display. Request a quote from Fouwell.",
    "meta_description_ru": "SZ7PE(10m): новый оригинальный товар в наличии. Отправьте шильдик и требования для расчёта предложения Fouwell."
  },
  {
    "cat": "controllers",
    "spec": "Analog I/O expansion block, 2 inputs and 1 output, 8-bit resolution; manufacturer-discontinued model, new original stock",
    "brand": "Mitsubishi Electric",
    "model": "FX0N-3A",
    "series": "FX0N",
    "status": "instock",
    "overview": "The Mitsubishi FX0N-3A is an analog expansion module with two inputs, one output and 8-bit resolution. Both inputs must use the same signal characteristic. Fouwell has new original stock with actual photographs. Send the PLC CPU model and input/output signal requirements so the quotation can identify the required configuration.",
    "sell_price": 146.99,
    "overview_ru": "Mitsubishi FX0N-3A — аналоговый модуль с двумя входами, одним выходом и разрешением 8 бит. Оба входа должны использовать одинаковую характеристику сигнала. Новый оригинальный товар в наличии. Для проверки перед заказом сообщите точную модель ПЛК, типы обоих входных сигналов и требуемый выходной сигнал, а также количество и страну доставки.",
    "price_source": "ebay_ref",
    "meta_description": "FX0N-3A: 2 analog inputs · 1 output. Both inputs: same characteristic. Request a quote from Fouwell.",
    "meta_description_ru": "FX0N-3A: новый оригинальный товар в наличии. Отправьте шильдик и требования для расчёта предложения Fouwell.",
    "sell_price_currency": "USD",
    "slug": "mitsubishi-fx0n-fx0n-3a"
  },
  {
    "cat": "drives",
    "spec": "V1000 AC drive, three-phase 380–480V input, 1.5kW/4.1A normal duty or 0.75kW/3.4A heavy duty, IP20; made in China",
    "brand": "Yaskawa",
    "model": "CIMR-VB4A0004BBA",
    "series": "V1000",
    "status": "instock",
    "overview": "The Yaskawa CIMR-VB4A0004BBA is a V1000 variable-frequency drive for three-phase 380–480V supply. It is rated 1.5kW / 4.1A at normal duty and 0.75kW / 3.4A at heavy duty. Fouwell has new original stock. Include the motor nameplate and load duty when requesting a replacement quote.",
    "overview_ru": "Yaskawa CIMR-VB4A0004BBA — преобразователь частоты V1000 для трёхфазного питания 380–480 В. Номиналы: 1,5 кВт / 4,1 А при нормальной нагрузке и 0,75 кВт / 3,4 А при тяжёлой нагрузке. Новый оригинальный товар в наличии. Перед заказом сопоставьте ток двигателя, напряжение питания и режим нагрузки. Отправьте шильдик двигателя для расчёта предложения.",
    "meta_description": "CIMR-VB4A0004BBA: Normal duty: 1.5kW · 4.1A. Heavy duty: 0.75kW · 3.4A. Request a quote from Fouwell.",
    "meta_description_ru": "CIMR-VB4A0004BBA: новый оригинальный товар в наличии. Отправьте шильдик и требования для расчёта предложения Fouwell."
  },
  {
    "cat": "drives",
    "spec": "A1000 AC drive, 400V three-phase, 75kW/139A normal duty or 55kW/112A heavy duty; box marked Made in UK",
    "brand": "Yaskawa",
    "model": "CIMR-AC4A0139AAA",
    "series": "A1000",
    "status": "instock",
    "overview": "The Yaskawa CIMR-AC4A0139AAA is a 400V-class A1000 variable-frequency drive. Its normal-duty rating is 75kW / 139A; its heavy-duty rating is 55kW / 112A. Fouwell has new original stock with actual photographs. Compare the motor current against the required duty, then send both nameplates for a quotation.",
    "sell_price": 7049,
    "overview_ru": "Yaskawa CIMR-AC4A0139AAA — преобразователь частоты A1000 класса 400 В. Номиналы: 75 кВт / 139 А при нормальной нагрузке и 55 кВт / 112 А при тяжёлой нагрузке. Новый оригинальный товар в наличии. Для подбора замены отправьте шильдики двигателя и установленного привода, укажите режим нагрузки, количество и страну доставки.",
    "price_source": "ebay_ref",
    "meta_description": "CIMR-AC4A0139AAA: Normal duty: 75kW · 139A. Heavy duty: 55kW · 112A. Request a quote from Fouwell.",
    "meta_description_ru": "CIMR-AC4A0139AAA: новый оригинальный товар в наличии. Отправьте шильдик и требования для расчёта предложения Fouwell.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "drives",
    "spec": "A1000 AC drive, 400V three-phase, 90kW/165A normal duty or 75kW/150A heavy duty; box marked Made in UK",
    "brand": "Yaskawa",
    "model": "CIMR-AC4A0165AAA",
    "series": "A1000",
    "status": "instock",
    "overview": "The Yaskawa CIMR-AC4A0165AAA is a 400V-class A1000 variable-frequency drive rated 90kW / 165A at normal duty and 75kW / 150A at heavy duty. Fouwell has new original stock. Keep the complete 0165 model code in the request and confirm the motor current and duty before ordering.",
    "sell_price": 10777.64,
    "overview_ru": "Yaskawa CIMR-AC4A0165AAA — преобразователь частоты A1000 класса 400 В. Номиналы: 90 кВт / 165 А при нормальной нагрузке и 75 кВт / 150 А при тяжёлой нагрузке. Новый оригинальный товар в наличии. Указывайте полный код модели при сравнении предложений. Перед заказом проверьте ток двигателя и режим нагрузки.",
    "price_source": "ebay_ref",
    "meta_description": "CIMR-AC4A0165AAA: Normal duty: 90kW · 165A. Heavy duty: 75kW · 150A. Request a quote from Fouwell.",
    "meta_description_ru": "CIMR-AC4A0165AAA: новый оригинальный товар в наличии. Отправьте шильдик и требования для расчёта предложения Fouwell.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "controllers",
    "spec": "64-point PNP sourcing transistor output unit, 12–24V DC, 0.3A/point, 1.6A/common and 6.4A/unit; two MIL40 interfaces; made in China",
    "brand": "OMRON",
    "model": "CJ1W-OD262",
    "series": "CJ1W",
    "status": "instock",
    "overview": "The OMRON CJ1W-OD262 is a digital output module with 64 PNP sourcing outputs for 12–24V DC loads and two 40-pin MIL interfaces. Mating connectors are not standard accessories. Fouwell has new original stock. Specify output wiring, load current and required connectors in the quotation request.",
    "sell_price": 212.64,
    "overview_ru": "OMRON CJ1W-OD262 — модуль с 64 транзисторными выходами PNP для нагрузок 12–24 В DC и двумя 40-контактными интерфейсами MIL. Ответные разъёмы не входят в стандартную комплектацию. Новый оригинальный товар в наличии. Перед заказом проверьте тип выходов, ток нагрузки и требуемые разъёмы. Укажите их в запросе вместе с количеством и страной доставки.",
    "price_source": "ebay_ref",
    "meta_description": "CJ1W-OD262: 64 PNP sourcing outputs. 12–24V DC · 2 × 40-pin MIL. Request a quote from Fouwell.",
    "meta_description_ru": "CJ1W-OD262: новый оригинальный товар в наличии. Отправьте шильдик и требования для расчёта предложения Fouwell.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "hmi",
    "spec": "12.1-inch TFT resistive touchscreen, 800 × 600 pixels, 24V DC; SIMATIC MP 377; WinCC flexible 2007 or later; made in Germany",
    "brand": "Siemens",
    "model": "6AV6644-0AA01-2AX0",
    "series": "MP377",
    "status": "instock",
    "overview": "The Siemens 6AV6644-0AA01-2AX0 is an MP377 12 Touch operator panel with a 12.1-inch, 800 × 600 resistive display and 24V DC supply. Fouwell has new original stock. For a replacement, review the order number, project backup and engineering-software version together before placing the order.",
    "sell_price": 998,
    "overview_ru": "Siemens 6AV6644-0AA01-2AX0 — панель MP377 12 Touch с резистивным экраном 12,1 дюйма, разрешением 800 × 600 и питанием 24 В DC. Новый оригинальный товар в наличии. Для замены на действующем оборудовании проверьте заказной номер, резервную копию проекта и версию инженерного ПО. Отправьте эти данные, количество и страну доставки для расчёта предложения.",
    "price_source": "user_confirmed",
    "meta_description": "6AV6644-0AA01-2AX0: MP377 12 Touch · 12.1-inch. 800 × 600 · 24V DC. Request a quote from Fouwell.",
    "meta_description_ru": "6AV6644-0AA01-2AX0: новый оригинальный товар в наличии. Отправьте шильдик и требования для расчёта предложения Fouwell.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "drives",
    "spec": "1.5kW (2HP) VFD-M drive; 200–240V AC single/three-phase input; three-phase 0–240V output, 7A; 0.1–400Hz; made in China",
    "brand": "Delta",
    "model": "VFD015M21A",
    "series": "VFD-M",
    "status": "instock",
    "overview": "The Delta VFD015M21A is a 1.5kW VFD-M variable-frequency drive with 200–240V AC input and three-phase 0–240V output rated 7A. Fouwell has new original stock. Send the supply phase and voltage with the motor nameplate so the electrical requirements can be reviewed before ordering.",
    "sell_price": 60.5,
    "overview_ru": "Delta VFD015M21A — преобразователь частоты VFD-M мощностью 1,5 кВт с входом 200–240 В AC и трёхфазным выходом 0–240 В, 7 А. Новый оригинальный товар в наличии. Перед заказом сопоставьте напряжение и фазность питания с шильдиком двигателя. Отправьте фотографии обоих шильдиков, количество и страну доставки для расчёта предложения.",
    "price_source": "user_confirmed",
    "meta_description": "VFD015M21A: 1.5kW · 200–240V AC input. Three-phase 0–240V output · 7A. Request a quote from Fouwell.",
    "meta_description_ru": "VFD015M21A: новый оригинальный товар в наличии. Отправьте шильдик и требования для расчёта предложения Fouwell.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "spares",
    "spec": "SIRIUS 3-pole contactor, AC-3 9A / 4kW at 400V, 24V DC coil, 1 NC auxiliary contact, size S00, screw terminals; made in Germany",
    "brand": "Siemens",
    "model": "3RT1016-1BB42",
    "series": "SIRIUS-3RT10",
    "status": "instock",
    "overview": "The Siemens 3RT1016-1BB42 is a three-pole SIRIUS contactor with a 24V DC coil and one normally closed auxiliary contact. Its AC-3 rating at 400V is 9A / 4kW. Fouwell has new original stock. Check the control voltage and auxiliary wiring alongside the motor load before ordering.",
    "sell_price": 42.46,
    "overview_ru": "Siemens 3RT1016-1BB42 — трёхполюсный контактор SIRIUS с катушкой 24 В DC и одним нормально замкнутым вспомогательным контактом. Номинал AC-3 при 400 В составляет 9 А / 4 кВт. Новый оригинальный товар в наличии. Перед заказом проверьте напряжение катушки, вспомогательную цепь и категорию нагрузки. Отправьте шильдик установленного контактора для расчёта предложения.",
    "price_source": "ebay_reference",
    "meta_description": "3RT1016-1BB42: 24V DC coil · A1+ / A2-. 1 NC auxiliary · terminals 21–22. Request a quote from Fouwell.",
    "meta_description_ru": "3RT1016-1BB42: новый оригинальный товар в наличии. Отправьте шильдик и требования для расчёта предложения Fouwell.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "spares",
    "spec": "XT IEC 3-pole non-reversing contactor, 250A, 250–500V AC control supply at 40–60Hz, 2NO+2NC auxiliary contacts; 132kW at 400V AC-3; made in Romania",
    "brand": "Eaton",
    "model": "XTCE250L22C",
    "series": "XT",
    "status": "instock",
    "overview": "The Eaton XTCE250L22C is a three-pole, non-reversing IEC contactor rated 250A with two normally open and two normally closed auxiliary contacts. The photographed carton identifies DILM250/22(RAC500), a 250–500V AC control supply and 132kW at 400V AC-3. New original stock is available. Check the control circuit before requesting a quote.",
    "sell_price": 3187.74,
    "overview_ru": "Eaton XTCE250L22C — трёхполюсный нереверсивный контактор на 250 А с вспомогательными контактами 2НО и 2НЗ. На коробке указаны DILM250/22(RAC500), питание управления 250–500 В AC, 40–60 Гц и мощность двигателя 132 кВт при 400 В, AC-3. Новый оригинальный товар в наличии. Перед заказом сверьте напряжение управления и схему вспомогательных контактов.",
    "price_source": "web_ref:median_of_2",
    "meta_description": "Eaton XTCE250L22C 250A contactor with 250–500V AC control supply and 2NO/2NC auxiliary contacts. View actual photographs and request a quote.",
    "meta_description_ru": "Контактор Eaton XTCE250L22C, 250 А, питание управления 250–500 В AC, контакты 2НО/2НЗ. Фотографии изделия и запрос предложения.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "controllers",
    "spec": "Siemens SIMATIC S7-400 RAM memory card, 1 Mbyte, long design",
    "brand": "Siemens",
    "model": "6ES7952-1AK00-0AA0",
    "series": "SIMATIC S7-400",
    "status": "instock",
    "sell_price": 94.37,
    "price_source": "user_confirmed",
    "sell_price_currency": "USD"
  },
  {
    "cat": "spares",
    "spec": "ABB DB25/25A single mounting kit for the TA25DU thermal overload relay; the relay is sold separately",
    "brand": "ABB",
    "model": "1SAZ201108R0001",
    "series": "TA-TF",
    "status": "instock",
    "sell_price": 30,
    "price_source": "user_provided",
    "sell_price_currency": "USD"
  },
  {
    "cat": "spares",
    "spec": "TA25DU-8.5M thermal overload relay, 6.0–8.5 A setting range, Class 10A",
    "brand": "ABB",
    "model": "1SAZ211201R2040",
    "series": "TA25DU",
    "status": "quote",
    "overview": "ABB 1SAZ211201R2040 identifies the TA25DU-8.5M thermal overload relay. The ABB catalog lists a 6.0–8.5 A setting range and Class 10A. Check motor full-load current and the exact contactor model against ABB selection data before ordering. Availability and commercial terms are confirmed per enquiry.",
    "sell_price": 28,
    "overview_ru": "ABB 1SAZ211201R2040 — заказной номер теплового реле перегрузки TA25DU-8.5M. В каталоге ABB указаны диапазон настройки 6,0–8,5 A и класс срабатывания 10A. Перед заказом сверьте номинальный ток двигателя и точную модель контактора с данными ABB. Наличие и условия продажи уточняются по запросу.",
    "price_source": "ebay_ref",
    "meta_description": "ABB 1SAZ211201R2040 TA25DU-8.5M thermal overload relay, 6.0–8.5 A, Class 10A. Check motor current and contactor model. Availability on request.",
    "authenticity_note": "Confirm the offered unit's source, condition and available documentation for the exact batch before ordering.",
    "meta_description_ru": "ABB 1SAZ211201R2040 TA25DU-8.5M, тепловое реле перегрузки 6,0–8,5 A, класс 10A. Сверьте ток двигателя и контактор. Наличие уточняется.",
    "sell_price_currency": "USD",
    "authenticity_note_ru": "Перед заказом уточните происхождение, состояние и доступные документы именно для предлагаемой партии."
  },
  {
    "cat": "spares",
    "spec": "TA25DU-14M thermal overload relay, 10.0–14.0 A setting range, Class 10A",
    "brand": "ABB",
    "model": "1SAZ211201R2045",
    "series": "TA25DU",
    "status": "quote",
    "overview": "ABB 1SAZ211201R2045 identifies the TA25DU-14M thermal overload relay. ABB lists a 10.0–14.0 A setting range and Class 10A. Verify motor full-load current and the exact contactor model before selection. Availability and commercial terms are confirmed per enquiry.",
    "sell_price": 21.17,
    "overview_ru": "ABB 1SAZ211201R2045 — заказной номер теплового реле перегрузки TA25DU-14M. В каталоге ABB указан диапазон настройки 10.0–14.0 A и класс срабатывания 10A. Перед выбором проверьте номинальный ток двигателя и точную модель контактора. Наличие и условия продажи уточняются по запросу.",
    "price_source": "web_ref",
    "meta_description": "ABB 1SAZ211201R2045 TA25DU-14M thermal overload relay, 10.0–14.0 A, Class 10A. Check motor current and contactor model. Availability on request.",
    "authenticity_note": "Confirm the offered batch source, condition and available documentation before ordering.",
    "meta_description_ru": "ABB 1SAZ211201R2045 TA25DU-14M, тепловое реле перегрузки 10.0–14.0 A, класс 10A. Проверьте ток двигателя и модель контактора. Наличие уточняется.",
    "sell_price_currency": "USD",
    "authenticity_note_ru": "Перед заказом уточните происхождение, состояние и документы именно для предлагаемой партии."
  },
  {
    "cat": "spares",
    "spec": "TA25DU-19M thermal overload relay, 13.0–19.0 A setting range, Class 10A",
    "brand": "ABB",
    "model": "1SAZ211201R2047",
    "series": "TA25DU",
    "status": "quote",
    "overview": "ABB 1SAZ211201R2047 identifies the TA25DU-19M thermal overload relay. ABB lists a 13.0–19.0 A setting range and Class 10A. Verify motor full-load current and the exact contactor model before selection. Availability and commercial terms are confirmed per enquiry.",
    "sell_price": 29.87,
    "overview_ru": "ABB 1SAZ211201R2047 — заказной номер теплового реле перегрузки TA25DU-19M. В каталоге ABB указан диапазон настройки 13.0–19.0 A и класс срабатывания 10A. Перед выбором проверьте номинальный ток двигателя и точную модель контактора. Наличие и условия продажи уточняются по запросу.",
    "price_source": "ebay_ref",
    "meta_description": "ABB 1SAZ211201R2047 TA25DU-19M thermal overload relay, 13.0–19.0 A, Class 10A. Check motor current and contactor model. Availability on request.",
    "authenticity_note": "Confirm the offered batch source, condition and available documentation before ordering.",
    "meta_description_ru": "ABB 1SAZ211201R2047 TA25DU-19M, тепловое реле перегрузки 13.0–19.0 A, класс 10A. Проверьте ток двигателя и модель контактора. Наличие уточняется.",
    "sell_price_currency": "USD",
    "authenticity_note_ru": "Перед заказом уточните происхождение, состояние и документы именно для предлагаемой партии."
  },
  {
    "cat": "servo",
    "spec": "1 kW servo amplifier, general-purpose interface, 3-phase 200–230 VAC input, 170 V / 6.0 A output",
    "brand": "Mitsubishi Electric",
    "model": "MR-J2S-100A",
    "series": "MELSERVO-J2S",
    "status": "instock",
    "overview": "The Mitsubishi MR-J2S-100A is a 1 kW MELSERVO-J2S servo amplifier with a general-purpose interface. The main supply is three-phase 200–230 VAC, 50/60 Hz. New original units are in stock at USD 6,934 each. Compare your amplifier, motor, wiring and parameters before ordering; migration requires a separate engineering review.",
    "sell_price": 6934,
    "overview_ru": "Mitsubishi MR-J2S-100A — сервоусилитель MELSERVO-J2S мощностью 1 кВт с универсальным интерфейсом. Основное питание: трёхфазное, 200–230 В переменного тока, 50/60 Гц. Новый оригинальный товар в наличии, цена 6 934 доллара США за единицу. Перед заказом проверьте модель двигателя, подключение и параметры; модернизация требует отдельной инженерной оценки.",
    "price_source": "internal",
    "meta_description": "Mitsubishi MR-J2S-100A 1 kW servo amplifier. New original, in stock, USD 6,934. Compare motor, wiring and full model before ordering.",
    "meta_description_ru": "Mitsubishi MR-J2S-100A, сервоусилитель 1 кВт. Новый оригинальный товар в наличии, 6 934 USD. Проверьте двигатель, подключение и полную модель.",
    "sell_price_currency": "USD",
    "slug": "mitsubishi-melservo-j2s-mr-j2s-100a"
  },
  {
    "cat": "sensors",
    "faq": [
      {
        "a": "240–440 VAC at 50/60 Hz. Check the GE suffix; G and GA variants have different power ratings.",
        "q": "Which power supply does H3DK-GE use?"
      },
      {
        "a": "Star time t1 uses 1–12 or 10–120 seconds. Select transfer delay t2 from 0.05, 0.1, 0.25 or 0.5 seconds.",
        "q": "How are star time and transfer delay set?"
      },
      {
        "a": "Ith is 2 A. AC-15 ratings are 1.5 A at 120 VAC, 1 A at 240 VAC and 0.3 A at 440 VAC. Check the contactor control load and circuit design.",
        "q": "Which contact ratings apply to the GE model?"
      },
      {
        "a": "New original units are in stock at USD 164.25 each, as confirmed by Fouwell. The photographed unit and box are marked Made in China; OMRON is a Japanese brand. Confirm available quantity in the quotation.",
        "q": "What is the condition, price and origin?"
      },
      {
        "a": "Compare the full model, control voltage, timing ranges, terminal connections and contactor load before selecting a replacement. Direct compatibility is not assumed.",
        "q": "Will it fit my existing starter?"
      },
      {
        "a": "Visit https://www.fouwell.com/ with the full model, supply voltage, required timing, quantity and destination. Shipping, delivery and warranty terms are confirmed in the quotation.",
        "q": "How can I request a quote?"
      }
    ],
    "spec": "Star-delta timer, 240–440 VAC, t1 1–12 or 10–120 s, t2 0.05/0.1/0.25/0.5 s, DIN rail",
    "brand": "OMRON",
    "model": "H3DK-GE",
    "series": "H3DK",
    "status": "instock",
    "overview": "OMRON H3DK-GE is a 240–440 VAC, 50/60 Hz DIN rail star-delta timer. Star time uses 1–12 or 10–120 s ranges; transfer delay has four fixed selections. The photographed unit is marked Made in China. New original units are in stock at USD 164.25 each. Confirm control voltage, contact load and timing before ordering.",
    "sell_price": 164.25,
    "overview_ru": "OMRON H3DK-GE — реле времени «звезда–треугольник» с питанием 240–440 В AC, 50/60 Гц, для DIN-рейки. Время «звезда»: 1–12 или 10–120 с; пауза переключения имеет четыре фиксированных значения. На показанном изделии указано Made in China. Новый оригинальный товар в наличии, 164,25 USD за единицу. Проверьте напряжение управления, нагрузку контактов и настройки.",
    "price_source": "internal",
    "meta_description": "OMRON H3DK-GE star-delta timer, 240–440 VAC. New original, in stock, USD 164.25. Check t1, t2 and contact load before ordering.",
    "order_terms_note": "New original, in stock. USD 164.25 per unit. Available quantity, inspection documents, shipping, delivery and warranty terms are confirmed in the quotation.",
    "reviews_verified": false,
    "meta_description_ru": "OMRON H3DK-GE, реле «звезда–треугольник», 240–440 В AC. Новый оригинал в наличии, 164,25 USD. Проверьте время и нагрузку контактов.",
    "order_terms_note_ru": "Новый оригинальный товар в наличии, 164,25 USD за единицу. Количество, документы проверки, доставка, сроки и гарантия уточняются в коммерческом предложении.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "servo",
    "faq": [
      {
        "a": "400 W, 1.3 N·m rated torque and 3000 r/min rated speed; maximum speed is 5000 r/min. The encoder is incremental, 2500 P/r.",
        "q": "What are the main ratings of MUMA042P1S?"
      },
      {
        "a": "The catalogue specifies a 200 V voltage class, while the photographed motor nameplate reads three-phase AC 114 V, 2.5 A. These are different references. Use the specified servo driver and official wiring instructions; do not connect the motor directly to mains.",
        "q": "Why does the label say 114 V while the catalogue says 200 V?"
      },
      {
        "a": "The official MUMA042P1S specification lists neither a holding brake nor an oil seal. Check the full suffix, shaft and machine requirements when selecting a replacement.",
        "q": "Does this model have a brake and oil seal?"
      },
      {
        "a": "Panasonic lists MLDET2310P and MLDET2510P, both discontinued. Confirm driver code, power supply, encoder interface, wiring and parameters. A matching power rating alone does not establish compatibility.",
        "q": "Which drivers are listed by Panasonic?"
      },
      {
        "a": "Panasonic marks this model discontinued. Fouwell confirms new original units in stock at CNY 950 per unit. The photographed motor is marked Made in China. Available quantity, shipping and warranty terms are confirmed in the quotation.",
        "q": "Is it discontinued, and what stock is offered?"
      },
      {
        "a": "Send the complete motor model, current driver model, nameplate photos, required quantity and destination through https://www.fouwell.com/. No direct replacement model is confirmed.",
        "q": "What should I send for a quotation?"
      }
    ],
    "spec": "MINAS E servo motor, 400 W, 1.3 N·m, 3000 r/min, 2500 P/r incremental encoder, no holding brake",
    "brand": "Panasonic",
    "model": "MUMA042P1S",
    "photo": "MUMA042P1S/photos/MUMA042P1S_01.jpg",
    "origin": "China",
    "series": "MINAS-E",
    "status": "instock",
    "overview": "Panasonic MUMA042P1S is a discontinued MINAS E servo motor rated at 400 W, 1.3 N·m and 3000 r/min. It uses a 2500 P/r incremental encoder and has no holding brake. New original units are in stock at CNY 950 each. Compare the complete motor and driver codes before ordering.",
    "sell_price": 950,
    "overview_ru": "Panasonic MUMA042P1S — снятый с производства серводвигатель MINAS E: 400 Вт, 1,3 Н·м, 3000 об/мин. Инкрементальный энкодер 2500 имп./об.; удерживающий тормоз отсутствует. Новый оригинальный товар в наличии по цене 950 CNY за единицу. Перед заказом проверьте полные обозначения двигателя и сервопривода.",
    "price_source": "internal",
    "meta_description": "Panasonic MUMA042P1S MINAS E servo motor, 400 W, 1.3 N·m, 3000 rpm. New original, in stock at CNY 950. Confirm motor and driver codes.",
    "order_terms_note": "New original, in stock. CNY 950 per unit. Available quantity, inspection documents, shipping, delivery and warranty terms are confirmed in the quotation.",
    "reviews_verified": false,
    "order_terms_note_ru": "Новый оригинальный товар в наличии, 950 CNY за единицу. Количество, документы проверки, доставка, сроки и гарантия уточняются в предложении.",
    "sell_price_currency": "CNY",
    "order_terms_by_quote": true
  },
  {
    "cat": "controllers",
    "faq": [
      {
        "a": "It is the SIMATIC S7-1200 CPU 1215C DC/DC/DC. It uses DC power, DC digital inputs and DC transistor outputs. Confirm the full AG40 order code; relay-output versions use different codes.",
        "q": "Which CPU variant is 6ES7215-1AG40-0XB0?"
      },
      {
        "a": "14 digital inputs at 24 V DC, 10 digital outputs at 24 V DC rated 0.5 A, two 0–10 V analog inputs, two 0–20 mA analog outputs and two PROFINET ports.",
        "q": "What onboard I/O and network ports does it have?"
      },
      {
        "a": "The packaging photos show FS05 and FS08 hardware states, both labelled FW V04.05.00. Confirm the hardware state to be supplied and the installed firmware before dispatch. Packaging labels do not establish project compatibility.",
        "q": "What do the photographed FS and FW labels show?"
      },
      {
        "a": "Provide the CPU order code, required firmware/device version, TIA Portal version and project details for checking. Do not assume compatibility or load a project solely because CPU 1215C appears on the box.",
        "q": "Will it work with my existing TIA Portal project?"
      },
      {
        "a": "Fouwell confirms new original stock at CNY 2000 per unit. The photographed boxes are marked Made in Germany. Available quantity, actual supplied hardware state, shipping and warranty terms are confirmed in the quotation.",
        "q": "What are the condition, origin and price?"
      },
      {
        "a": "No. These six photographs show packaging and labels. They do not show the CPU body, internal accessories, online diagnostics or a powered functional test. Send the full model, version requirements, quantity and destination through https://www.fouwell.com/ for a quote.",
        "q": "Do the photos show a powered test?"
      }
    ],
    "spec": "S7-1200 CPU 1215C DC/DC/DC, 24 V DC, 14 DI, 10 transistor DO, 2 AI, 2 AO, 2 PROFINET ports",
    "brand": "Siemens",
    "model": "6ES7215-1AG40-0XB0",
    "photo": "6ES7215-1AG40-0XB0/photos/6ES7215-1AG40-0XB0_01.jpg",
    "origin": "Germany",
    "series": "S7-1200",
    "status": "instock",
    "overview": "Siemens 6ES7215-1AG40-0XB0 is a SIMATIC S7-1200 CPU 1215C in the DC/DC/DC variant, with 14 digital inputs, 10 transistor outputs and two PROFINET ports. The photographed packaging shows FS05 and FS08, both labelled FW V04.05.00. New original units are in stock at CNY 2000 each. Confirm the required hardware and project versions before ordering.",
    "sell_price": 2000,
    "overview_ru": "Siemens 6ES7215-1AG40-0XB0 — контроллер SIMATIC S7-1200 CPU 1215C DC/DC/DC: 14 дискретных входов, 10 транзисторных выходов и два порта PROFINET. На показанных упаковках указаны FS05 и FS08, обе с FW V04.05.00. Новый оригинальный товар в наличии по 2000 CNY за единицу. Перед заказом согласуйте аппаратную версию и версию проекта.",
    "price_source": "internal",
    "meta_description": "Siemens 6ES7215-1AG40-0XB0 CPU 1215C DC/DC/DC. New original, in stock at CNY 2000. Confirm FS, firmware and project requirements.",
    "order_terms_note": "New original, in stock. CNY 2000 per unit. Available quantity, inspection documents, shipping, delivery and warranty terms are confirmed in the quotation.",
    "reviews_verified": false,
    "meta_description_ru": "Siemens 6ES7215-1AG40-0XB0 CPU 1215C DC/DC/DC. Новый оригинал в наличии, 2000 CNY. Проверьте FS, прошивку и проект TIA Portal.",
    "order_terms_note_ru": "Новый оригинальный товар в наличии, 2000 CNY за единицу. Количество, документы проверки, доставка, сроки и гарантия уточняются в предложении.",
    "sell_price_currency": "CNY",
    "order_terms_by_quote": true
  },
  {
    "cat": "drives",
    "faq": [
      {
        "a": "Single-phase 200–240 V AC input. The packaging lists 10 A input and 50/60 Hz. This is not a three-phase 380–480 V input model; compare the complete order code and site supply.",
        "q": "What supply does 6SL3210-5BB17-5BV1 require?"
      },
      {
        "a": "0.75 kW / 1 hp, three-phase output, 4.2 A on the photographed label. Output voltage is 0 to input voltage. Confirm the motor nameplate voltage, current, connection and application requirements.",
        "q": "What motor output is specified?"
      },
      {
        "a": "Yes. Siemens identifies this exact BV1 model as having an integrated C1 filter. Check the installation and EMC instructions; the filter does not establish compliance for every installation.",
        "q": "Does this variant include a filter?"
      },
      {
        "a": "Siemens lists USS / Modbus RTU, a built-in BOP, 4 digital inputs, 2 digital outputs, 2 analog inputs and 1 analog output. Confirm parameter settings and wiring for the application.",
        "q": "Which interfaces and controls are provided?"
      },
      {
        "a": "Fouwell confirms new original stock at CNY 1200 per unit. The photos show packaging marked Made in China, FS12 and FW03.98.02. They do not show an opened inverter or a powered test. Quantity, supplied configuration, shipping and warranty are confirmed in the quotation.",
        "q": "What do the stock photos and price cover?"
      },
      {
        "a": "No direct interchangeability is assumed. Send the existing full model, supply, motor nameplate, control requirements, quantity and destination through https://www.fouwell.com/. Check current, voltage, filter, dimensions, wiring and parameters before selecting a replacement.",
        "q": "Can I replace any 0.75 kW inverter with it?"
      }
    ],
    "spec": "SINAMICS V20, 0.75 kW, single-phase 200–240 V AC input, three-phase 4.2 A output, C1 filter, USS/Modbus RTU",
    "brand": "Siemens",
    "model": "6SL3210-5BB17-5BV1",
    "photo": "6SL3210-5BB17-5BV1/photos/6SL3210-5BB17-5BV1_01.jpg",
    "origin": "China",
    "series": "SINAMICS-V20",
    "status": "instock",
    "overview": "Siemens 6SL3210-5BB17-5BV1 is a 0.75 kW SINAMICS V20 frequency converter with single-phase 200–240 V AC input, three-phase output and an integrated C1 filter. The photographed packaging lists 4.2 A output and FS12/FW03.98.02. New original units are in stock at CNY 1200 each. Confirm motor data and supply requirements before ordering.",
    "sell_price": 1200,
    "overview_ru": "Siemens 6SL3210-5BB17-5BV1 — преобразователь частоты SINAMICS V20 мощностью 0,75 кВт: однофазный вход 200–240 В AC, трёхфазный выход и встроенный фильтр C1. На упаковке указаны выходной ток 4,2 А и FS12/FW03.98.02. Новый оригинальный товар в наличии по 1200 CNY за единицу. Перед заказом проверьте параметры двигателя и питания.",
    "price_source": "internal",
    "meta_description": "Siemens 6SL3210-5BB17-5BV1 V20, 0.75 kW, single-phase 200–240 V input, C1 filter. New original, in stock, CNY 1200. Check motor data.",
    "order_terms_note": "New original, in stock. CNY 1200 per unit. Available quantity, inspection documents, shipping, delivery and warranty terms are confirmed in the quotation.",
    "reviews_verified": false,
    "meta_description_ru": "Siemens 6SL3210-5BB17-5BV1 V20, 0,75 кВт, однофазный вход 200–240 В, фильтр C1. Новый оригинал в наличии, 1200 CNY. Проверьте двигатель.",
    "order_terms_note_ru": "Новый оригинальный товар в наличии, 1200 CNY за единицу. Количество, документы проверки, доставка, сроки и гарантия уточняются в предложении.",
    "sell_price_currency": "CNY",
    "order_terms_by_quote": true
  },
  {
    "cat": "sensors",
    "faq": [
      {
        "a": "SSM.1.B1.300.61.S4, with A.No. G109391 on the photographed ENGLER label. Include both identifiers when asking for a replacement.",
        "q": "Which exact model and article number are offered?"
      },
      {
        "a": "The photos show the identification label, threaded mounting body, rod, float and right-angle plug connector. They do not show a measured switching point, electrical load test or operation in a liquid.",
        "q": "What can be checked in the photographs?"
      },
      {
        "a": "Do not use the model code alone as a measured overall length. Confirm the drawing for G109391, the mounting reference, switching point and required insertion dimensions before ordering.",
        "q": "Does 300 establish the overall installation length?"
      },
      {
        "a": "Confirm the electrical rating and terminal diagram for this exact .61 version. An SSM datasheet for a different design is not sufficient to establish its voltage, current, pinout or switching action.",
        "q": "Can generic SSM contact ratings and wiring be used?"
      },
      {
        "a": "Provide the medium, density, temperature, pressure and required switching function. Confirm wetted materials, seal, float suitability and installation orientation against the exact manufacturer specification; suitability for every liquid is not assumed.",
        "q": "Which liquids and conditions are suitable?"
      },
      {
        "a": "Fouwell confirms new original stock at USD 326 per unit. The photographed label is marked Made in Germany. Available quantity, exact supplied configuration, inspection, delivery and warranty terms are confirmed in the quotation. Send both model and G109391 with your quantity and destination through https://www.fouwell.com/.",
        "q": "What are the condition, origin and price?"
      }
    ],
    "spec": "Float level switch, SSM series, article G109391, threaded mounting body and right-angle plug connector",
    "brand": "Engler",
    "model": "SSM.1.B1.300.61.S4",
    "photo": "SSM.1.B1.300.61.S4/photos/SSM.1.B1.300.61.S4_01.jpg",
    "origin": "Germany",
    "series": "SSM",
    "status": "instock",
    "overview": "ENGLER SSM.1.B1.300.61.S4 is a float level switch identified by article number G109391 on the photographed label. The photos show the rod, float, threaded mounting body and right-angle plug connector. New original units are in stock at USD 326 each. Confirm the exact drawing, contact rating and medium conditions before ordering.",
    "sell_price": 326,
    "overview_ru": "ENGLER SSM.1.B1.300.61.S4 — поплавковый выключатель уровня с артикулом G109391 на показанной этикетке. На фото видны шток, поплавок, резьбовое крепление и угловой разъём. Новый оригинальный товар в наличии по 326 USD за единицу. Перед заказом согласуйте точный чертёж, нагрузку контактов и параметры рабочей среды.",
    "price_source": "internal",
    "meta_description": "ENGLER SSM.1.B1.300.61.S4 float level switch, G109391. New original, in stock, USD 326. Confirm the exact drawing and medium conditions.",
    "order_terms_note": "New original, in stock. USD 326 per unit. Available quantity, inspection documents, shipping, delivery and warranty terms are confirmed in the quotation.",
    "reviews_verified": false,
    "meta_description_ru": "ENGLER SSM.1.B1.300.61.S4, поплавковый выключатель G109391. Новый оригинал в наличии, 326 USD. Согласуйте чертёж и рабочую среду.",
    "order_terms_note_ru": "Новый оригинальный товар в наличии, 326 USD за единицу. Количество, документы проверки, доставка, сроки и гарантия уточняются в предложении.",
    "sell_price_currency": "USD",
    "order_terms_by_quote": true
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "Order number 777602, designated PNOZ XV1P 30/24VDC 2n/o 1n/o t. Match the order number and full designation when requesting a replacement.",
        "q": "Which exact PNOZ XV1P version is offered?"
      },
      {
        "a": "24 V DC, with 3.5 W DC power consumption. These values appear on the photographed label and in the Pilz product data.",
        "q": "What is the supply voltage?"
      },
      {
        "a": "The relay has two instantaneous normally open safety contacts and one delayed normally open safety contact. The photographed front identifies 13–14 and 23–24 as instantaneous outputs and 37–38 as the delayed output. Follow the manufacturer manual for the application wiring.",
        "q": "Which contacts are instantaneous and delayed?"
      },
      {
        "a": "Pilz lists a release time of 1–30 seconds for 777602. The photographed unit has a seconds dial up to 30. Confirm the required delay and exact order number rather than selecting by the PNOZ XV1P family name alone.",
        "q": "What delay range applies to 777602?"
      },
      {
        "a": "The unit supports monitoring of E-STOP, safety gates and light curtains. The complete safety function, input wiring, start/reset arrangement, contact loading and selected delay must be designed and validated for the machine using the manufacturer documentation.",
        "q": "Does the relay alone establish machine safety compliance?"
      },
      {
        "a": "Fouwell confirms new original stock at USD 280 per unit. This photographed batch is marked Made in France. Available quantity, delivery, shipping and warranty terms are confirmed in the quotation. Send order number 777602, required delay, quantity and destination through https://www.fouwell.com/.",
        "q": "What are the condition, origin and price?"
      }
    ],
    "spec": "Safety relay, 24 V DC, 2 instantaneous N/O + 1 delayed N/O safety contact, adjustable 1–30s release delay, 22.5 mm",
    "brand": "Pilz",
    "model": "PNOZXV1P-777602",
    "photo": "PNOZXV1P-777602/photos/PNOZXV1P-777602_05.jpg",
    "origin": "France",
    "series": "PNOZ-X",
    "status": "instock",
    "overview": "Pilz PNOZ XV1P 777602 is a 24 V DC safety relay with two instantaneous normally open contacts and one delayed normally open contact. Its release delay is adjustable from 1 to 30 seconds. The 22.5 mm unit uses plug-in screw terminals. New original stock is available at USD 280 per unit.",
    "sell_price": 280,
    "overview_ru": "Pilz PNOZ XV1P 777602 — реле безопасности на 24 В DC с двумя нормально разомкнутыми контактами мгновенного действия и одним нормально разомкнутым контактом с задержкой отключения. Задержка регулируется от 1 до 30 с. Ширина 22,5 мм, съёмные винтовые клеммы. Новый оригинальный товар в наличии по 280 USD за единицу.",
    "price_source": "internal",
    "meta_description": "Pilz PNOZ XV1P 777602 safety relay, 24 V DC, 2 instantaneous N/O and 1 delayed N/O, 1–30s. New original, in stock at USD 280.",
    "order_terms_note": "New original, in stock. USD 280 per unit. Available quantity, shipping, delivery and warranty terms are confirmed in the quotation.",
    "reviews_verified": false,
    "meta_description_ru": "Pilz PNOZ XV1P 777602, реле безопасности 24 В DC, два мгновенных НО и один НО с задержкой 1–30 с. Новый оригинал в наличии, 280 USD.",
    "order_terms_note_ru": "Новый оригинальный товар в наличии, 280 USD за единицу. Количество, доставка, сроки и гарантия уточняются в предложении.",
    "sell_price_currency": "USD",
    "order_terms_by_quote": true
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "The product ID corresponds to AX32-30-10-80. Match both the complete type and product ID when sourcing a replacement; AX32 alone does not identify the coil version.",
        "q": "Which ABB type corresponds to 1SBL281074R8010?"
      },
      {
        "a": "The photographed R80 coil is marked 220–230 V AC at 50 Hz and 230–240 V AC at 60 Hz. Confirm both the control voltage and frequency. The 690 V insulation marking is not the coil supply rating.",
        "q": "What coil voltage does the -80 version use?"
      },
      {
        "a": "Three normally open main poles and one built-in normally open auxiliary contact. The front shows 1L1/3L2/5L3, 2T1/4T2/6T3 and auxiliary 13NO/14NO. Additional contact blocks and overload relays are separate configuration items.",
        "q": "How many main and auxiliary contacts are fitted?"
      },
      {
        "a": "For motor duty AC-3 at 380–400 V AC, the rating is 32 A and 15 kW. The label also states 55 A for AC-1 duty. Select by the actual load category, voltage and operating conditions rather than treating 55 A as the motor-duty rating.",
        "q": "What do the 32 A and 55 A ratings mean?"
      },
      {
        "a": "The photographed carton and side label are marked Made in China. The ABB France address on the label is a company address. Regional catalogue origin information can differ; this offer records the marking on the photographed batch.",
        "q": "What country of origin is shown on this batch?"
      },
      {
        "a": "Fouwell confirms new original stock at USD 65 per unit. Available quantity, supplied accessories, shipping, delivery and warranty terms are confirmed in the quotation. Send 1SBL281074R8010 or AX32-30-10-80, quantity and destination through https://www.fouwell.com/.",
        "q": "What are the condition, stock and price?"
      }
    ],
    "spec": "AX32-30-10-80 contactor, 3 poles + 1 N/O auxiliary, AC-3 32A / 15kW at 380–400V, coil 220–230V 50Hz / 230–240V 60Hz",
    "brand": "ABB",
    "model": "1SBL281074R8010",
    "photo": "1SBL281074R8010/photos/1SBL281074R8010_03.jpg",
    "origin": "China",
    "series": "AX",
    "status": "instock",
    "overview": "ABB 1SBL281074R8010 is the AX32-30-10-80 three-pole contactor with one built-in normally open auxiliary contact. Its AC coil is rated 220–230 V at 50 Hz or 230–240 V at 60 Hz. Motor duty is 32 A, 15 kW at 380–400 V AC. New original stock is USD 65 per unit.",
    "sell_price": 65,
    "overview_ru": "ABB 1SBL281074R8010 — трёхполюсный контактор AX32-30-10-80 с одним встроенным нормально разомкнутым вспомогательным контактом. Катушка: 220–230 В AC при 50 Гц или 230–240 В AC при 60 Гц. Для нагрузки AC-3: 32 А, 15 кВт при 380–400 В AC. Новый оригинальный товар в наличии по 65 USD за единицу.",
    "price_source": "internal",
    "meta_description": "ABB AX32-30-10-80 / 1SBL281074R8010, AC-3 32A 15kW at 400V. Coil 220–230V 50Hz / 230–240V 60Hz. New original stock, USD 65.",
    "order_terms_note": "New original, in stock. USD 65 per unit. Available quantity, shipping, delivery and warranty terms are confirmed in the quotation.",
    "reviews_verified": false,
    "meta_description_ru": "ABB AX32-30-10-80 / 1SBL281074R8010, AC-3 32 А, 15 кВт при 400 В. Катушка 220–230 В 50 Гц / 230–240 В 60 Гц. Новый оригинал, 65 USD.",
    "order_terms_note_ru": "Новый оригинальный товар в наличии, 65 USD за единицу. Количество, доставка, сроки и гарантия уточняются в предложении.",
    "sell_price_currency": "USD",
    "order_terms_by_quote": true
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "It identifies AX25-30-10-80. Use the complete type and product ID together when requesting a replacement. AX25 alone does not specify the coil voltage or auxiliary-contact arrangement.",
        "q": "Which type matches ABB product ID 1SBL931074R8010?"
      },
      {
        "a": "The photographed label shows 25 A for AC-3 motor duty at 380–400 V AC and 32 A for AC-1 duty. Motor power at 380–400 V AC is 11 kW. Choose by the actual utilization category, voltage and operating conditions; the two current ratings are not interchangeable.",
        "q": "Is AX25 rated 25 A or 32 A?"
      },
      {
        "a": "220–230 V AC at 50 Hz or 230–240 V AC at 60 Hz, as shown on the coil and carton. Match both voltage and frequency to the control supply. The Ui 690 V marking is an insulation rating, not a coil supply value.",
        "q": "What supply does the R80 coil require?"
      },
      {
        "a": "Three normally open main poles and one built-in normally open auxiliary contact at 13–14. Additional contact blocks, overload relays and interlocks must be selected and quoted separately for the intended assembly.",
        "q": "What contacts and accessories are included in the type?"
      },
      {
        "a": "The carton and side label are marked Made in China. The ABB France address identifies a company location and does not change the batch origin. Regional catalogue origin information can differ from the photographed units.",
        "q": "Where was the photographed batch made?"
      },
      {
        "a": "Fouwell confirms new original stock at USD 85 per unit. Available quantity, supplied accessories, inspection, shipping, delivery and warranty terms are confirmed in the quotation. Send 1SBL931074R8010 or AX25-30-10-80, quantity and destination through https://www.fouwell.com/.",
        "q": "What are the condition, availability and price?"
      }
    ],
    "spec": "AX25-30-10-80 contactor, 3 poles + 1 N/O auxiliary, AC-3 25A / 11kW at 380–400V, R80 coil 220–230V 50Hz / 230–240V 60Hz",
    "brand": "ABB",
    "model": "1SBL931074R8010",
    "photo": "1SBL931074R8010/photos/1SBL931074R8010_05.jpg",
    "origin": "China",
    "series": "AX",
    "status": "instock",
    "overview": "ABB 1SBL931074R8010 is the AX25-30-10-80 three-pole AC contactor with one built-in normally open auxiliary contact. Its motor-duty rating is 25 A, 11 kW at 380–400 V AC. The R80 coil uses 220–230 V at 50 Hz or 230–240 V at 60 Hz. New original stock is USD 85 per unit.",
    "sell_price": 85,
    "overview_ru": "ABB 1SBL931074R8010 — трёхполюсный контактор AX25-30-10-80 с одним встроенным нормально разомкнутым вспомогательным контактом. Номинал AC-3: 25 А, 11 кВт при 380–400 В AC. Катушка R80: 220–230 В при 50 Гц или 230–240 В при 60 Гц. Новый оригинальный товар в наличии по 85 USD за единицу.",
    "price_source": "internal",
    "meta_description": "ABB AX25-30-10-80 / 1SBL931074R8010, AC-3 25A 11kW at 400V. R80 coil 220–230V 50Hz / 230–240V 60Hz. New original stock, USD 85.",
    "order_terms_note": "New original, in stock. USD 85 per unit. Available quantity, shipping, delivery and warranty terms are confirmed in the quotation.",
    "reviews_verified": false,
    "meta_description_ru": "ABB AX25-30-10-80 / 1SBL931074R8010, AC-3 25 А, 11 кВт при 400 В. Катушка R80 220–230 В 50 Гц / 230–240 В 60 Гц. Новый оригинал, 85 USD.",
    "order_terms_note_ru": "Новый оригинальный товар в наличии, 85 USD за единицу. Количество, доставка, сроки и гарантия уточняются в предложении.",
    "sell_price_currency": "USD",
    "order_terms_by_quote": true
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "It identifies AX150-30-11-86. Retain the complete product ID and type when requesting a replacement, since the auxiliary-contact arrangement and coil code are part of the configuration.",
        "q": "Which ABB type corresponds to 1SFL991074R8611?"
      },
      {
        "a": "400–415 V AC at 50 Hz or 415–440 V AC at 60 Hz. These values appear on the photographed coil and carton. Match both voltage and frequency; this is a different coil version from the 220–230 V / 50 Hz AX contactors.",
        "q": "What supply is required by coil code 86?"
      },
      {
        "a": "Three normally open main poles, with one normally open and one normally closed mounted auxiliary contact. A CAL18X-11 side-mounted block is visible in the photos. Confirm the supplied assembly and required terminal arrangement in the quotation.",
        "q": "What are the main and auxiliary contacts?"
      },
      {
        "a": "For motor duty AC-3 at 380–400 V AC, the rating is 150 A and 75 kW. The side label lists 190 A for AC-1 duty. Select using the application voltage, utilization category and operating conditions rather than treating these two ratings as interchangeable.",
        "q": "How do the 150 A and 190 A ratings differ?"
      },
      {
        "a": "The carton and device side label are marked Made in China. The photos show identification, main terminals, coil and auxiliary block. They do not show an energized coil, contact timing or load testing. A company address in Sweden is not the batch origin.",
        "q": "Where was this batch made and what do the photos show?"
      },
      {
        "a": "Fouwell confirms new original stock at USD 130 per unit. Available quantity, supplied accessories, inspection, shipping, delivery and warranty terms are confirmed in the quotation. Send 1SFL991074R8611 or AX150-30-11-86, control-supply details, quantity and destination through https://www.fouwell.com/.",
        "q": "What are the condition, availability and price?"
      }
    ],
    "spec": "AX150-30-11-86 contactor, 3 poles, AC-3 150A / 75kW at 380–400V, mounted 1NO + 1NC auxiliary, coil 400–415V 50Hz / 415–440V 60Hz",
    "brand": "ABB",
    "model": "1SFL991074R8611",
    "photo": "1SFL991074R8611/photos/1SFL991074R8611_06.jpg",
    "origin": "China",
    "series": "AX",
    "status": "instock",
    "overview": "ABB 1SFL991074R8611 is the AX150-30-11-86 three-pole contactor, rated AC-3 150 A and 75 kW at 380–400 V AC. It has one N/O and one N/C auxiliary contact. Coil code 86 uses 400–415 V at 50 Hz or 415–440 V at 60 Hz. New original stock is USD 130 per unit.",
    "sell_price": 130,
    "overview_ru": "ABB 1SFL991074R8611 — трёхполюсный контактор AX150-30-11-86 с номиналом AC-3 150 А, 75 кВт при 380–400 В AC. Вспомогательные контакты: 1 НО + 1 НЗ. Катушка 86: 400–415 В при 50 Гц или 415–440 В при 60 Гц. Новый оригинальный товар в наличии по 130 USD за единицу.",
    "price_source": "internal",
    "meta_description": "ABB AX150-30-11-86 / 1SFL991074R8611, AC-3 150A 75kW at 400V, 1NO+1NC auxiliaries. Coil 400–415V 50Hz / 415–440V 60Hz. USD 130.",
    "order_terms_note": "New original, in stock. USD 130 per unit. Available quantity, shipping, delivery and warranty terms are confirmed in the quotation.",
    "reviews_verified": false,
    "meta_description_ru": "ABB AX150-30-11-86 / 1SFL991074R8611: AC-3 150 А, 75 кВт при 400 В, 1НО+1НЗ. Катушка 400–415 В 50 Гц / 415–440 В 60 Гц. 130 USD.",
    "order_terms_note_ru": "Новый оригинальный товар в наличии, 130 USD за единицу. Количество, доставка, сроки и гарантия уточняются в предложении.",
    "sell_price_currency": "USD",
    "order_terms_by_quote": true
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "The ABB product ID corresponds to SH202-C16, a two-pole 16 A C-curve miniature circuit breaker in the SH200 family. Use the complete product ID and type in a replacement request.",
        "q": "Which type corresponds to 2CDS212001R0164?"
      },
      {
        "a": "C identifies the tripping characteristic and 16 identifies the rated current in amperes. Match both when comparing an installed breaker. The SH202 family name alone does not establish the required current rating.",
        "q": "What does C16 mean?"
      },
      {
        "a": "The C16 front in the batch photograph is marked 400 V AC and 6000 (6 kA). Confirm the applicable manufacturer standard, circuit conditions and protection coordination before specifying a replacement. These markings do not establish a DC rating.",
        "q": "What voltage and breaking-capacity markings are shown?"
      },
      {
        "a": "Send the complete part number, required poles and current characteristic, circuit voltage, installation details and quantity. Confirm installation dimensions and the required protection arrangement against manufacturer documentation. This listing does not establish residual-current protection or accessory compatibility.",
        "q": "What should I check before ordering a replacement?"
      },
      {
        "a": "The side label showing 2CDS212001R0164 and EAN 4016779631105 is marked Made in China. The Heidelberg, Germany company address on the same label is separate from the country-of-origin marking. Public photos are selected side identification views.",
        "q": "Where was the photographed batch made?"
      },
      {
        "a": "Fouwell confirms new original stock at USD 80 per unit. Available quantity, inspection, shipping, delivery and warranty terms are confirmed in the quotation. Send 2CDS212001R0164 or SH202-C16, quantity and destination through https://www.fouwell.com/.",
        "q": "What are the condition, availability and price?"
      }
    ],
    "spec": "SH202-C16 miniature circuit breaker, SH200 family, 2 poles, 16A, C curve, 400V AC / 6kA front marking",
    "brand": "ABB",
    "model": "2CDS212001R0164",
    "photo": "2CDS212001R0164/photos/2CDS212001R0164_03.jpg",
    "origin": "China",
    "series": "SH200",
    "status": "instock",
    "overview": "ABB 2CDS212001R0164 is the SH202-C16 miniature circuit breaker from the SH200 family. This two-pole, C-curve device has a rated current of 16 A and front markings of 400 V AC and 6 kA. The photographed side label is marked Made in China. Fouwell confirms new original stock at USD 80 per unit.",
    "sell_price": 80,
    "overview_ru": "ABB 2CDS212001R0164 — автоматический выключатель SH202-C16 серии SH200: 2 полюса, номинальный ток 16 А, характеристика C. На лицевой маркировке указаны 400 В AC и 6 кА. На боковой маркировке партии указано Made in China. Новый оригинальный товар в наличии по 80 USD за единицу.",
    "price_source": "internal",
    "meta_description": "ABB 2CDS212001R0164 SH202-C16, 2-pole 16A C-curve miniature circuit breaker. New original stock, USD 80. Request a quotation from Fouwell.",
    "order_terms_note": "New original, in stock. USD 80 per unit. Available quantity, shipping, delivery and warranty terms are confirmed in the quotation.",
    "reviews_verified": false,
    "meta_description_ru": "ABB 2CDS212001R0164 SH202-C16: автоматический выключатель, 2 полюса, 16 А, характеристика C. Новый оригинальный товар в наличии, 80 USD.",
    "order_terms_note_ru": "Новый оригинальный товар в наличии, 80 USD за единицу. Количество, доставка, сроки и гарантия уточняются в предложении.",
    "sell_price_currency": "USD",
    "order_terms_by_quote": true
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "It is a SIRIUS 3TK28 safety relay for two-hand control. The carton identifies a two-hand control unit, and the front and side labels carry the complete 3TK2834-1BB40 order number. Match the complete suffix when sourcing an installed unit.",
        "q": "What is Siemens 3TK2834-1BB40?"
      },
      {
        "a": "The photographed front and carton are marked 24 V DC. The supply terminals are identified A1+ and A2−. Compare the supply type and full order number with the installed device; a different 3TK28 suffix may represent another version.",
        "q": "What control voltage does this version use?"
      },
      {
        "a": "The carton states 2NO 2NC, and the front diagram identifies 13–14, 23–24, 31–32 and 41–42. The unit has screw terminals. Confirm the required circuit function and terminal mapping from the applicable Siemens operating instructions before replacement.",
        "q": "What contact arrangement and terminals are shown?"
      },
      {
        "a": "Siemens marks 3TK2834-1BB40 as phased out and points to the 3SK family as the preferred successor direction. A specific replacement order number and wiring equivalence have not been established here. Migration requires application and circuit review; our stock offer is for the original 3TK2834-1BB40.",
        "q": "Is this model discontinued, and is 3SK a direct replacement?"
      },
      {
        "a": "The side and carton labels show Made in Germany, E03 and EAN 4011209385726. The six photos show the carton, front, side identification and terminals. They do not demonstrate an energized device, two-hand timing or safety-function validation. The side label references instructions 3ZX1012-0TK28-7CA1.",
        "q": "What do the photographs establish about this batch?"
      },
      {
        "a": "Fouwell confirms new original stock at USD 860 per unit. Available quantity, inspection, supplied items, shipping, delivery and warranty terms are confirmed in the quotation. Send the full order number, required quantity and destination through https://www.fouwell.com/.",
        "q": "What are the condition, availability and price?"
      }
    ],
    "spec": "SIRIUS 3TK28 two-hand control safety relay, 24V DC, 2NO + 2NC, 45mm, screw terminals; phased-out model with stock available",
    "brand": "Siemens",
    "model": "3TK2834-1BB40",
    "photo": "3TK2834-1BB40/photos/3TK2834-1BB40_03.jpg",
    "origin": "Germany",
    "series": "3TK28",
    "status": "instock",
    "overview": "Siemens 3TK2834-1BB40 is a SIRIUS 3TK28 safety relay for two-hand control. The photographed unit is marked 24 V DC, with two N/O and two N/C contacts and screw terminals. Siemens lists the model as phased out. Fouwell confirms new original stock at USD 860 per unit. The batch is marked Made in Germany.",
    "sell_price": 860,
    "overview_ru": "Siemens 3TK2834-1BB40 — реле безопасности SIRIUS 3TK28 для двуручного управления. Маркировка: питание 24 В DC, контакты 2 НО + 2 НЗ, винтовые клеммы. Модель снята с производства. Fouwell подтверждает новый оригинальный товар в наличии по 860 USD за единицу. На партии указано Made in Germany.",
    "price_source": "internal",
    "meta_description": "Siemens 3TK2834-1BB40 two-hand control safety relay, 24V DC, 2NO+2NC, screw terminals. Phased-out model, new original stock at USD 860.",
    "order_terms_note": "New original, in stock. USD 860 per unit. Available quantity, shipping, delivery and warranty terms are confirmed in the quotation.",
    "reviews_verified": false,
    "meta_description_ru": "Siemens 3TK2834-1BB40: реле двуручного управления, 24 В DC, 2 НО+2 НЗ, винтовые клеммы. Снятая с производства модель, новый оригинал в наличии, 860 USD.",
    "order_terms_note_ru": "Новый оригинальный товар в наличии, 860 USD за единицу. Количество, доставка, сроки и гарантия уточняются в предложении.",
    "sell_price_currency": "USD",
    "order_terms_by_quote": true
  },
  {
    "cat": "controllers",
    "faq": [
      {
        "a": "CP2E-N60DR-D, manufactured under the OMRON brand.",
        "q": "What is the complete model?"
      },
      {
        "a": "Check its DC supply and relay outputs rather than assuming all CP2E variants are equivalent.",
        "q": "Which specifications distinguish this configuration?"
      },
      {
        "a": "Two Ethernet ports are specified; confirm the functions required by the connected equipment.",
        "q": "Does it include Ethernet connections?"
      },
      {
        "a": "The official model description and parameter table disagree. Request revision-specific confirmation.",
        "q": "Why is no definitive program capacity quoted?"
      },
      {
        "a": "No. Compare the existing program, wiring, loads, expansion and installation requirements first.",
        "q": "Is it a guaranteed replacement?"
      },
      {
        "a": "Use the enquiry entry at [Fouwell](https://www.fouwell.com/) and include the full model, quantity and technical requirements.",
        "q": "How do I request a quotation?"
      }
    ],
    "spec": "CP2E network-type compact PLC CPU, 24 VDC supply, 36 inputs, 24 relay outputs and two Ethernet ports.",
    "brand": "OMRON",
    "model": "CP2E-N60DR-D",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/omron-cp2e-cp2e-n60dr-d/11248.jpg",
    "origin": "China",
    "series": "CP2E",
    "status": "instock",
    "overview": "The OMRON CP2E-N60DR-D is a network-type compact PLC CPU for evaluating integrated control configurations. Buyers should match the complete model to the required supply, I/O and communication arrangement. For a replacement enquiry, provide the existing CPU nameplate and system details before deciding whether this unit fits the installation.",
    "sell_price": 1600,
    "overview_ru": "OMRON CP2E-N60DR-D — компактный сетевой программируемый контроллер серии CP2E. При подборе для существующего шкафа управления важно проверить полный артикул, питание, тип выходов и конфигурацию системы. Для оценки замены подготовьте фотографию шильдика установленного контроллера, схему подключения и перечень модулей расширения. Совпадение серии само по себе не подтверждает взаимозаменяемость.",
    "price_source": "internal",
    "meta_description": "Review OMRON CP2E-N60DR-D specifications: 36 inputs, 24 relay outputs and two Ethernet ports. Send your configuration for a quotation.",
    "order_terms_note": "New original, in stock. CNY 1,600 per unit. Available quantity, shipping, delivery and warranty terms are confirmed in the quotation.",
    "reviews_verified": false,
    "meta_description_ru": "Параметры OMRON CP2E-N60DR-D: питание 24 В DC, 36 входов, 24 релейных выхода. Проверьте конфигурацию и отправьте запрос на поставку.",
    "order_terms_note_ru": "Новый оригинальный товар в наличии, 1 600 CNY за единицу. Количество, доставка, сроки и гарантия уточняются в предложении.",
    "sell_price_currency": "CNY",
    "order_terms_by_quote": true
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "It is a single-output DIN-rail switching power supply in the EDR-75 series, rated for 12 V DC at 6.3 A and 75.6 W.",
        "q": "What is the MEAN WELL EDR-75-12?"
      },
      {
        "a": "The manufacturer lists 100–240 VAC, 50/60 Hz, 1.6 A. Confirm the site supply and wiring before installation.",
        "q": "What AC input does it accept?"
      },
      {
        "a": "The specified adjustment range is 12–14 V. Set and verify it according to the connected load requirements.",
        "q": "Can the output voltage be adjusted?"
      },
      {
        "a": "The manufacturer specifies TS35/7.5 or TS35/15 rails. Follow the official manual for orientation and clearance.",
        "q": "Which DIN rail does it fit?"
      },
      {
        "a": "Fouwell confirms new original stock at USD 15 per unit. Available quantity, shipping, delivery and warranty terms are confirmed in the quotation.",
        "q": "Is it available and what is the price?"
      },
      {
        "a": "No cross-reference is confirmed. Compare input, output, load, adjustment, wiring, mounting and enclosure conditions before selecting a replacement.",
        "q": "Is it a direct replacement for another power supply?"
      }
    ],
    "spec": "The MEAN WELL EDR-75-12 is a single-output DIN-rail switching power supply rated for 100–240 VAC input and 12 V DC / 6.3 A output, with 75.6 W rated power",
    "brand": "MEAN WELL",
    "model": "EDR-75-12",
    "photo": "EDR-75-12/photos/EDR-75-12_02.jpg",
    "specs": [
      [
        "AC input",
        "100–240 VAC, 50/60 Hz, 1.6 A"
      ],
      [
        "DC output",
        "12 V DC, 6.3 A"
      ],
      [
        "Rated output power",
        "75.6 W"
      ],
      [
        "Output adjustment",
        "12–14 V"
      ],
      [
        "Mounting",
        "TS35/7.5 or TS35/15 DIN rail"
      ],
      [
        "Dimensions (W × H × D)",
        "32 × 125.2 × 102 mm"
      ],
      [
        "Net weight",
        "0.51 kg (manufacturer specification)"
      ],
      [
        "Origin marking",
        "Made in China (visible on batch photo)"
      ]
    ],
    "origin": "China",
    "series": "EDR-75",
    "status": "instock",
    "sell_price": 15,
    "applications": [
      {
        "desc": "Listed by MEAN WELL as an EDR-series application; check load and installation requirements.",
        "icon": "🏭",
        "title": "Industrial control systems"
      },
      {
        "desc": "Listed by MEAN WELL as an EDR-series application; verify the required DC load and cabinet conditions.",
        "icon": "⚙️",
        "title": "Factory automation"
      },
      {
        "desc": "Listed by MEAN WELL as an EDR-series application; confirm the electrical design for the specific equipment.",
        "icon": "🧰",
        "title": "Electromechanical apparatus"
      },
      {
        "desc": "Listed by MEAN WELL as an EDR-series application; no specific equipment compatibility is implied.",
        "icon": "🔬",
        "title": "Semiconductor fabrication equipment"
      }
    ],
    "price_source": "internal",
    "order_terms_note": "New original stock. USD 15 per unit. Available quantity, shipping, delivery and warranty terms are confirmed in the quotation.",
    "reviews_verified": false,
    "order_terms_note_ru": "Новый оригинальный товар в наличии. 15 USD за единицу. Количество, доставка, сроки и гарантия уточняются в предложении.",
    "sell_price_currency": "USD",
    "order_terms_by_quote": true
  },
  {
    "cat": "hmi",
    "faq": [
      {
        "a": "It is a programmable text display / HMI listed in Kinco's MD200/300 series.",
        "q": "What is the Kinco MD204L?"
      },
      {
        "a": "Kinco lists a 4.3-inch STN monochrome display with 192 × 64 pixels.",
        "q": "What display does the MD204L use?"
      },
      {
        "a": "No. Kinco describes a non-touch panel with 20 configurable membrane keys.",
        "q": "Is the MD204L a touchscreen?"
      },
      {
        "a": "Kinco's catalogue lists PC RS232 and PLC RS232/RS485/RS422 on COM0. Confirm the project protocol and cable pinout.",
        "q": "Which serial modes are listed?"
      },
      {
        "a": "The available Kinco documents differ by hardware version. Check the unit label and matching manual before applying power.",
        "q": "Which supply voltage should I use?"
      },
      {
        "a": "Fouwell states new original stock at USD 53 per unit. Confirm available quantity, quotation validity and delivery terms with the team.",
        "q": "How do I check availability and price?"
      }
    ],
    "spec": "Kinco MD204L programmable text display, 4.3-inch monochrome 192 × 64 screen, 20 configurable keys; verify revision and supply voltage before ordering",
    "brand": "Kinco",
    "model": "MD204L",
    "photo": "MD204L/photos/MD204L_01.jpg",
    "series": "MD200/300",
    "status": "instock",
    "overview": "Kinco MD204L is a programmable text display with a 4.3-inch monochrome 192 × 64 screen and 20 configurable keys. Kinco documents differ on input voltage by version, so verify the unit revision and label before connecting power. Fouwell lists new original stock at USD 53 per unit; quantity is confirmed by quotation.",
    "sell_price": 53,
    "overview_ru": "Kinco MD204L — программируемый текстовый дисплей с монохромным экраном 4,3 дюйма, разрешением 192 × 64 и 20 настраиваемыми клавишами. В документах Kinco указаны разные диапазоны питания для разных версий. Перед подключением проверьте ревизию и маркировку устройства. Fouwell указывает новый оригинальный товар в наличии по цене USD 53 за единицу; количество подтвердят при расчёте предложения.",
    "price_source": "internal",
    "meta_description": "Kinco MD204L text display HMI: 4.3-inch monochrome 192 × 64 screen and 20 keys. Verify revision and supply voltage before ordering.",
    "reviews_verified": false,
    "authenticity_note": "New original condition stated by seller; confirm batch documentation when requesting a quotation.",
    "meta_description_ru": "Kinco MD204L: монохромный дисплей 4,3 дюйма, 192 × 64 и 20 клавиш. Перед заказом уточните ревизию и питание.",
    "sell_price_currency": "USD",
    "authenticity_note_ru": "По данным продавца, товар новый и оригинальный; документы партии уточняются при запросе предложения.",
    "order_terms_by_quote": true
  },
  {
    "cat": "hmi",
    "spec": "WECON PI8150ig 1920×1080 resistive touch HMI, 512MB RAM, 4GB Flash, COM1 serial modes, Ethernet and USB Host/Client; confirm hardware revision for electrical limits",
    "brand": "WECON",
    "model": "PI8150ig",
    "photo": "PI8150ig.jpg",
    "series": "PI8000ig",
    "status": "instock",
    "overview": "The WECON PI8150ig is a PI8000ig-series industrial HMI with a resistive touch screen and 1920 × 1080 resolution. It provides COM1 serial communication modes, one Ethernet port, and USB Host/Client interfaces. Check the exact hardware revision for display-size wording, input-voltage range, and operating temperature before installation.",
    "sell_price": 1590,
    "overview_ru": "WECON PI8150ig — промышленная панель HMI серии PI8000ig с резистивным сенсорным экраном и разрешением 1920 × 1080. Она оснащена последовательным интерфейсом COM1, одним портом Ethernet и интерфейсами USB Host/Client. Перед установкой проверьте ревизию: в документации различаются размер экрана, диапазон питания и рабочая температура.",
    "price_source": "internal",
    "meta_description": "WECON PI8150ig industrial HMI specifications, 1920 × 1080 display, serial communication, Ethernet, USB interfaces and six product photos. Verify revision-specific power and temperature limits.",
    "meta_description_ru": "Характеристики промышленной HMI WECON PI8150ig: экран 1920 × 1080, последовательный интерфейс, Ethernet, USB и шесть фотографий. Уточните ограничения питания и температуры для своей ревизии.",
    "sell_price_currency": "CNY"
  },
  {
    "cat": "sensors",
    "faq": [
      {
        "a": "It is the supplied internal reference for a STIKO pressure gauge. The manufacturer model has not been established.",
        "q": "What is STIKO S/N.024366?"
      },
      {
        "a": "No instrument-specific data sheet has been identified for this internal reference. A manufacturer model match is needed first.",
        "q": "Is a verified technical data sheet available?"
      },
      {
        "a": "Send readable dial and label images plus views of the process connection and mounting arrangement.",
        "q": "What photographs should I send?"
      },
      {
        "a": "Not on the reference alone. Verify the complete specification and installation requirements before selection.",
        "q": "Can I use it as a direct replacement?"
      },
      {
        "a": "No. Request current condition, availability, delivery and warranty terms in the quotation.",
        "q": "Are condition and delivery confirmed?"
      },
      {
        "a": "Visit [Fouwell](https://www.fouwell.com/) and submit S/N.024366, identification photographs, operating conditions, quantity and destination.",
        "q": "How do I request a quotation from Fouwell?"
      }
    ],
    "spec": "STIKO pressure gauge, internal reference S/N.024366; manufacturer model, pressure range, accuracy and process connection require verification.",
    "brand": "STIKO",
    "model": "S/N.024366",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/stiko-s-n-024366/11274.jpg",
    "series": "",
    "status": "instock",
    "overview": "The STIKO pressure gauge listed under internal reference S/N.024366 is an identification-led enquiry item, not a confirmed manufacturer configuration. It is intended for buyers checking an instrument or preparing a replacement request. Provide dial, label and connection photographs so the exact specification and application suitability can be assessed before ordering.",
    "sell_price": 120,
    "overview_ru": "Манометр STIKO указан в учётной записи под внутренним номером S/N.024366. Этот номер не подтверждает модель изготовителя или конкретное исполнение. Страница предназначена для подготовки запроса и проверки возможной замены. До заказа необходимо сопоставить фотографии шкалы, маркировки, присоединения и крепления с требованиями установки и условиями эксплуатации.",
    "price_source": "internal",
    "meta_description": "STIKO pressure gauge enquiry for internal reference S/N.024366. Submit dial and label photos to verify range, connection, mounting and application suitability.",
    "meta_description_ru": "Запрос по манометру STIKO с внутренним номером S/N.024366. Для проверки исполнения пришлите фото шкалы, маркировки, присоединения и данные об условиях работы.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "OMRON public materials list S8VK-C12024. The /ED2 suffix is user-specified and is not explained in the public catalog.",
        "q": "What is the official OMRON base model?"
      },
      {
        "a": "120 W, 24 VDC and 5 A. These values apply to the official base model S8VK-C12024.",
        "q": "What are the base-model output ratings?"
      },
      {
        "a": "OMRON lists 100–240 VAC for S8VK-C12024. Check the complete unit label and supply conditions before installation.",
        "q": "What input range is documented?"
      },
      {
        "a": "No direct replacement is established here. Compare input, continuous and startup load, terminals, mounting and the complete model code.",
        "q": "Is this confirmed as a direct replacement for another supply?"
      },
      {
        "a": "The user confirms new original condition, in-stock status and CNY 250. Quantity and order terms should be confirmed when requesting a quote.",
        "q": "Is it in stock and what is the offer price?"
      },
      {
        "a": "The public OMRON materials reviewed do not explain /ED2. Verify the exact designation with the supplier and physical nameplate before ordering.",
        "q": "What is known about the /ED2 suffix?"
      }
    ],
    "spec": "120 W DIN-rail switching power supply, 24 VDC/5 A output, 100–240 VAC input (base model S8VK-C12024); unit label indicates China; verify /ED2 suffix",
    "brand": "OMRON",
    "model": "S8VK-C12024/ED2",
    "photo": "S8VK-C12024/ED2.jpg",
    "specs": [
      [
        "Model identification",
        "User-specified S8VK-C12024/ED2; official base model S8VK-C12024"
      ],
      [
        "Output",
        "24 VDC, 5 A; 120 W (base model)"
      ],
      [
        "Input",
        "100–240 VAC (base model)"
      ],
      [
        "Country marked on unit label",
        "China (photo evidence for this unit)"
      ],
      [
        "Full suffix",
        "/ED2 not explained in public OMRON catalog; verify nameplate"
      ]
    ],
    "series": "S8VK-C",
    "status": "instock",
    "linkedin": "S8VK-C12024-ED2.png",
    "overview": "OMRON S8VK-C12024/ED2 is offered new and in stock as a DIN-rail switching power supply. OMRON public data confirms the base model S8VK-C12024 at 120 W, 24 VDC/5 A, with 100–240 VAC input. Verify the user-specified /ED2 suffix against the complete nameplate before replacement.",
    "sell_price": 250,
    "overview_ru": "OMRON S8VK-C12024/ED2 — новый источник питания на DIN-рейку в наличии. Открытые данные OMRON подтверждают для базовой модели S8VK-C12024 параметры 120 Вт, 24 В DC/5 А и вход 100–240 В AC. На маркировке данного экземпляра указана страна China. Проверьте указанный пользователем суффикс /ED2 по полной маркировке перед заменой.",
    "applications": [
      {
        "desc": "No specific installed application is confirmed for this offer. Evaluate load and startup current, input supply, terminals and mounting against the verified base-model ratings.",
        "icon": "⚙️",
        "title": "Selection check"
      }
    ],
    "price_source": "user_provided",
    "meta_description": "New OMRON S8VK-C12024/ED2 power supply in stock. Official base-model rating: 120 W, 24 VDC/5 A; verify /ED2 before replacement.",
    "order_terms_note": "New original condition and in-stock status are user-confirmed. Offer: CNY 250. Confirm quantity and order terms; verify the complete /ED2 nameplate before replacement.",
    "reviews_verified": false,
    "authenticity_note": "New original condition is user-confirmed. Verify the /ED2 suffix against the complete nameplate; official-channel sourcing is not documented.",
    "meta_description_ru": "OMRON S8VK-C12024/ED2, новый источник питания на DIN-рейку. Суффикс /ED2 требует проверки; параметры базовой модели: 120 Вт, 24 В DC/5 А.",
    "order_terms_note_ru": "По подтверждению продавца, товар новый и оригинальный, в наличии. Цена предложения: 250 CNY. Уточните количество и условия заказа; перед заменой проверьте полную маркировку /ED2.",
    "sell_price_currency": "CNY",
    "authenticity_note_ru": "По подтверждению продавца, товар новый и оригинальный. Сверьте суффикс /ED2 по полной маркировке; сведения об официальном канале поставки не представлены.",
    "order_terms_by_quote": true
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "SY5140-5L0Z is the user-specified internal model. SMC’s public catalog lists related model SY5140-5LZ; it does not confirm the additional “0” variant.",
        "q": "What is the exact model listed here?"
      },
      {
        "a": "SMC lists the SY5000 Series, 5-port, 2-position, single-solenoid, internal-pilot configuration for the related catalog number.",
        "q": "What series and valve configuration does SMC list for SY5140-5LZ?"
      },
      {
        "a": "The SMC catalog lists 24 VDC for SY5140-5LZ. Check the full marking on the supplied unit before connecting the coil.",
        "q": "What is the rated voltage of the related catalog model?"
      },
      {
        "a": "The related SY5140-5LZ catalog entry specifies an L-type plug connector with a 300 mm lead. Confirm the actual wiring and connector before installation.",
        "q": "What connector is listed?"
      },
      {
        "a": "Direct interchangeability is not confirmed. Compare the full model, valve base/manifold, port thread, coil wiring and circuit requirements.",
        "q": "Can this valve replace another SY5000 model directly?"
      },
      {
        "a": "The user confirms new original condition, in-stock status and a price of US$40. Quantity and order terms should be reconfirmed when requesting a quote.",
        "q": "What are the condition, stock status and price?"
      }
    ],
    "spec": "SMC SY5000 Series 5-port solenoid valve, user-specified model SY5140-5L0Z; related catalog number SY5140-5LZ is rated 24 VDC, but the extra “0” is unconfirmed",
    "brand": "SMC",
    "model": "SY5140-5L0Z",
    "photo": "SY5140-5L0Z/photos/SY5140-5L0Z_01.jpg",
    "specs": [
      [
        "Identification",
        "User-specified model SY5140-5L0Z; SMC public catalog lists related SY5140-5LZ; exact “0” variant not confirmed"
      ],
      [
        "Series",
        "SY5000 (related catalog model)"
      ],
      [
        "Valve configuration",
        "5-port, 2-position, single solenoid; internal pilot (related catalog model)"
      ],
      [
        "Rated voltage",
        "24 VDC (related catalog model)"
      ],
      [
        "Electrical entry",
        "L-type plug connector with 300 mm lead (related catalog model)"
      ],
      [
        "Indicator / surge suppression",
        "Included (related catalog model)"
      ],
      [
        "Manual override",
        "Push-turn locking type (related catalog model)"
      ],
      [
        "Base / port thread",
        "Without sub-plate; Rc thread (related catalog model)"
      ],
      [
        "Condition / availability",
        "New original, in stock; user-confirmed"
      ],
      [
        "Price",
        "US$40; user-provided"
      ],
      [
        "Country of origin mark",
        "Japan, visible on this batch package label"
      ]
    ],
    "series": "SY5000",
    "status": "instock",
    "linkedin": "SY5140-5L0Z.png",
    "overview": "SMC SY5140-5L0Z is the user-specified model for a new, original, in-stock 5-port solenoid valve offered at US$40. SMC's public catalog lists related SY5140-5LZ in the SY5000 Series, rated 24 VDC. The catalog does not confirm the extra “0”; verify the full marking and connection details before replacement.",
    "sell_price": 40,
    "overview_ru": "SMC SY5140-5L0Z — указанная пользователем модель нового оригинального пятилинейного электромагнитного клапана в наличии по цене 40 долларов США. В открытом каталоге SMC указан близкий номер SY5140-5LZ серии SY5000 с напряжением 24 В DC. Дополнительный символ «0» каталогом не подтверждён; перед заменой проверьте полную маркировку и подключение.",
    "applications": [
      {
        "desc": "The related SMC catalog model is a 5-port, 2-position single-solenoid valve. Confirm the circuit, base/manifold, port thread, coil wiring and operating conditions for the target machine.",
        "icon": "⚙️",
        "title": "Pneumatic direction control selection"
      }
    ],
    "price_source": "user_provided",
    "meta_description": "SMC SY5140-5L0Z 5-port solenoid valve, new and in stock at US$40. Exact “0” variant not confirmed in SMC public catalog; verify marking before replacement.",
    "order_terms_note": "Confirm quantity, delivery, warranty, payment and packaging terms when requesting a quote.",
    "reviews_verified": false,
    "authenticity_note": "New original condition and in-stock status are user-confirmed. The exact user-specified SY5140-5L0Z suffix is not confirmed in SMC's public catalog; verify the complete unit marking before replacement.",
    "meta_description_ru": "SMC SY5140-5L0Z, пятилинейный электромагнитный клапан, новый, в наличии, 40 долларов США. Вариант с «0» не подтверждён каталогом SMC; сверьте маркировку.",
    "order_terms_note_ru": "При запросе предложения уточните количество, сроки поставки, гарантию, оплату и упаковку.",
    "sell_price_currency": "USD",
    "authenticity_note_ru": "По подтверждению пользователя, товар новый, оригинальный и имеется в наличии. Точный номер SY5140-5L0Z не подтверждён в открытом каталоге SMC; перед заменой проверьте полную маркировку.",
    "order_terms_by_quote": true
  },
  {
    "cat": "sensors",
    "spec": "Azbil SDC15 single-loop controller, panel mount, RTD input, SSR voltage-pulse output, AC 100–240 Vac, three event-relay outputs",
    "brand": "Azbil",
    "model": "C15MTV0RA0100",
    "series": "SDC15 / C15",
    "status": "instock",
    "overview": "Azbil C15MTV0RA0100 is a panel-mount SDC15 single-loop temperature controller with RTD input, voltage-pulse output for SSR drive, AC 100–240 Vac supply and three event-relay outputs. Check the sensor range, wiring and option code before replacement.",
    "sell_price": 55,
    "overview_ru": "Azbil C15MTV0RA0100 — одноконтурный регулятор температуры SDC15 для панельного монтажа с входом RTD, импульсным выходом напряжения для управления SSR, питанием AC 100–240 Vac и тремя релейными выходами событий. Перед заменой проверьте диапазон датчика, подключение и код опций.",
    "price_source": "internal",
    "meta_description": "Azbil C15MTV0RA0100 SDC15 controller with RTD input, SSR voltage-pulse output, AC 100–240 Vac and three event relays. Check wiring before replacement.",
    "meta_description_ru": "Регулятор Azbil C15MTV0RA0100 SDC15 с входом RTD, импульсным выходом SSR, питанием AC 100–240 Vac и тремя релейными выходами событий. Перед заменой проверьте подключение.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "sensors",
    "spec": "Azbil SDC36 panel-mount single-loop temperature controller, universal PV input, current control output, AC 100–240 Vac, three event relays, auxiliary current output, two CT inputs, four digital inputs and RS-485",
    "brand": "Azbil",
    "model": "C36TC0UA2200",
    "series": "SDC36 / C36",
    "status": "instock",
    "overview": "Azbil C36TC0UA2200 is an SDC36 panel-mount single-loop temperature controller with universal input, current control output, AC 100–240 Vac supply, three event relays, auxiliary current output, CT and digital inputs, and RS-485. Confirm configured input range, output settings, wiring, and CT requirements before replacement.",
    "sell_price": 356,
    "overview_ru": "Azbil C36TC0UA2200 — одноконтурный регулятор температуры SDC36 для панельного монтажа с универсальным входом, токовым управляющим выходом, питанием AC 100–240 Vac, тремя релейными выходами событий, вспомогательным токовым выходом, входами CT и DI, а также RS-485. Перед заменой проверьте настройки входа и выхода, подключение и необходимость трансформаторов тока.",
    "price_source": "internal",
    "meta_description": "Azbil C36TC0UA2200 SDC36 temperature controller with universal input, current output, AC 100–240 Vac, event relays and RS-485. Check configured range and wiring before replacement.",
    "order_terms_note": "New original, in stock; USD 356. Confirm quantity, warranty, delivery, payment and shipping terms in the quotation.",
    "reviews_verified": false,
    "authenticity_note": "New original condition and in-stock status are user-confirmed; confirm quantity and terms when requesting a quotation.",
    "meta_description_ru": "Azbil C36TC0UA2200 SDC36 — регулятор температуры с универсальным входом, токовым выходом, AC 100–240 Vac и RS-485. Перед заменой проверьте настройки и подключение.",
    "order_terms_note_ru": "Новый оригинальный товар в наличии; 356 USD. Уточните количество, гарантию, сроки, оплату и доставку в предложении.",
    "sell_price_currency": "USD",
    "authenticity_note_ru": "По подтверждению пользователя, товар новый, оригинальный и имеется в наличии; количество и условия уточняются при запросе предложения.",
    "order_terms_by_quote": true
  },
  {
    "cat": "sensors",
    "spec": "OMRON E5EC-CR2ADM-804 E5EC-800 digital temperature controller, linear-current control output, relay output, RS-485, two event inputs, 100–240 VAC",
    "brand": "OMRON",
    "model": "E5EC-CR2ADM-804",
    "origin": "China",
    "series": "E5EC-800",
    "status": "instock",
    "overview": "OMRON E5EC-CR2ADM-804 is an E5EC-800 digital temperature controller with linear-current and relay outputs, RS-485, two event inputs and 100–240 VAC supply. Verify sensor settings and wiring before replacement. User confirms new original stock at USD 80; confirm quantity and order terms by quotation. The batch packaging carries a Made in China mark; it is not an origin certificate.",
    "sell_price": 80,
    "overview_ru": "OMRON E5EC-CR2ADM-804 — регулятор температуры E5EC-800 с токовым и релейным выходами, RS-485, двумя входами событий и питанием 100–240 В AC. Перед заменой проверьте настройки датчика и подключение. По данным пользователя, товар новый, оригинальный и имеется в наличии за 80 USD; количество и условия уточняются в предложении. На упаковке этой партии указано Made in China; это не сертификат происхождения.",
    "price_source": "user_provided",
    "meta_description": "OMRON E5EC-CR2ADM-804 with linear-current output, relay output, RS-485, two event inputs and 100–240 VAC. New original stock at USD 80; verify wiring and settings.",
    "order_terms_note": "USD 80 user-provided. Confirm quantity, delivery, warranty and payment terms in the quotation.",
    "reviews_verified": false,
    "authenticity_note": "New original condition and in-stock status are user-confirmed. Confirm batch documents, quantity and order terms when requesting a quotation.",
    "meta_description_ru": "OMRON E5EC-CR2ADM-804: токовый и релейный выходы, RS-485, два входа событий, питание 100–240 В AC. Новый оригинальный товар в наличии за 80 USD.",
    "order_terms_note_ru": "Цена 80 USD указана пользователем. Количество, сроки поставки, гарантию и оплату уточните в предложении.",
    "sell_price_currency": "USD",
    "authenticity_note_ru": "По подтверждению пользователя, товар новый, оригинальный и имеется в наличии. Документы партии, количество и условия уточняются при запросе предложения.",
    "order_terms_by_quote": true
  },
  {
    "cat": "sensors",
    "spec": "OMRON E5EC-PR2ADM-814 E5EC-series temperature controller; exact suffix configuration to be confirmed before ordering",
    "brand": "OMRON",
    "model": "E5EC-PR2ADM-814",
    "series": "E5EC-800",
    "status": "instock",
    "overview": "OMRON E5EC-PR2ADM-814 temperature controller offered as new original stock at USD 180. The exact -814 configuration was not found in the public OMRON catalog reviewed; verify the complete code, supply, I/O and wiring against the unit documentation before ordering. Quantity and order terms are confirmed by quotation.",
    "sell_price": 180,
    "overview_ru": "Регулятор температуры OMRON E5EC-PR2ADM-814 предлагается как новый оригинальный товар в наличии по цене 180 USD. Точную конфигурацию с индексом -814 не удалось подтвердить по открытой документации OMRON; перед заказом сверьте полный код, питание, входы/выходы и подключение с документацией изделия. Количество и условия уточняются в предложении.",
    "price_source": "user_provided",
    "meta_description": "OMRON E5EC-PR2ADM-814 temperature controller, new original stock at USD 180. Verify exact suffix and configuration before ordering.",
    "authenticity_note": "New original condition and in-stock status are user-confirmed. Confirm batch documents, quantity and order terms when requesting a quotation.",
    "meta_description_ru": "Регулятор температуры OMRON E5EC-PR2ADM-814, новый оригинальный товар в наличии за 180 USD. Перед заказом проверьте точную конфигурацию.",
    "sell_price_currency": "USD",
    "authenticity_note_ru": "По данным пользователя, товар новый, оригинальный и имеется в наличии. Документы партии, количество и условия уточняются при запросе предложения."
  },
  {
    "cat": "servo",
    "faq": [
      {
        "a": "The current user-confirmed offer is new original stock at USD 248. Confirm quantity and order terms when requesting a quote.",
        "q": "What is the offer for the iSV2-CAN8075V48G?"
      },
      {
        "a": "Match the complete model code, 24–60 VDC main input, CANopen configuration, brake wiring, shaft and mounting dimensions with your application.",
        "q": "What should I check before ordering?"
      },
      {
        "a": "The item was confirmed in stock for this offer. Contact info@fouwell.com with quantity and destination to reconfirm availability and shipping terms.",
        "q": "How can I confirm current stock and delivery terms?"
      },
      {
        "a": "Warranty terms for this offer were not provided. Please request confirmation with your quotation.",
        "q": "What warranty applies?"
      },
      {
        "a": "Shipping options, packing details and delivery time depend on the order and destination. Request confirmation with your quotation.",
        "q": "How is the product shipped?"
      }
    ],
    "spec": "750 W integrated servo motor, 48 VDC rated, 24–60 VDC main input, CANopen, 17-bit incremental magnetic encoder, brake, IP20",
    "brand": "Leadshine",
    "model": "iSV2-CAN8075V48G",
    "series": "iSV2-CAN",
    "status": "instock",
    "overview": "The Leadshine iSV2-CAN8075V48G is an integrated servo motor rated at 750 W and 48 VDC. It combines a motor, drive and 17-bit incremental magnetic encoder, with CANopen and a brake. Verify the full suffix, supply, controller configuration and mechanical fit before ordering. User-confirmed offer: new original stock at USD 248.",
    "sell_price": 248,
    "overview_ru": "Leadshine iSV2-CAN8075V48G — интегрированный сервомотор мощностью 750 Вт с номинальным напряжением 48 В DC. В одном устройстве объединены мотор, привод и инкрементальный магнитный энкодер 17 бит; предусмотрены CANopen и тормоз. Перед заказом проверьте полный код, питание, настройки контроллера и механическое соответствие. По данным пользователя: новый оригинал в наличии, USD 248.",
    "price_source": "internal:sell_price（用户于2026-11-01提供）",
    "meta_description": "Leadshine iSV2-CAN8075V48G integrated servo motor, 750 W, 48 VDC rated, CANopen, 17-bit encoder and brake. User offer USD 248; verify fit.",
    "authenticity_note": "Seller-confirmed as new original stock; ask us to confirm the unit label and order details.",
    "meta_description_ru": "Интегрированный сервомотор Leadshine iSV2-CAN8075V48G: 750 Вт, 48 В DC, CANopen, энкодер 17 бит и тормоз. Новый оригинал, USD 248.",
    "sell_price_currency": "USD",
    "authenticity_note_ru": "По данным продавца, товар новый и оригинальный; маркировку устройства и условия заказа подтвердите при запросе."
  },
  {
    "cat": "sensors",
    "faq": [
      {
        "a": "A dome-type combination pH electrode, manufacturer part number 3200265000.",
        "q": "What is the HORIBA 6108-50B?"
      },
      {
        "a": "HORIBA specifies pH 0–14 using the glass electrode method.",
        "q": "What is its measuring range?"
      },
      {
        "a": "−10 to 100 °C without freezing and 0–0.6 MPa. Check suitability for the actual process.",
        "q": "What process limits are listed?"
      },
      {
        "a": "The 48/96 series brochure lists CH-101, CF-251, CF-301 and CF-401. Confirm the exact installation.",
        "q": "Which holders are listed?"
      },
      {
        "a": "Do not assume interchangeability by series name. Compare the full model, cable, connection and installed arrangement.",
        "q": "Is it interchangeable with another 6108 model?"
      },
      {
        "a": "Seller-confirmed new original stock, stated in stock at USD 452. Confirm quantity and order terms when requesting a quote.",
        "q": "What is the current offer?"
      }
    ],
    "spec": "HORIBA 6108-50B dome-type combination pH electrode, pH 0–14, standard 5 m cable, product no. 3200265000",
    "brand": "HORIBA",
    "model": "6108-50B",
    "specs": [
      [
        "Manufacturer Part Number",
        "3200265000"
      ],
      [
        "Product type",
        "Dome-type combination pH electrode"
      ],
      [
        "Measurement method",
        "Glass electrode method"
      ],
      [
        "Measuring range",
        "pH 0–14"
      ],
      [
        "Temperature",
        "−10 to 100 °C (no freezing)"
      ],
      [
        "Pressure",
        "0–0.6 MPa"
      ],
      [
        "Cable",
        "5 m (+5%)"
      ],
      [
        "Temperature compensation resistance",
        "1 kΩ"
      ],
      [
        "Reference junction",
        "Multi-pore ceramic; refillable 3.3 mol KCl"
      ]
    ],
    "series": "48/96",
    "status": "instock",
    "overview": "HORIBA 6108-50B is a dome-type combination pH electrode with a pH 0–14 range and standard 5 m cable.",
    "sell_price": 452,
    "overview_ru": "HORIBA 6108-50B — комбинированный электрод pH купольного типа с диапазоном pH 0–14 и стандартным кабелем 5 м.",
    "applications": [
      {
        "desc": "Manufacturer documentation lists the 6108-50B for pH measurement with compatible HORIBA holders and flow chambers. Confirm the actual installation conditions.",
        "icon": "🧪",
        "title": "Process pH measurement"
      }
    ],
    "price_source": "user_provided",
    "compatibility": [
      {
        "from": "HORIBA CH-101",
        "note": "Listed in HORIBA 48/96 series documentation; confirm configuration.",
        "type": "listed holder"
      },
      {
        "from": "HORIBA CF-251 / CF-301 / CF-401",
        "note": "Listed in HORIBA 48/96 series documentation; verify exact assembly.",
        "type": "listed flow chamber"
      }
    ],
    "meta_description": "HORIBA 6108-50B dome-type combination pH electrode, pH 0–14, 5 m cable. Check holder and process compatibility.",
    "authenticity_note": "Seller-confirmed as new original stock. Confirm the unit label and order terms with the quotation.",
    "meta_description_ru": "Электрод HORIBA 6108-50B: диапазон pH 0–14, кабель 5 м. Проверьте совместимость с держателем и условия процесса.",
    "sell_price_currency": "USD",
    "authenticity_note_ru": "Продавец подтверждает, что товар новый и оригинальный. Сверьте маркировку изделия и условия поставки в коммерческом предложении."
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "6EP3333-3SA00-0AY0 is a single-phase Siemens SITOP PSU2200 stabilized power supply, rated 24 V DC and 5 A (120 W).",
        "q": "What is Siemens 6EP3333-3SA00-0AY0?"
      },
      {
        "a": "Rated input is 100–240 V AC at 50/60 Hz. The stated operating range is 90–264 V AC; check the operating manual and site conditions.",
        "q": "What input does this model accept?"
      },
      {
        "a": "The rated output is 24 V DC, 5 A and 120 W. The specified adjustment range is 21.6–26.4 V.",
        "q": "What are the output ratings?"
      },
      {
        "a": "This order number is the 5 A version. Confirm output current, voltage and system load before replacing a 3 A, 10 A or 20 A variant.",
        "q": "How does this compare with other SITOP PSU2200 versions?"
      },
      {
        "a": "The supplier states new and in stock at USD 14.28. Quantity, batch documentation and delivery terms must be confirmed for the order.",
        "q": "Is it in stock, and what is the price?"
      },
      {
        "a": "Visit https://www.fouwell.com/ and provide the exact order number, quantity and delivery destination.",
        "q": "How can I request a quotation?"
      }
    ],
    "spec": "Single-phase stabilized power supply, 24 V DC / 5 A (120 W), rated input 100–240 V AC, 50/60 Hz",
    "brand": "Siemens",
    "model": "6EP3333-3SA00-0AY0",
    "photo": "6EP3333-3SA00-0AY0.jpg",
    "series": "SITOP PSU2200",
    "status": "instock",
    "overview": "The Siemens SITOP PSU2200 6EP3333-3SA00-0AY0 is a single-phase stabilized power supply with a 24 V DC, 5 A output rated at 120 W. Rated input is 100–240 V AC at 50/60 Hz. Supplier states the item is new and in stock; confirm quantity and delivery terms when requesting a quote.",
    "sell_price": 14.28,
    "overview_ru": "Siemens SITOP PSU2200 6EP3333-3SA00-0AY0 — однофазный стабилизированный источник питания с выходом 24 В DC, 5 А и номинальной мощностью 120 Вт. Номинальное входное напряжение — 100–240 В AC, 50/60 Гц. Поставщик указывает товар как новый и имеющийся в наличии; количество и условия поставки уточняются при запросе.",
    "price_source": "user_provided",
    "meta_description": "Siemens SITOP PSU2200 6EP3333-3SA00-0AY0, 24 V DC 5 A (120 W) stabilized power supply. Supplier states new and in stock at USD 14.28; confirm quantity and delivery terms.",
    "reviews_verified": false,
    "authenticity_note": "Condition and authenticity are supplier-stated for this offer; batch documentation is not independently verified on this page.",
    "meta_description_ru": "Siemens SITOP PSU2200 6EP3333-3SA00-0AY0, стабилизированный источник питания 24 В DC, 5 А (120 Вт). Поставщик указывает наличие; цену и условия поставки подтвердите при запросе.",
    "sell_price_currency": "USD",
    "authenticity_note_ru": "Состояние и подлинность заявлены поставщиком для данного предложения; документы конкретной партии на этой странице независимо не проверены."
  },
  {
    "cat": "spares",
    "spec": "Single-phase stabilized power supply, 24 V DC / 20 A (480 W), rated input 120–240 V AC, 50/60 Hz",
    "brand": "Siemens",
    "model": "6EP3336-3SB00-0AX0",
    "photo": "6EP3336-3SB00-0AX0.jpg",
    "series": "SITOP PSU4200",
    "status": "instock",
    "overview": "The Siemens SITOP PSU4200 6EP3336-3SB00-0AX0 is a single-phase stabilized power supply rated at 24 V DC, 20 A and 480 W. Its rated input is 120–240 V AC at 50/60 Hz, with an 85–264 V AC input range. Supplier states new and in stock at USD 127.02; confirm quantity and delivery terms at quotation.",
    "sell_price": 127.02,
    "overview_ru": "Siemens SITOP PSU4200 6EP3336-3SB00-0AX0 — однофазный стабилизированный источник питания с номинальным выходом 24 В постоянного тока, 20 А и 480 Вт. Номинальное входное напряжение — 120–240 В переменного тока, 50/60 Гц; диапазон входного напряжения — 85–264 В переменного тока. Поставщик указывает товар как новый и имеющийся в наличии по цене 127,02 долл. США; количество и условия поставки подтвердите при запросе.",
    "price_source": "user_provided",
    "meta_description": "Siemens SITOP PSU4200 6EP3336-3SB00-0AX0 power supply, 24 V DC 20 A, 480 W. Supplier states new and in stock at USD 127.02; confirm quantity and delivery terms.",
    "reviews_verified": false,
    "authenticity_note": "New original condition is supplier-stated. Verify batch documentation and country of origin for the offered unit; package photos do not independently establish authenticity.",
    "meta_description_ru": "Siemens SITOP PSU4200 6EP3336-3SB00-0AX0, источник питания 24 В DC, 20 А, 480 Вт. Поставщик указывает наличие; количество и условия поставки подтвердите при запросе.",
    "sell_price_currency": "USD",
    "authenticity_note_ru": "По данным поставщика, товар новый и оригинальный. Подтвердите документы партии и страну происхождения предлагаемого изделия; фотографии упаковки сами по себе не подтверждают подлинность.",
    "order_terms_by_quote": true
  },
  {
    "cat": "controllers",
    "faq": [
      {
        "a": "It is a SIMATIC ET 200SP digital output module with 16 PNP sourcing outputs, rated 24 V DC and 0.5 A per channel. The Standard version uses BaseUnit type A0.",
        "q": "What does Siemens 6ES7132-6BH01-0BA0 do?"
      },
      {
        "a": "The user confirms new original condition and in-stock status. Quantity and batch documentation should be confirmed when requesting a quotation.",
        "q": "What condition and availability are confirmed for this offer?"
      },
      {
        "a": "The displayed amount is a live eBay listing reference, not a confirmed Fouwell quotation. Ask us to confirm the current price for your quantity and destination.",
        "q": "Does the listing show a Fouwell selling price?"
      },
      {
        "a": "No. The supplied images and video show packaging and labels. They do not show an unpacked module or an operational test.",
        "q": "Do the photos show the module operating?"
      },
      {
        "a": "Confirm the complete order number, BaseUnit type A0, wiring and system compatibility with the Siemens documentation and your installation.",
        "q": "What should I verify before ordering?"
      }
    ],
    "spec": "16 PNP digital outputs, 24 V DC, 0.5 A/channel, Standard, BaseUnit A0",
    "brand": "Siemens",
    "model": "6ES7132-6BH01-0BA0",
    "origin": "China",
    "series": "SIMATIC ET200SP",
    "status": "instock",
    "overview": "Siemens 6ES7132-6BH01-0BA0 is a SIMATIC ET 200SP digital output module with 16 PNP sourcing outputs rated at 24 V DC and 0.5 A per channel. The Standard module fits BaseUnit type A0. User confirms new original stock; confirm quantity and batch documents when requesting a quotation.",
    "sell_price": 104.33,
    "overview_ru": "Siemens 6ES7132-6BH01-0BA0 — модуль дискретных выходов SIMATIC ET 200SP с 16 выходами PNP на 24 В DC и током 0,5 А на канал. Исполнение Standard предназначено для BaseUnit типа A0. Пользователь подтверждает новый оригинальный товар в наличии; количество и документы партии уточните при запросе предложения.",
    "price_source": "ebay_ref",
    "video_heading": "Packaging & Label Check",
    "meta_description": "Siemens 6ES7132-6BH01-0BA0 ET 200SP output module: 16 PNP outputs, 24 V DC, 0.5 A/channel, BaseUnit A0. User-confirmed new original stock; request a quote.",
    "order_terms_note": "User-confirmed new original stock; confirm quantity, batch documents, warranty, delivery and payment terms in the quotation.",
    "video_heading_ru": "Проверка упаковки и маркировки",
    "authenticity_note": "User confirms new original condition and in-stock status. Quantity and batch documentation should be confirmed with the quotation; packaging photos do not independently prove authenticity.",
    "video_description": "Silent captioned slideshow made from packaging photos; it does not show an unpacked unit or an operational test.",
    "meta_description_ru": "Siemens 6ES7132-6BH01-0BA0 ET 200SP: 16 выходов PNP, 24 В DC, 0,5 А/канал, BaseUnit A0. Новый оригинальный товар в наличии по подтверждению пользователя.",
    "order_terms_note_ru": "Пользователь подтверждает новый оригинальный товар в наличии; количество, документы партии, гарантию, сроки поставки и оплату уточните в предложении.",
    "sell_price_currency": "USD",
    "authenticity_note_ru": "Пользователь подтверждает, что товар новый, оригинальный и имеется в наличии. Количество и документы партии следует подтвердить в предложении; фотографии упаковки сами по себе не доказывают подлинность.",
    "order_terms_by_quote": true,
    "video_description_ru": "Беззвучный ролик с субтитрами и фотографиями упаковки; распакованное изделие и проверка работы не показаны."
  },
  {
    "cat": "controllers",
    "spec": "Siemens CP 1542-5 communications processor for connecting SIMATIC S7-1500 to PROFIBUS DP; 9-pin RS-485 interface, DPV1 master or DP device",
    "brand": "Siemens",
    "model": "6GK7542-5FX00-0XE0",
    "series": "SIMATIC S7-1500",
    "status": "discont",
    "overview": "Siemens CP 1542-5 connects SIMATIC S7-1500 to PROFIBUS DP, with DPV1 master or device operation. Confirm the CPU and project configuration before ordering. User-confirmed new original stock at USD 300; quantity unspecified.",
    "sell_price": 300,
    "overview_ru": "Siemens CP 1542-5 подключает SIMATIC S7-1500 к PROFIBUS DP и поддерживает режим DPV1 master или device. Перед заказом проверьте CPU и конфигурацию проекта. Новая оригинальная партия по цене USD 300 подтверждена пользователем; количество не указано.",
    "price_source": "user_confirmed",
    "video_heading": "Packaging and Label Overview",
    "meta_description": "Siemens 6GK7542-5FX00-0XE0 CP 1542-5 for S7-1500 PROFIBUS DP. Verify CPU and DPV1 role. User-confirmed new original stock at USD 300; quantity unspecified.",
    "video_heading_ru": "Обзор упаковки и маркировки",
    "video_description": "This short photo montage shows the product package and label for Siemens CP 1542-5, order number 6GK7542-5FX00-0XE0. It is not a powered or bench-test demonstration. Verify your CPU, PROFIBUS role and project configuration before ordering.",
    "meta_description_ru": "Siemens 6GK7542-5FX00-0XE0 CP 1542-5 для PROFIBUS DP в S7-1500. Проверьте CPU и роль DPV1. Новая оригинальная партия за USD 300 подтверждена пользователем; количество уточняется.",
    "sell_price_currency": "USD",
    "video_description_ru": "Короткий фотомонтаж показывает упаковку и маркировку Siemens CP 1542-5, заказной номер 6GK7542-5FX00-0XE0. Это не демонстрация работы под напряжением и не стендовое испытание. Перед заказом проверьте CPU, роль PROFIBUS и конфигурацию проекта."
  },
  {
    "cat": "servo",
    "spec": "MDS-D2 series 2-axis CNC servo drive unit; confirm motor combination and unit condition before ordering",
    "brand": "Mitsubishi Electric",
    "model": "MDS-D2-V2-8080",
    "series": "MDS-D2",
    "status": "quote",
    "slug": "mitsubishi-mds-d2-mds-d2-v2-8080"
  },
  {
    "cat": "controllers",
    "spec": "NX-series digital input unit, 4 PNP inputs, 12–24 VDC rated input, 12-position screwless terminal block",
    "brand": "OMRON",
    "model": "NX-ID3417",
    "series": "NX-series",
    "status": "quote"
  },
  {
    "cat": "drives",
    "spec": "Altivar 71 variable speed drive, 30 kW (40 hp), 480 V class, EMC filter and graphic terminal",
    "brand": "Schneider Electric",
    "model": "ATV71HD30N4",
    "series": "Altivar 71",
    "status": "quote",
    "slug": "schneider-altivar-71-atv71hd30n4"
  },
  {
    "cat": "spares",
    "spec": "Olympian Plus G1 filter regulator, 0.4–8 bar adjustment range, 40 µm element, automatic drain and gauge",
    "brand": "Norgren",
    "model": "B68G-8GK-AR3-RLG",
    "series": "Olympian Plus",
    "status": "quote"
  },
  {
    "cat": "spares",
    "spec": "MDS-D CNC power supply unit, 200 V class, 30 kW for 30 minutes and 26 kW continuous",
    "brand": "Mitsubishi Electric",
    "model": "MDS-D-CV-300",
    "series": "MDS-D",
    "status": "quote",
    "slug": "mitsubishi-mds-d-mds-d-cv-300"
  },
  {
    "cat": "controllers",
    "spec": "MELSEC iQ-F FX5S PLC CPU, AC supply, 16 DC inputs and 14 sinking transistor outputs",
    "brand": "Mitsubishi Electric",
    "model": "FX5S-30MT/ES",
    "series": "MELSEC iQ-F FX5S",
    "status": "quote",
    "slug": "mitsubishi-melsec-iq-f-fx5s-fx5s-30mt-es"
  },
  {
    "cat": "controllers",
    "spec": "MELSEC iQ-F FX5U PLC CPU, AC supply, 16 DC inputs and 16 relay outputs",
    "brand": "Mitsubishi Electric",
    "model": "FX5U-32MR/ES",
    "series": "MELSEC iQ-F FX5U",
    "status": "quote",
    "slug": "mitsubishi-melsec-iq-f-fx5u-fx5u-32mr-es"
  },
  {
    "cat": "spares",
    "spec": "PROFIBUS adapter module for compatible ABB drives, which operate as slave stations on the network",
    "brand": "ABB",
    "model": "NPBA-12",
    "series": "NPBA",
    "status": "quote"
  },
  {
    "cat": "sensors",
    "spec": "VHS series flow switch with threaded tee fitting, identified by the article number on the package",
    "brand": "SIKA",
    "model": "VHS10M01171I21",
    "series": "VHS",
    "status": "quote"
  },
  {
    "cat": "drives",
    "spec": "PowerFlex 700 AC drive, 14 A, 10 hp",
    "brand": "Allen-Bradley",
    "model": "20BD014A3AYNACD0",
    "series": "PowerFlex 700",
    "status": "quote"
  },
  {
    "cat": "sensors",
    "faq": [
      {
        "a": "It is an Autonics TK series PID temperature controller with two relay control outputs, two alarms and RS485.",
        "q": "What is TK4S-B4RR?"
      },
      {
        "a": "No. It is the DIN panel format, not the carton size or a complete external-envelope measurement.",
        "q": "Is 48 x 48 mm the shipping size?"
      },
      {
        "a": "The rating is 100-240 VAC, 50/60 Hz. Check the unit label before connecting power.",
        "q": "What supply is specified?"
      },
      {
        "a": "RR specifies relay outputs, not SSR-drive outputs. Review the required actuator interface before selection.",
        "q": "Can I use it as an SSR-drive controller?"
      },
      {
        "a": "Supply the complete old model, nameplate, terminal diagram, input signal, load details and communication requirements. No universal TK4S interchangeability is claimed.",
        "q": "What is needed for replacement checking?"
      },
      {
        "a": "Visit [Fouwell](https://www.fouwell.com/) and provide TK4S-B4RR, quantity and the required technical and commercial conditions.",
        "q": "How do I request a quotation?"
      }
    ],
    "spec": "Autonics TK series 4-digit PID temperature controller, 48 × 48 mm panel size, 100–240 VAC 50/60 Hz supply, two relay control outputs, two alarm outputs and 50 ms sampling period",
    "brand": "Autonics",
    "model": "TK4S-B4RR",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/autonics-tk-tk4s-b4rr/9949.jpg",
    "series": "TK",
    "status": "instock",
    "overview": "The Autonics TK4S-B4RR is a panel-mounted PID temperature controller with a 48 x 48 mm DIN format, 100-240 VAC supply, two relay control outputs, two alarms and RS485. It supports temperature regulation and heating/cooling control, subject to checking the input signal, load interface, wiring and operating settings for your application.",
    "sell_price": 164.26,
    "overview_ru": "Autonics TK4S-B4RR — панельный ПИД-регулятор температуры формата 48 x 48 мм с питанием 100–240 В AC, двумя релейными выходами управления, двумя сигнализациями и интерфейсом RS485. Модель поддерживает управление нагревом и охлаждением. Перед заказом необходимо сопоставить входной сигнал, нагрузку, схему подключения и настройки с требованиями конкретной системы, особенно при замене ранее установленного прибора.",
    "price_source": "erp:manual",
    "meta_description": "Check Autonics TK4S-B4RR specifications: 48 x 48 mm format, 100-240 VAC supply, two relay control outputs and RS485. Send your selection requirements to Fouwell.",
    "meta_description_ru": "Autonics TK4S-B4RR: формат 48 x 48 мм, питание 100–240 В AC, два релейных выхода управления и RS485. Уточните входной сигнал и схему подключения перед заказом.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "drives",
    "faq": [
      {
        "a": "The requested DV300-2015-T general purpose variable frequency drive designation.",
        "q": "What does this page identify?"
      },
      {
        "a": "No. Use the offered unit's nameplate and applicable manufacturer documentation to verify the ratings and their conditions.",
        "q": "Does the model alone establish the electrical specification?"
      },
      {
        "a": "Power alone is not a complete comparison. Check supply, output, motor, control and installation requirements.",
        "q": "Can I choose a drive using motor power alone?"
      },
      {
        "a": "Direct interchangeability has not been established. Require a documented comparison before accepting another suffix.",
        "q": "Can DV300-2015-TS replace this model?"
      },
      {
        "a": "Confirm the unit's manufacturer and nameplate, technical suitability, condition, availability, delivery terms, price and warranty terms.",
        "q": "What must be confirmed before purchase?"
      },
      {
        "a": "Visit [Fouwell](https://www.fouwell.com/) and submit DV300-2015-T, quantity, destination and clear drive and motor nameplate photographs.",
        "q": "How do I request a quotation?"
      }
    ],
    "spec": "Others DV300-2015-T general-purpose inverter, 1.5 kW rated power, 7 A current, 220 VAC input and output, 50/60 Hz input; verify ratings and wiring against the nameplate before installation",
    "brand": "DOVOL",
    "model": "DV300-2015-T",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/others-dv300-2015-t/9367.jpg",
    "series": "",
    "status": "instock",
    "overview": "DV300-2015-T is the requested model designation for a general purpose variable frequency drive. This page supports exact-model sourcing and replacement enquiries. Before selecting a unit, compare its nameplate, supply requirements, motor data, control connections and mounting details with the intended installation. Compatibility and commercial terms require confirmation.",
    "sell_price": 81.76,
    "overview_ru": "DV300-2015-T — обозначение запрашиваемого преобразователя частоты общего назначения. Страница предназначена для поиска изделия по полному коду и подготовки запроса на замену. Для подбора необходимо сопоставить шильдик предлагаемого устройства, параметры питания и двигателя, управляющие подключения и монтажные размеры. Совместимость с конкретным оборудованием, состояние изделия и условия поставки подтверждаются до заказа.",
    "price_source": "erp:quote",
    "meta_description": "Request DV300-2015-T drive information. Compare the full model suffix, supply requirements, motor data and installation details before ordering.",
    "meta_description_ru": "Запросите DV300-2015-T: проверка полного обозначения, питания, данных двигателя и монтажа перед подбором и заказом.",
    "sell_price_currency": "USD",
    "slug": "others-dv300-2015-t"
  },
  {
    "cat": "servo",
    "faq": [
      {
        "a": "It is the servo motor reference supplied for this sourcing request. Its exact manufacturer configuration remains to be verified.",
        "q": "What is Siemens 1FK7101-2AK71-1QG0?"
      },
      {
        "a": "It allows the complete reference and electrical ratings to be checked against the actual motor rather than a potentially incomplete parts-list entry.",
        "q": "Why is the original nameplate needed?"
      },
      {
        "a": "No. Obtain exact-model documentation before using power, speed, torque or current values for selection.",
        "q": "Does this page confirm the rated performance?"
      },
      {
        "a": "Not automatically. The drive, feedback, mechanical interfaces and brake requirements need a configuration-specific review.",
        "q": "Is a different 1FK7101 motor interchangeable?"
      },
      {
        "a": "Confirm identity, suitability, condition, included accessories, availability and the quoted commercial terms.",
        "q": "What must be confirmed before ordering?"
      },
      {
        "a": "Visit [Fouwell](https://www.fouwell.com/) and send the complete reference, nameplate images, drive details, quantity and destination.",
        "q": "How do I request a quotation?"
      }
    ],
    "spec": "Siemens 1FK7 synchronous servo motor, order number 1FK7101-2AK71-1QG0; rated power, speed, torque, encoder and brake to be confirmed from the nameplate",
    "brand": "Siemens",
    "model": "1FK7101-2AK71-1QG0",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/siemens-1fk7101-2ak71-1qg0/9499.jpg",
    "series": "",
    "status": "instock",
    "overview": "Siemens 1FK7101-2AK71-1QG0 is the servo motor reference supplied for this sourcing request. This page helps buyers prepare identification and selection information before ordering. Exact order-number validity, electrical ratings and mechanical configuration require confirmation against the original nameplate and manufacturer documentation; no compatible replacement or specific machine application is established here.",
    "sell_price": 1266,
    "overview_ru": "Эта страница предназначена для запроса сервомотора Siemens по обозначению 1FK7101-2AK71-1QG0, указанному покупателем. Перед заказом необходимо сверить полный номер с шильдиком и документацией изготовителя. Точное исполнение, электрические характеристики и присоединительные размеры пока не подтверждены. Материал помогает подготовить данные для проверки, но не подтверждает совместимость или наличие товара.",
    "price_source": "erp:manual",
    "meta_description": "Request Siemens 1FK7101-2AK71-1QG0 servo motor identification and sourcing. Submit a nameplate photo, drive details and quantity for configuration review.",
    "meta_description_ru": "Запрос сервомотора Siemens 1FK7101-2AK71-1QG0: проверка шильдика, исполнения и совместимости. Отправьте фото, данные привода и количество.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "drives",
    "faq": [
      {
        "a": "A Siemens SINAMICS G120C compact frequency converter with an integrated Class A line filter.",
        "q": "What is 6SL3210-1KE23-8AF1?"
      },
      {
        "a": "The documented class is 380–480 V, three-phase AC. Match the actual site supply and applicable installation requirements.",
        "q": "What supply should be checked?"
      },
      {
        "a": "The 18.5 kW rating belongs to LO duty at 400 V three-phase rated input; the model data sheet lists 15 kW for HO duty.",
        "q": "Why are there two power ratings?"
      },
      {
        "a": "No. The listed interface must be checked against the controller, firmware and project configuration.",
        "q": "Does PROFINET support guarantee compatibility with my controller?"
      },
      {
        "a": "Supply the old drive label, motor data, duty cycle, parameter backup and accessory details. Similar power is not sufficient evidence of interchangeability.",
        "q": "What is needed for a replacement review?"
      },
      {
        "a": "Visit [Fouwell](https://www.fouwell.com/) and send the complete order number, quantity, destination and required condition, together with the technical information for selection.",
        "q": "How do I request a quotation?"
      }
    ],
    "spec": "Siemens SINAMICS G120C compact inverter, 3-phase 380–480 V input, 18.5 kW rated power, 37 A low-overload and 31 A high-overload base-load current, IP20",
    "brand": "Siemens",
    "model": "6SL3210-1KE23-8AF1",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/siemens-6sl3210-1ke23-8af1/9445.jpg",
    "series": "",
    "status": "instock",
    "overview": "Siemens 6SL3210-1KE23-8AF1 is a SINAMICS G120C compact variable frequency drive with an integrated Class A line filter and PROFINET/EtherNet/IP communication. It is a candidate for three-phase motor-drive requirements within its documented ratings. Selection must account for the motor current, overload duty, site supply and existing control configuration.",
    "sell_price": 1027.24,
    "overview_ru": "Siemens 6SL3210-1KE23-8AF1 — компактный преобразователь частоты SINAMICS G120C со встроенным сетевым фильтром класса A и интерфейсами PROFINET и EtherNet/IP. Он предназначен для задач электропривода при соответствии документированным параметрам. Перед выбором необходимо проверить трёхфазное питание, ток двигателя, цикл нагрузки и конфигурацию системы управления. Совпадение мощности само по себе не подтверждает возможность замены установленного привода.",
    "price_source": "erp:reference",
    "compatibility": [
      {
        "from": "6SL3210-1KE23-8UF1",
        "note": "官方目录将其列为同档功率、同类通信的无集成线路滤波器版本；目标 8AF1 为带集成 A 类滤波器版本。这里只说明配置差异，不确认相互替代；需工程师复核电网、EMC、接线及项目要求。"
      }
    ],
    "meta_description": "Review Siemens 6SL3210-1KE23-8AF1 SINAMICS G120C specifications, overload duties and interface requirements. Send your motor data to Fouwell for quotation.",
    "meta_description_ru": "Преобразователь Siemens 6SL3210-1KE23-8AF1 SINAMICS G120C: параметры питания, режимы нагрузки и проверка совместимости. Запросите предложение Fouwell.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "servo",
    "faq": [
      {
        "a": "It supports an inquiry for the requested Siemens 1FK7062-2AK71-1QG0 servo motor, subject to complete order-number verification.",
        "q": "What is this page for?"
      },
      {
        "a": "Use the official data sheet matching the complete order number and compare it with the actual motor nameplate.",
        "q": "Where should I obtain electrical ratings?"
      },
      {
        "a": "No. Provide the label and drive details so the exact feedback configuration can be checked.",
        "q": "Is the feedback interface confirmed?"
      },
      {
        "a": "Replacement suitability requires electrical, feedback, brake and mechanical checks; no direct replacement is promised here.",
        "q": "Can it replace my existing motor?"
      },
      {
        "a": "No. Obtain item-specific condition, availability, delivery and warranty terms in the quotation.",
        "q": "Are condition and availability guaranteed?"
      },
      {
        "a": "Visit [Fouwell](https://www.fouwell.com/) and send the complete requested model, nameplate photographs, quantity and drive information.",
        "q": "How do I request a quotation?"
      }
    ],
    "spec": "Siemens servo motor, order number 1FK7062-2AK71-1QG0; rated power, speed, torque, voltage, encoder, brake and mechanical dimensions to be confirmed from the nameplate",
    "brand": "Siemens",
    "model": "1FK7062-2AK71-1QG0",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/siemens-1fk7062-2ak71-1qg0/9451.jpg",
    "series": "",
    "status": "instock",
    "overview": "Siemens 1FK7062-2AK71-1QG0 is the requested servo motor model for this inquiry page. Its exact order-number configuration requires verification before selection or replacement. Send the motor nameplate, existing drive details and required quantity to support a review of electrical ratings, feedback, brake and mechanical interfaces.",
    "overview_ru": "Эта страница предназначена для запроса сервомотора Siemens с указанным номером 1FK7062-2AK71-1QG0. Полный заказной номер и исполнение необходимо проверить по шильдику и документации до подбора или замены. Для предметного рассмотрения пришлите фотографии маркировки, модель установленного привода, требуемое количество и сведения о механическом соединении с оборудованием.",
    "meta_description": "Review Siemens 1FK7062-2AK71-1QG0 servo motor identification and selection requirements. Send the nameplate and drive details for an inquiry.",
    "meta_description_ru": "Запрос сервомотора Siemens 1FK7062-2AK71-1QG0: проверка полного номера, шильдика, привода и механических интерфейсов перед подбором."
  },
  {
    "cat": "servo",
    "faq": [
      {
        "a": "It is identified in the available model document as a SIMOTICS S-1FK7 synchronous servo motor.",
        "q": "What is this Siemens product?"
      },
      {
        "a": "No. The accessed file is hosted by a third party; obtain the current manufacturer version for final verification.",
        "q": "Is the available data sheet a current official download?"
      },
      {
        "a": "Compare the documented AM20DQI encoder with the offered nameplate, interface documentation and existing drive configuration.",
        "q": "What must be checked for feedback compatibility?"
      },
      {
        "a": "No substitute is approved by this page. Compare mechanical and electrical configurations before selecting an alternative.",
        "q": "Can a similar model be used as a substitute?"
      },
      {
        "a": "No. Confirm condition, accessories, availability, delivery and warranty in the written quotation.",
        "q": "Does the page confirm stock or delivery?"
      },
      {
        "a": "Visit [Fouwell](https://www.fouwell.com/) and provide the full model, quantity, nameplate photo and selection requirements.",
        "q": "How do I request a quotation?"
      }
    ],
    "spec": "Siemens SIMOTICS S-1FK7 permanent-magnet synchronous servo motor, 6000 rpm rated speed, 1.5 Nm rated torque, 20-bit single-turn plus 12-bit multi-turn absolute encoder, IP64, with holding brake; verify configuration against the nameplate",
    "brand": "Siemens",
    "model": "1FK7042-2AK71-1RH0",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/siemens-simotics-s-1fk7-1fk7042-2ak71-1rh0/9457.jpg",
    "series": "SIMOTICS S-1FK7",
    "status": "instock",
    "overview": "The Siemens 1FK7042-2AK71-1RH0 is a SIMOTICS S-1FK7 synchronous servo motor for assessment against a specified servo-axis requirement. The available model document describes a brake-equipped configuration with an AM20DQI encoder. Confirm the offered nameplate, mechanical interfaces and drive configuration before selecting it as a replacement.",
    "sell_price": 1532.88,
    "overview_ru": "Siemens 1FK7042-2AK71-1RH0 — синхронный серводвигатель семейства SIMOTICS S-1FK7. Для подбора запасной части необходимо сверить полный заказной номер, исполнение энкодера и тормоза, механические интерфейсы и настройки привода. Доступный документ размещён сторонней организацией; перед заказом следует получить актуальную документацию изготовителя и проверить шильдик предлагаемого двигателя, а также условия его поставки.",
    "price_source": "erp:reference",
    "meta_description": "Review Siemens 1FK7042-2AK71-1RH0 motor identity, encoder and brake configuration. Send the full nameplate and drive details for selection review.",
    "meta_description_ru": "Проверка Siemens 1FK7042-2AK71-1RH0: исполнение энкодера, тормоз и параметры выбора. Подготовьте фото шильдика и данные привода для запроса.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "The complete requested model is SOPR-3DE-30; preserve any additional nameplate suffix.",
        "q": "What identifies this requested product?"
      },
      {
        "a": "Verify supply, sensing range, output duties and operating conditions against the actual unit's documentation.",
        "q": "Which ratings should I approve before ordering?"
      },
      {
        "a": "No. Obtain the applicable manufacturer instructions and verify the offered configuration.",
        "q": "Can I use a retailer's rating as installation approval?"
      },
      {
        "a": "No. Compare the circuit, terminal diagram and mounting arrangement before approval.",
        "q": "Is replacement compatibility guaranteed?"
      },
      {
        "a": "Include label photos, the motor nameplate, wiring information, quantity and destination.",
        "q": "What evidence should accompany an inquiry?"
      },
      {
        "a": "Submit your requirements through the [Fouwell website](https://www.fouwell.com/) and request confirmation of configuration and commercial terms.",
        "q": "How do I contact Fouwell for a quote?"
      }
    ],
    "spec": "Others electronic overload protection relay, model SOPR-3DE-30, for motor overload and phase-loss protection; current range, supply, output ratings and wiring to be confirmed from the nameplate",
    "brand": "Others",
    "model": "SOPR-3DE-30",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/others-sopr-3de-30/9439.jpg",
    "series": "",
    "status": "instock",
    "overview": "SOPR-3DE-30 is an electronic overload protection relay model for motor-protection evaluation. This page helps buyers prepare an identification and selection review, not approve a replacement from the model name alone. Submit the complete label, circuit details and quantity so the offered configuration and applicable documentation can be checked before ordering.",
    "sell_price": 13,
    "overview_ru": "SOPR-3DE-30 — модель электронного реле защиты от перегрузки для оценки применения в цепях электродвигателя. Перед заказом необходимо проверить исполнение конкретного изделия: полную маркировку, питание, схему подключения и установочные размеры. Пришлите фотографии шильдика, данные двигателя и требуемое количество. Совпадение названия модели само по себе не подтверждает взаимозаменяемость или пригодность для вашей установки.",
    "price_source": "erp:manual",
    "meta_description": "Review SOPR-3DE-30 identification and selection requirements. Send label photos, supply details and quantity to Fouwell for a configuration-specific inquiry.",
    "meta_description_ru": "Подбор SOPR-3DE-30: проверка маркировки, схемы и исполнения. Отправьте фото шильдика, параметры цепи и количество для уточнения предложения.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "sensors",
    "faq": [
      {
        "a": "It is the supplied designation for a Baumer O500 series photoelectric sensor request; the full suffix still needs nameplate confirmation.",
        "q": "What is O500.RR-PV1Z.720?"
      },
      {
        "a": "Not without evidence. Confirm the original label and corresponding manufacturer documentation first.",
        "q": "Should I change .720 to .72O?"
      },
      {
        "a": "No. Optical arrangement, electrical interface and installation requirements must match the verified configuration.",
        "q": "Can I select it from the series name alone?"
      },
      {
        "a": "Provide the original nameplate, wiring diagram, detection requirements and mounting information. No direct replacement is established here.",
        "q": "What is needed for a replacement check?"
      },
      {
        "a": "No. Request current commercial terms for the specific item and quantity.",
        "q": "Are stock and delivery confirmed?"
      },
      {
        "a": "Visit [Fouwell](https://www.fouwell.com/) and submit the model, label photo, quantity and technical requirements.",
        "q": "How do I request a quotation from Fouwell?"
      }
    ],
    "spec": "Baumer O500 photoelectric sensor, model O500.RR-PV1Z.720, PNP output, 4 m sensing range, 10–30 VDC supply, IP67",
    "brand": "Baumer",
    "model": "O500.RR-PV1Z.720",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/baumer-o500-rr-pv1z-720/9431.jpg",
    "series": "",
    "status": "instock",
    "overview": "Baumer O500.RR-PV1Z.720 is the supplied designation for an O500 series photoelectric sensor inquiry. This page helps buyers prepare identification and selection checks before ordering. Confirm the full nameplate designation, sensing arrangement and electrical interface first; application suitability and the exact operating specifications require documentation matching the verified model.",
    "sell_price": 80.15,
    "overview_ru": "Под обозначением Baumer O500.RR-PV1Z.720 запрошен фотоэлектрический датчик серии O500. Перед подбором и заказом необходимо сверить полную маркировку на шильдике, особенно последний символ. Для проверки применимости нужны схема обнаружения, требования к электрическому подключению и документация производителя, соответствующая подтвержденному исполнению. Совместимость с установленным датчиком не предполагается только по названию серии.",
    "price_source": "erp:quote",
    "meta_description": "Review the Baumer O500.RR-PV1Z.720 sensor request. Check the full suffix, sensing arrangement, electrical interface and application before ordering.",
    "meta_description_ru": "Подбор Baumer O500.RR-PV1Z.720: проверка обозначения, схемы обнаружения и электрического подключения перед заказом. Отправьте фото шильдика для сверки.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "drives",
    "faq": [
      {
        "a": "R912005091 identifies the listed order variant.",
        "q": "What is the material number?"
      },
      {
        "a": "Similar series designations do not establish identical configuration.",
        "q": "Why is the full suffix important?"
      },
      {
        "a": "No. Check motor current, supply, duty and installation conditions as well.",
        "q": "Can I select it by motor power alone?"
      },
      {
        "a": "Provide the existing nameplate, wiring and options for a documented comparison.",
        "q": "Can it replace my existing drive?"
      },
      {
        "a": "No. Request a quotation for the specified quantity and supply conditions.",
        "q": "Is the listed public-market price a Fouwell offer?"
      },
      {
        "a": "Use the inquiry entry at [Fouwell](https://www.fouwell.com/) and include the full model, motor data and destination.",
        "q": "How do I inquire?"
      }
    ],
    "spec": "Bosch Rexroth EFC 3610 general-purpose inverter, 5.5 kW rated output, 3-phase 380–480 V AC input at 50–60 Hz, 12.7 A continuous output, 0–400 Hz output frequency",
    "brand": "Bosch Rexroth",
    "model": "EFC3610-5K50-3P4-MDA-7P-NNNNN-NNNN",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/bosch-rexroth-efc3610-5k50-3p4-mda-7p-nnnnn-nnnn/9429.jpg",
    "series": "",
    "status": "instock",
    "overview": "The Bosch Rexroth EFC3610-5K50-3P4-MDA-7P-NNNNN-NNNN is an EFC 3610 frequency converter, identified by material number R912005091. It is a candidate for motor-drive selection and replacement review. Before ordering, compare the complete code with your installation and submit motor data, load duty and required options for an application-specific check.",
    "sell_price": 323.82,
    "overview_ru": "Нужен преобразователь для замены или нового проекта? Bosch Rexroth EFC3610-5K50-3P4-MDA-7P-NNNNN-NNNN относится к серии EFC 3610 и имеет номер материала R912005091. Перед заказом проверьте полный код исполнения, параметры двигателя, режим нагрузки и установленные опции. Совпадение мощности само по себе не подтверждает совместимость с вашим оборудованием или пригодность для конкретной задачи.",
    "price_source": "erp:quote",
    "meta_description": "Review the Bosch Rexroth EFC3610-5K50-3P4-MDA-7P-NNNNN-NNNN: 5.5 kW, three-phase 380-480 V. Send your motor and duty details for a quotation.",
    "meta_description_ru": "Подбор EFC3610-5K50-3P4-MDA-7P-NNNNN-NNNN: питание 3 × 380–480 В, 50/60 Гц. Сверьте полный код, ток двигателя и режим нагрузки перед заказом.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "hmi",
    "faq": [
      {
        "a": "It identifies the Kinco MT4523TE HMI operator panel, not a generic touchscreen component.",
        "q": "What does this product reference identify?"
      },
      {
        "a": "No. Compare the cutout, housing clearance, connectors, electrical limits and application requirements.",
        "q": "Can I select by screen size alone?"
      },
      {
        "a": "Use the document matching the actual hardware revision and nameplate. Historical editions contain differences.",
        "q": "Which electrical specification should I use?"
      },
      {
        "a": "This depends on project availability, access rights, software version and target hardware. Validate the result with the controller.",
        "q": "Can an existing application be reused?"
      },
      {
        "a": "No. Even the catalog's same-cutout replacement reference requires an electrical and software review.",
        "q": "Is another model automatically compatible?"
      },
      {
        "a": "Start at [Fouwell](https://www.fouwell.com/) and submit the full model, quantity, label photographs, controller details and required program scope.",
        "q": "How do I request a quote?"
      }
    ],
    "spec": "Kinco MT4000 Series 10.4-inch HMI, 800×600 resolution, 65,536 colors, 4-wire resistive touch, 10/100 Base-T Ethernet, 24 VDC rated supply, IP65 front panel",
    "brand": "Kinco",
    "model": "MT4523TE",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/kinco-mt4523te/9423.jpg",
    "series": "",
    "status": "instock",
    "overview": "The Kinco MT4523TE is an MT4000-series HMI touch panel for operator interaction with industrial control systems. This page supports identification, installation review and repair procurement. Match the existing unit, controller and application project before ordering; a model match does not confirm software compatibility or inclusion of a working machine program.",
    "sell_price": 264.5,
    "overview_ru": "Kinco MT4523TE — сенсорная панель оператора серии MT4000 для взаимодействия с промышленной системой управления. При закупке для ремонта важно проверить не только обозначение, но и исполнение панели, подключение контроллера и доступность проекта HMI. Наличие готовой программы не подтверждено. Совместимость с конкретным оборудованием и объём программных работ необходимо согласовать до заказа.",
    "price_source": "erp:quote",
    "compatibility": [
      {
        "from": "MT4523TE",
        "note": "S03 官方历史目录列 GH104E 为替代型号，并注明相同开孔；仅据此评估安装条件，不认定接线、通信驱动、固件、工程文件及功能直接兼容，也不证明 GH104E 当前仍在生产。"
      }
    ],
    "meta_description": "Review Kinco MT4523TE documentation, installation checks and program requirements. Send your label and project details for a configuration review.",
    "meta_description_ru": "Подбор Kinco MT4523TE: документация, проверка монтажа и проекта HMI. Перед заказом уточните исполнение, программу и условия поставки.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "drives",
    "faq": [
      {
        "a": "FR-A840-22K-1, including the complete suffix.",
        "q": "Which model does this page cover?"
      },
      {
        "a": "Supply conditions, motor nameplate data, duty, control requirements and installation conditions.",
        "q": "What should be checked before selecting a motor drive?"
      },
      {
        "a": "Use the full model instead; a capacity designation alone does not identify every configuration requirement.",
        "q": "Can I order using only the 22K designation?"
      },
      {
        "a": "No. Submit the existing configuration for a documented comparison.",
        "q": "Is replacement compatibility guaranteed?"
      },
      {
        "a": "No. The offered unit and commercial terms require confirmation.",
        "q": "Does the page guarantee stock or delivery?"
      },
      {
        "a": "Use the inquiry entry on the [Fouwell website](https://www.fouwell.com/) and include the complete model, quantity and destination.",
        "q": "How do I request a quotation?"
      }
    ],
    "spec": "FREQROL-A800 variable frequency drive; verify motor current, duty category and installation requirements before selection.",
    "brand": "Mitsubishi Electric",
    "model": "FR-A840-22K-1",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/mitsubishi-electric-fr-a840-22k-1/9910.jpg",
    "series": "",
    "status": "instock",
    "overview": "The Mitsubishi Electric FR-A840-22K-1 is a variable frequency drive for motor-control selection and replacement assessment. This page helps buyers identify the exact model and prepare a technically complete inquiry. Confirm the motor data, load duty and existing configuration before treating it as suitable for a specific machine.",
    "sell_price": 641.22,
    "overview_ru": "Mitsubishi Electric FR-A840-22K-1 — преобразователь частоты для задач управления электродвигателем. При закупке запасной части важно сохранить полное обозначение и сопоставить исполнение с установленным оборудованием. Для проверки подбора подготовьте данные двигателя, характер нагрузки и сведения о подключении. Пригодность для конкретной машины определяется после технического сравнения, а не только по обозначению мощности.",
    "price_source": "erp:quote",
    "meta_description": "Review the Mitsubishi Electric FR-A840-22K-1 inverter. Compare duty ratings, motor requirements and installation details before requesting a quotation.",
    "meta_description_ru": "Подбор Mitsubishi Electric FR-A840-22K-1: сверка двигателя, режима нагрузки и условий установки. Запросите предложение с полным обозначением модели.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "drives",
    "faq": [
      {
        "a": "It is identified as a motor module. Review the complete system rather than assuming the module alone forms an independent drive.",
        "q": "Is this a complete standalone drive?"
      },
      {
        "a": "A family name or shortened number does not establish identical construction or replacement suitability.",
        "q": "Why is the complete suffix important?"
      },
      {
        "a": "No. Use the relevant rated and duty-specific values, and verify overload timing separately.",
        "q": "Can the maximum-current value be used for continuous operation?"
      },
      {
        "a": "Compare hardware version, motor requirements, control configuration, firmware, connections and installation requirements.",
        "q": "What should be checked for a replacement?"
      },
      {
        "a": "No. Those conditions are established only for the specific offer.",
        "q": "Does this page confirm stock or warranty?"
      },
      {
        "a": "Visit [Fouwell](https://www.fouwell.com/) and provide the full part number, quantity, label photos and delivery destination.",
        "q": "How do I send a quotation request?"
      }
    ],
    "spec": "SINAMICS S120 Single Motor Module, Booksize D-type, internal air cooling; verify system configuration and motor duty before ordering.",
    "brand": "Siemens",
    "model": "6SL3120-1TE13-0AD0",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/siemens-sinamics-s120-6sl3120-1te13-0ad0/9349.jpg",
    "series": "SINAMICS S120",
    "status": "instock",
    "overview": "The Siemens 6SL3120-1TE13-0AD0 is a motor-side module in the SINAMICS S120 family. This page helps engineers and spare-parts buyers identify the exact order number, distinguish operating-current conditions and prepare a configuration review. Final suitability depends on the installed drive system, motor requirements and application duty.",
    "sell_price": 480.92,
    "overview_ru": "Для закупки Siemens 6SL3120-1TE13-0AD0 сначала сверьте полный артикул и данные установленного оборудования. Это однодвигательный модуль семейства SINAMICS S120, а не готовый автономный привод. При подборе важны режим нагрузки двигателя, исполнение модуля и конфигурация управления. Совпадение названия серии само по себе не подтверждает возможность замены; окончательное решение требует технической проверки.",
    "price_source": "erp:quote",
    "meta_description": "Identify Siemens 6SL3120-1TE13-0AD0, review duty-current distinctions and prepare the configuration details needed for a motor-module quotation.",
    "meta_description_ru": "Проверка Siemens 6SL3120-1TE13-0AD0 перед закупкой: полный артикул, режим нагрузки и данные установленной системы для согласования комплектации.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "It identifies the MEAN WELL TDR-240 series model with nominal 24V DC output.",
        "q": "What does TDR-240-24 identify?"
      },
      {
        "a": "That is not supported by the published input range for this model.",
        "q": "Does it accept ordinary single-phase 220VAC?"
      },
      {
        "a": "No. The maximum power and operating-condition limits still apply.",
        "q": "Can 10A be assumed at every output adjustment setting?"
      },
      {
        "a": "Compare input system, load, startup behavior, dimensions, mounting, terminals and environmental requirements.",
        "q": "What should I compare for a replacement?"
      },
      {
        "a": "No. Use the manufacturer's derating curves for the actual installation.",
        "q": "Does the listed operating temperature guarantee full output?"
      },
      {
        "a": "Visit [Fouwell](https://www.fouwell.com/) and provide TDR-240-24, quantity, delivery destination and relevant operating requirements.",
        "q": "How do I request a quotation?"
      }
    ],
    "spec": "TDR-240-24 DIN rail power supply, three-phase 340–550VAC input, rated 24V DC, 10A, 240W; load derating applies.",
    "brand": "MEAN WELL",
    "model": "TDR-240-24",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/mean-well-tdr-240-24/9379.jpg",
    "series": "",
    "status": "instock",
    "overview": "The MEAN WELL TDR-240-24 is an industrial DIN rail power supply with three-phase AC input and a rated 24V DC output. It is a candidate for compatible control and automation equipment. Selection requires checking the actual supply system, load demand, mounting arrangement and manufacturer's derating curves.",
    "sell_price": 44.89,
    "overview_ru": "MEAN WELL TDR-240-24 — промышленный блок питания для DIN-рейки с трёхфазным входом и номинальным выходом 24 В постоянного тока. При подборе для шкафа управления необходимо проверить сеть питания, рабочий и пусковой ток нагрузки, монтажное пространство и температурный режим. Совпадение выходного напряжения само по себе не подтверждает взаимозаменяемость.",
    "price_source": "erp:quote",
    "meta_description": "Review the MEAN WELL TDR-240-24: 24V DC, 10A, 240W and three-phase 340-550VAC input. Check mounting, load and derating before requesting a quote.",
    "meta_description_ru": "TDR-240-24: трёхфазный вход 340–550 В AC, выход 24 В DC, 10 А, 240 Вт. Проверьте нагрузку, монтаж и условия снижения мощности перед заказом.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "No. RXM4GB1BD is a miniature plug-in electromagnetic relay.",
        "q": "Is this an overload protection relay?"
      },
      {
        "a": "Check the complete model and its documented 24 V DC coil; do not assume AC and DC variants are interchangeable.",
        "q": "How do I distinguish the coil option?"
      },
      {
        "a": "This reference is documented without LED.",
        "q": "Does it include an LED?"
      },
      {
        "a": "No direct replacement is established. Compare the exact reference, socket, wiring and electrical duty.",
        "q": "Is it a direct replacement for my existing relay?"
      },
      {
        "a": "These are quotation-specific and must be confirmed along with the supply scope and warranty terms.",
        "q": "Are stock, condition and delivery confirmed?"
      },
      {
        "a": "Use the inquiry entry at [Fouwell](https://www.fouwell.com/) and include RXM4GB1BD, quantity, destination and technical requirements.",
        "q": "How do I send Fouwell an inquiry?"
      }
    ],
    "spec": "RXM4GB1BD miniature plug-in relay, 24 V DC coil, 4 C/O, rated current 3 A, without LED, lockable test button; verify load-specific operational ratings.",
    "brand": "Schneider Electric",
    "model": "RXM4GB1BD",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/schneider-electric-rxm4gb1bd/9355.jpg",
    "series": "",
    "status": "instock",
    "overview": "Schneider Electric RXM4GB1BD is an RXM miniature plug-in electromagnetic relay with a 24 V DC coil and four changeover contacts. It is a candidate for control or signal-switching tasks only after checking the load ratings, socket and wiring. This configuration has no LED and includes a lockable test button.",
    "sell_price": 5.31,
    "overview_ru": "Schneider Electric RXM4GB1BD — миниатюрное вставное электромагнитное реле серии RXM с катушкой 24 В DC и четырьмя переключающими контактами. Исполнение не имеет LED и оснащено фиксируемой тестовой кнопкой. Перед применением в цепях управления или коммутации сигналов необходимо проверить нагрузку, колодку и схему подключения; совпадение части маркировки не подтверждает взаимозаменяемость.",
    "price_source": "erp:quote",
    "meta_description": "Check RXM4GB1BD coil voltage, contact configuration and selection notes. Request a quotation with your socket reference, quantity and load requirements.",
    "meta_description_ru": "Подбор реле RXM4GB1BD: катушка 24 В DC, четыре переключающих контакта, без LED. Для запроса укажите количество, тип колодки и параметры нагрузки.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "servo",
    "faq": [
      {
        "a": "It identifies the intended motor variant; it does not by itself prove the offered unit's condition or compatibility.",
        "q": "What does the complete code help establish?"
      },
      {
        "a": "Yes. The gearhead and motor must be identified separately when assessing an assembly.",
        "q": "Should I send the gearhead code too?"
      },
      {
        "a": "No. Obtain measured package dimensions and shipping weight.",
        "q": "Can I use the frame dimension as a shipping dimension?"
      },
      {
        "a": "No. The manufacturer marks this model as discontinued.",
        "q": "Is current production confirmed?"
      },
      {
        "a": "Ask for actual unit identification, configuration, condition and any application-specific documents you require.",
        "q": "What evidence should I request before ordering?"
      },
      {
        "a": "Visit [Fouwell](https://www.fouwell.com/) and submit the full model, quantity, destination and motor/gearhead photos.",
        "q": "How do I start an inquiry?"
      }
    ],
    "spec": "Panasonic M9MZ90G4YGA, Shin-G three-phase pinion shaft motor, 90 W, 90 mm square, leadwire, IP20; 200 V at 50/60 Hz or 220/230 V at 60 Hz.",
    "brand": "Panasonic",
    "model": "M9MZ90G4YGA",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/panasonic-m9mz90g4yga/9361.jpg",
    "series": "",
    "status": "instock",
    "overview": "Panasonic M9MZ90G4YGA is a three-phase AC motor for assessment against an existing machine configuration. This page helps maintenance buyers organize the electrical, mounting and gearhead information needed for an inquiry. Do not approve a replacement from the model name alone; compare the actual unit and its applicable documentation.",
    "sell_price": 120.23,
    "overview_ru": "Panasonic M9MZ90G4YGA — трёхфазный электродвигатель, который следует подбирать с учётом существующего привода машины. Для оценки замены нужны не только обозначение и мощность, но и данные питания, монтажный чертёж и код редуктора. Эта страница помогает подготовить технический запрос; окончательную совместимость необходимо проверить по документации и фактически предлагаемому изделию до оформления заказа.",
    "price_source": "erp:quote",
    "meta_description": "Check the exact motor code, supply conditions and gearhead interface before requesting a replacement quote.",
    "meta_description_ru": "Перед заказом сверьте полный код двигателя, параметры питания и сопряжение с редуктором. Подготовьте фото шильдиков и монтажный чертёж.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "controllers",
    "faq": [
      {
        "a": "WECON LX5S-1412MR-A identifies the A-suffix relay-output PLC addressed on this page.",
        "q": "What does the full model identify?"
      },
      {
        "a": "No. Do not confuse A with AN when reviewing communication requirements.",
        "q": "Is this the Ethernet version?"
      },
      {
        "a": "Do not select it on that basis; the MR model has no high-speed pulse outputs.",
        "q": "Is the relay version suitable for transistor pulse-output tasks?"
      },
      {
        "a": "That requires an electrical, software and mechanical comparison. No direct replacement is confirmed here.",
        "q": "Can another PLC be replaced without changes?"
      },
      {
        "a": "No. Confirm availability, condition, accessories, delivery and warranty with the quotation.",
        "q": "Are supply and warranty terms already fixed?"
      },
      {
        "a": "Visit [Fouwell](https://www.fouwell.com/) and send the full model, quantity, destination and supporting selection documents.",
        "q": "How do I request a quotation?"
      }
    ],
    "spec": "LX5S PLC with 14 inputs, 12 relay outputs and AC 220V rated supply; no built-in Ethernet or high-speed pulse outputs.",
    "brand": "WECON",
    "model": "LX5S-1412MR-A",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/wecon-lx5s-1412mr-a/9373.jpg",
    "series": "",
    "status": "instock",
    "overview": "WECON LX5S-1412MR-A is a programmable logic controller for buyers evaluating a relay-output control configuration. Use the complete model number to check the proposed controller against your equipment documentation. Selection depends on power, wiring, loads, program and communication requirements; it is not established by a similar model name alone.",
    "overview_ru": "WECON LX5S-1412MR-A — программируемый логический контроллер для оценки задач управления с релейными выходами. При закупке важно сохранить полное обозначение, включая суффикс A. Для подбора или замены сравните питание, электрическую схему, нагрузки, программу и требования к связи. Совпадение количества каналов само по себе не подтверждает совместимость с установленным оборудованием.",
    "meta_description": "Check WECON LX5S-1412MR-A specifications: relay outputs, AC 220V supply and no built-in Ethernet. Send your wiring and application requirements for selection review.",
    "meta_description_ru": "ПЛК WECON LX5S-1412MR-A: 14 входов, 12 релейных выходов, питание 220 В AC. Проверьте исполнение, нагрузку и связь перед заказом."
  },
  {
    "cat": "controllers",
    "faq": [
      {
        "a": "It is a META MEC AC magnetic contactor, not a PLC or communication module.",
        "q": "What is LS Electric GMC-32?"
      },
      {
        "a": "Include both the main-circuit voltage and the operating-coil voltage, clearly identified, plus the coil frequency.",
        "q": "Which voltage should I include in an inquiry?"
      },
      {
        "a": "No. Check the actual marking, terminal arrangement and order number.",
        "q": "Can the catalog auxiliary layout be assumed for my unit?"
      },
      {
        "a": "No. Coil supply, utilization category, contacts, mounting and protection coordination also require review.",
        "q": "Can I order an alternative by current rating alone?"
      },
      {
        "a": "Start at the [Fouwell homepage](https://www.fouwell.com/) and send the nameplate, coil details, application requirements and quantity.",
        "q": "How do I request a quotation?"
      }
    ],
    "spec": "LS Electric GMC-32 META MEC AC magnetic contactor; catalog three-pole configuration. Confirm coil voltage, frequency and auxiliary contacts for the offered unit.",
    "brand": "LS Electric",
    "model": "GMC-32",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/ls-electric-gmc-32/9385.jpg",
    "series": "",
    "status": "instock",
    "overview": "The LS Electric GMC-32 is a META MEC AC magnetic contactor for electrical switching and motor-control selection. It is not a PLC. For maintenance or replacement procurement, match the actual coil voltage, frequency, poles, auxiliary contacts and mounting arrangement before ordering; the basic model name does not define every configuration.",
    "sell_price": 11.22,
    "overview_ru": "LS Electric GMC-32 — электромагнитный контактор серии META MEC, а не программируемый контроллер. Его рассматривают для коммутации электрических цепей и подбора аппаратов управления двигателем. При закупке для ремонта необходимо сверить напряжение и частоту катушки, число полюсов, вспомогательные контакты и монтаж: одного обозначения модели недостаточно для подтверждения взаимозаменяемости конкретных исполнений.",
    "price_source": "erp:quote",
    "compatibility": [
      {
        "from": "GMC-32",
        "note": "官方 Meta-MEC／Metasol 比较表将 GMC-32／GMC-40 组的安装兼容性标为需使用支架；不能据此认定任意 Metasol 型号电气等效或直接替换，具体替代订货号仍待确认（S03）。"
      }
    ],
    "meta_description": "Identify the LS Electric GMC-32 contactor and check coil voltage, frequency, contact layout and mounting before ordering. Send your nameplate for review.",
    "meta_description_ru": "Подбор контактора LS Electric GMC-32: проверьте напряжение и частоту катушки, контакты и монтаж. Отправьте фото шильдика для согласования исполнения.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "sensors",
    "faq": [
      {
        "a": "It is a Toho digital PID temperature controller configuration within the TTM-210 family.",
        "q": "What is TTM-214-PR-M-L?"
      },
      {
        "a": "No. These are separate circuits; confirm the supply option and physical nameplate before wiring.",
        "q": "Is the SSR drive voltage the supply voltage?"
      },
      {
        "a": "Provide the installed sensor type, wiring and operating range so input suitability can be checked.",
        "q": "Which sensor should I specify?"
      },
      {
        "a": "No. Supply, outputs, terminals, communication and settings also require comparison.",
        "q": "Is a matching panel face enough for replacement?"
      },
      {
        "a": "None is promised here; request current price, condition, availability, delivery and warranty terms.",
        "q": "What commercial information is confirmed?"
      },
      {
        "a": "Visit [Fouwell](https://www.fouwell.com/) and send the complete model, quantity, nameplate and application details.",
        "q": "How do I request a quotation?"
      }
    ],
    "spec": "TTM-210-family PID temperature controller; 48 x 48 mm panel, SSR drive and relay outputs, RS-485, and suffix L for 24 VAC/DC supply.",
    "brand": "Toho Electronics",
    "model": "TTM-214-PR-M-L",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/toho-electronics-ttm-214-pr-m-l/9391.jpg",
    "series": "",
    "status": "instock",
    "overview": "The Toho Electronics TTM-214-PR-M-L is a digital PID temperature controller for panel temperature-control applications. Use the complete model code to review supply, output and communication options. For replacement projects, compare the existing nameplate, sensor, wiring and panel requirements before deciding whether this configuration is suitable.",
    "sell_price": 339.53,
    "overview_ru": "Toho Electronics TTM-214-PR-M-L — цифровой ПИД-регулятор для оценки применимости в контуре регулирования температуры с панельным монтажом. При подборе важно сохранить полный код исполнения и сопоставить питание, датчик, выходные цепи и интерфейс связи. Для замены установленного прибора нужны фото шильдика, схема подключения и требования процесса; одинаковая лицевая панель не подтверждает взаимозаменяемость.",
    "price_source": "erp:quote",
    "meta_description": "Compare the TTM-214-PR-M-L model code, supply option, outputs and panel requirements. Send your label and wiring details for a configuration review.",
    "meta_description_ru": "Подбор Toho TTM-214-PR-M-L: проверьте питание, выходы, интерфейс и монтаж. Отправьте фото шильдика и схему подключения для проверки конфигурации.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "controllers",
    "faq": [
      {
        "a": "It receives analog input signals and converts them into data for a suitable PLC system.",
        "q": "What does LX3V-4AD do?"
      },
      {
        "a": "No. It identifies an expansion module that requires an appropriate main unit.",
        "q": "Does the model name identify a standalone CPU?"
      },
      {
        "a": "Verify its electrical range, source-power arrangement, terminal connections and channel settings against the manufacturer's instructions.",
        "q": "What should I check before connecting a signal?"
      },
      {
        "a": "Do not assume so. Review the hardware version, input configuration and data scaling before reuse.",
        "q": "Can I retain the existing program unchanged?"
      },
      {
        "a": "No. Confirm availability, condition, delivery and other commercial terms in the quotation.",
        "q": "Are stock and delivery guaranteed by this page?"
      },
      {
        "a": "Visit [Fouwell](https://www.fouwell.com/) and submit LX3V-4AD, quantity, destination, CPU model and any replacement-version requirements.",
        "q": "How do I request a quote?"
      }
    ],
    "spec": "WECON LX3V-4AD four-channel analog input expansion module for LX3V systems; verify the CPU, wiring, channel settings and hardware version.",
    "brand": "WECON",
    "model": "LX3V-4AD",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/wecon-lx3v-lx3v-4ad/9397.jpg",
    "series": "LX3V",
    "status": "instock",
    "overview": "The WECON LX3V-4AD is an analog input expansion module for a suitable LX3V PLC system. It receives external analog signals for use in the controller program. Before selecting a unit for integration or replacement, verify the main-unit model, signal requirements, terminal connections and hardware version.",
    "sell_price": 156.64,
    "overview_ru": "WECON LX3V-4AD предназначен для приёма аналоговых сигналов в совместимой системе ПЛК LX3V. Это модуль расширения, а не отдельный контроллер. При подборе для нового проекта или замены сначала уточните модель основного блока, параметры сигналов, схему подключения и аппаратную версию. Совпадение обозначения само по себе не подтверждает возможность переноса настроек без проверки.",
    "price_source": "erp:reference",
    "meta_description": "Explore the WECON LX3V-4AD analog input module. Check channel configuration, PLC compatibility and documentation before requesting a quote.",
    "meta_description_ru": "Модуль WECON LX3V-4AD: аналоговый ввод для ПЛК. Проверьте конфигурацию каналов, совместимость и документацию перед запросом предложения.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "drives",
    "faq": [
      {
        "a": "It is the part-number reference associated with VLT2815PT4B20STR1DBF12A00C0 in the supplied product information and cross-checked product list.",
        "q": "What is Danfoss 178B2742?"
      },
      {
        "a": "A 1.5 kW power class and three-phase 380-480 V AC supply, with an IP20 enclosure.",
        "q": "What electrical configuration is specified?"
      },
      {
        "a": "No. Include the full suffix and part number, and compare the actual unit label.",
        "q": "Is a shorter VLT2815 description enough for ordering?"
      },
      {
        "a": "Not from the model alone. Supply motor data, interface requirements, wiring information and the existing drive label for assessment.",
        "q": "Can you guarantee compatibility with my machine?"
      },
      {
        "a": "Confirm condition, photographs, inspection or test evidence, availability, shipping terms and warranty before purchase.",
        "q": "What should I confirm about an offered unit?"
      },
      {
        "a": "Go to [Fouwell's website](https://www.fouwell.com/) and submit the full model, 178B2742, quantity and delivery destination.",
        "q": "How do I request a quote from Fouwell?"
      }
    ],
    "spec": "Danfoss VLT 2800 frequency converter, VLT2815PT4B20STR1DBF12A00C0, part number 178B2742; 1.5 kW, three-phase 380-480 V AC, IP20.",
    "brand": "Danfoss",
    "model": "VLT2815PT4B20STR1DBF12A00C0",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/danfoss-vlt2815pt4b20str1dbf12a00c0/9343.jpg",
    "series": "",
    "status": "instock",
    "overview": "The Danfoss VLT2815PT4B20STR1DBF12A00C0 is a VLT 2800 frequency converter, identified by part number 178B2742. Its specified configuration is 1.5 kW, three-phase 380-480 V AC, IP20. Buyers evaluating a spare should compare the complete type code, motor requirements and control interfaces before selecting an offered unit.",
    "sell_price": 256.49,
    "overview_ru": "Danfoss VLT2815PT4B20STR1DBF12A00C0 — преобразователь частоты серии VLT 2800 с артикулом 178B2742 для управления электродвигателем. Заявленное исполнение: 1,5 кВт, трёхфазное питание 380–480 В переменного тока и защита IP20. При подборе запасного привода сравнивайте полный код, данные двигателя и интерфейсы управления; совпадения мощности недостаточно для подтверждения замены на конкретной машине.",
    "price_source": "erp:quote",
    "compatibility": [
      {
        "from": "VLT2815PT4B20STR1DBF12A00C0",
        "note": "官方将 VLT Midi Drive FC 280 列为 VLT 2800 系列后继产品，但未核定本完整型号的直接替代订货号。官方同时提示特殊配置未必可转换、DeviceNet 选件不能直接对应 FC 280、原系列附件不能默认沿用；须进行工程选型。S04"
      }
    ],
    "meta_description": "Identify Danfoss 178B2742, VLT2815PT4B20STR1DBF12A00C0: 1.5 kW, 3 x 380-480 V, IP20. Review selection checks and request a quote.",
    "meta_description_ru": "Danfoss VLT2815PT4B20STR1DBF12A00C0, артикул 178B2742: 1,5 кВт, 3 × 380–480 В, IP20. Проверьте исполнение перед заказом.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "drives",
    "faq": [
      {
        "a": "Yes. It is an SMC-3 smart motor controller for three-phase motor starting.",
        "q": "Is 150-C30NBR a soft starter?"
      },
      {
        "a": "It identifies a 24 V AC/DC control supply, not the main motor supply.",
        "q": "What does the control-voltage specification mean?"
      },
      {
        "a": "This product is identified as a soft starter; do not select it as a continuous variable-speed drive.",
        "q": "Is it a variable-frequency drive?"
      },
      {
        "a": "Provide both unit labels, motor data, wiring, control supply and starting-duty information. A direct replacement has not been established here.",
        "q": "What is needed to assess a replacement?"
      },
      {
        "a": "Use the inquiry entry on the [Fouwell website](https://www.fouwell.com/) and include the complete part number and quantity.",
        "q": "How do I send Fouwell an inquiry?"
      }
    ],
    "spec": "SMC-3 open-type three-phase soft starter, 30 A, 24 V AC/DC control, with internal bypass and integrated motor overload protection.",
    "brand": "Allen-Bradley",
    "model": "150-C30NBR",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/allen-bradley-150-c30nbr/9488.jpg",
    "series": "",
    "status": "instock",
    "overview": "The Allen-Bradley 150-C30NBR is an SMC-3 soft starter for three-phase motor starting. This open-type controller uses 24 V AC/DC control power and includes internal bypass and motor overload protection. Buyers should verify the motor connection, supply voltage and starting duty before selecting it for a new installation or replacement.",
    "sell_price": 304.58,
    "overview_ru": "Allen-Bradley 150-C30NBR — устройство плавного пуска серии SMC-3 для трёхфазных электродвигателей. Открытое исполнение, питание управления 24 В AC/DC, встроенный байпас и защита от перегрузки определяют основные проверки при подборе. Для закупки или замены необходимо сопоставить данные двигателя, схему подключения, напряжение сети и режим пусков с документацией производителя.",
    "price_source": "erp:quote",
    "meta_description": "Compare 150-C30NBR specifications, 30A rating and 24V AC/DC control. Check motor connection, supply voltage and starting duty before requesting a quote.",
    "meta_description_ru": "Параметры Allen-Bradley 150-C30NBR SMC-3: 30 А, управление 24 В AC/DC. Проверьте схему подключения двигателя и режим пуска перед запросом цены.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "controllers",
    "faq": [
      {
        "a": "It supports an identification and procurement inquiry for the supplied reference Siemens 6ED1052-1CC01-0BA0.",
        "q": "What is this page for?"
      },
      {
        "a": "No. These require documentation matching the exact identified unit.",
        "q": "Are voltage and I/O counts confirmed?"
      },
      {
        "a": "No. Different order numbers must be checked separately.",
        "q": "Can I use specifications from a similar order number?"
      },
      {
        "a": "Send the old unit's label, wiring details, program requirements and installation constraints.",
        "q": "What should I send for replacement assessment?"
      },
      {
        "a": "No. Confirm condition, availability, price, delivery and warranty terms in the quotation.",
        "q": "Does this page confirm stock or warranty?"
      },
      {
        "a": "Visit [Fouwell](https://www.fouwell.com/) and provide the complete reference, nameplate photographs, quantity and destination.",
        "q": "How do I request a quotation?"
      }
    ],
    "spec": "Requested Siemens PLC CPU / integrated controller, code 6ED1052-1CC01-0BA0; exact identity and electrical specifications require confirmation.",
    "brand": "Siemens",
    "model": "6ED1052-1CC01-0BA0",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/siemens-6ed1052-1cc01-0ba0/9463.jpg",
    "series": "",
    "status": "instock",
    "overview": "Siemens 6ED1052-1CC01-0BA0 is the reference supplied for a PLC CPU / integrated controller inquiry. Exact product identity and specifications require confirmation. For procurement or replacement assessment, send a clear nameplate photograph, the original order reference and your electrical requirements before selecting a unit or accepting an alternative.",
    "overview_ru": "Обозначение Siemens 6ED1052-1CC01-0BA0 указано в запросе на CPU ПЛК или контроллер со встроенными функциями. Точное исполнение и характеристики пока не подтверждены. Перед закупкой или согласованием замены необходимо сверить полный артикул по шильдику, подготовить исходную документацию, требования к подключению и количество. Данные похожих модификаций нельзя автоматически переносить на этот запрос.",
    "meta_description": "Request Siemens 6ED1052-1CC01-0BA0 identification review. Send nameplate photos, electrical requirements and quantity before selecting a replacement.",
    "meta_description_ru": "Проверка обозначения Siemens 6ED1052-1CC01-0BA0 перед закупкой. Подготовьте фото шильдика, требования к подключению и количество."
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "Match the complete model and suffix on the offered unit against your requirement.",
        "q": "What is the main identification check?"
      },
      {
        "a": "No. It is identified as a protection relay.",
        "q": "Can it be treated as a circuit breaker?"
      },
      {
        "a": "Published regional documents give different current ranges.",
        "q": "Why is version confirmation important?"
      },
      {
        "a": "No. Compare the electrical, protection, connection and installation requirements first.",
        "q": "Is a drop-in replacement guaranteed?"
      },
      {
        "a": "The exact reference, supplied condition, quantity, documentation, delivery and warranty terms.",
        "q": "What should a quotation specify?"
      },
      {
        "a": "Submit your full reference and selection information through [Fouwell](https://www.fouwell.com/).",
        "q": "How do I request a quotation?"
      }
    ],
    "spec": "EOCR digital motor protection relay with window connection; confirm the supplied version and required protection settings before ordering.",
    "brand": "Schneider Electric",
    "model": "3DM2-WRDUWZ",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/schneider-electric-3dm2-wrduwz/9477.jpg",
    "series": "",
    "status": "instock",
    "overview": "The 3DM2-WRDUWZ is a Schneider Electric EOCR protection relay for motor protection. It is not a motor circuit breaker. For replacement or new selection, compare the complete reference, control supply, connection arrangement and version-specific protection settings before approving a unit for your application.",
    "sell_price": 540,
    "overview_ru": "При закупке Schneider Electric 3DM2-WRDUWZ важно сначала определить роль устройства: это реле защиты двигателя EOCR, а не автоматический выключатель. Для подбора нового устройства или замены нужны полная маркировка, параметры питания цепи управления и требования к защите. Диапазон тока следует сверять по документации именно предлагаемого исполнения, а не по общему названию серии.",
    "price_source": "erp:reference",
    "meta_description": "Review Schneider Electric 3DM2-WRDUWZ identification, control supply and protection-setting requirements. Send nameplate details for selection and quotation.",
    "meta_description_ru": "Подбор 3DM2-WRDUWZ: сверка полного обозначения, питания цепи управления и версии документации. Для запроса цены подготовьте фото шильдика и данные двигателя.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "hmi",
    "faq": [
      {
        "a": "The requested WECON PI3102ig‑C (WIFI) industrial HMI configuration.",
        "q": "What does this page identify?"
      },
      {
        "a": "No. Check the complete configuration, mounting drawing, controller connection and project requirements.",
        "q": "Is screen size alone enough for selection?"
      },
      {
        "a": "Ask the supplier to confirm the relationship to the requested WIFI designation and the offered hardware revision.",
        "q": "Can the current PI3102ig-C(W) naming be used for procurement?"
      },
      {
        "a": "No direct replacement is verified. Compare electrical, mechanical, software and service requirements first.",
        "q": "Can I replace a different HMI directly?"
      },
      {
        "a": "A readable nameplate, connectors and installation area help establish the configuration and fit-check requirements.",
        "q": "What photos are useful?"
      },
      {
        "a": "Visit [Fouwell's website](https://www.fouwell.com/) and provide the complete model, quantity, destination and application details.",
        "q": "How do I request a quotation?"
      }
    ],
    "spec": "Industrial resistive touchscreen HMI with Ethernet and serial interface options; confirm hardware revision and Wi-Fi configuration.",
    "brand": "WECON",
    "model": "PI3102ig‑C (WIFI)",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/wecon-pi3102igc-wifi/9509.jpg",
    "series": "",
    "status": "instock",
    "overview": "The WECON PI3102ig‑C (WIFI) is an industrial touchscreen HMI for operator-interface projects. Its product family provides resistive touch, Ethernet and serial communication options. For a replacement or new installation, confirm the exact wireless version, controller driver, project compatibility and cabinet fit before placing an order.",
    "sell_price": 176.39,
    "overview_ru": "WECON PI3102ig‑C (WIFI) — промышленная сенсорная панель оператора для проектов автоматизации. При подборе важны не только дисплей и разъёмы, но и точное исполнение, драйвер контроллера, исходный проект и монтажные условия. Документация семейства описывает резистивный ввод, Ethernet и последовательные интерфейсы; совместимость конкретной поставки следует проверить до оформления заказа.",
    "price_source": "erp:manual",
    "meta_description": "Explore the WECON PI3102ig‑C (WIFI) HMI. Review interfaces, mounting requirements and variant identification before requesting a quote.",
    "meta_description_ru": "Подбор WECON PI3102ig‑C (WIFI): интерфейсы, монтаж и проверка исполнения. Отправьте фото шильдика и данные контроллера для согласования.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "controllers",
    "faq": [
      {
        "a": "It is a WECON HMI touch panel; the manufacturer styles the base model PI3070ig.",
        "q": "What is PI3070IG?"
      },
      {
        "a": "Compare the complete suffix, mounting dimensions, connections, controller protocol and project migration requirements.",
        "q": "What matters most for a replacement?"
      },
      {
        "a": "The checked official specifications say they cannot be used simultaneously.",
        "q": "Can USB Host and Client operate together?"
      },
      {
        "a": "No such equivalence should be assumed. Confirm the required functions against the proposed configuration.",
        "q": "Does the base model provide every -C cloud function?"
      },
      {
        "a": "Visit [Fouwell](https://www.fouwell.com/) and send the nameplate, quantity, destination and technical requirements.",
        "q": "How do I request a quotation?"
      }
    ],
    "spec": "7-inch resistive HMI, 800 x 480 pixels, 128 MB Flash / 128 MB RAM; rated 24V DC, 12–28V DC input.",
    "brand": "WECON",
    "model": "PI3070IG",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/wecon-pi3070ig/9337.jpg",
    "series": "",
    "status": "instock",
    "overview": "The WECON PI3070IG is a 7-inch HMI operator panel for evaluating equipment-interface requirements. Its selection starts with the exact model suffix, connected controller and existing project. Check panel fit, supply conditions and communication compatibility before ordering; do not assume that wireless or cloud-data functions are included in the base model.",
    "sell_price": 143,
    "overview_ru": "WECON PI3070IG — сенсорная панель оператора для оценки задач визуализации и управления интерфейсом оборудования. При подборе важны полная маркировка, подключаемый контроллер и исходный проект. Перед заказом проверьте монтажный вырез, питание и протокол обмена. Наличие беспроводной связи и облачных функций нельзя определять только по названию семейства: требуется проверка конкретного исполнения.",
    "price_source": "erp:manual",
    "meta_description": "Review WECON PI3070IG HMI specifications, panel fit and suffix differences. Send your nameplate and project requirements to request a quote.",
    "meta_description_ru": "Параметры WECON PI3070IG, проверка монтажа и исполнения. Отправьте фото шильдика и требования проекта для подбора и запроса цены.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "hmi",
    "faq": [
      {
        "a": "Record the full MT6071iP model and hardware revision from the actual unit.",
        "q": "What should I identify first?"
      },
      {
        "a": "The reviewed model specifications list Ethernet as N/A. Do not assume another iP model's ports apply.",
        "q": "Does this model have Ethernet?"
      },
      {
        "a": "Reuse requires review of the project, software version, controller settings and access permissions; it is not guaranteed by model identity.",
        "q": "Can an existing project be reused?"
      },
      {
        "a": "This is unverified. Define the application and require written confirmation of the delivered files and tests.",
        "q": "Is a preloaded machine application included?"
      },
      {
        "a": "Condition, availability, price, delivery, warranty and any programming service scope must be agreed for the actual offer.",
        "q": "What commercial details need confirmation?"
      },
      {
        "a": "Visit [Fouwell's website](https://www.fouwell.com/) and provide MT6071iP, quantity, destination, label photos and application requirements.",
        "q": "How do I request a quote from Fouwell?"
      }
    ],
    "spec": "Weintek MT6071iP HMI with a 7-inch 800 x 480 display and serial interfaces; verify hardware revision and application-project requirements.",
    "brand": "Weintek",
    "model": "MT6071iP",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/weintek-ip-series-mt6071ip/9508.jpg",
    "series": "iP Series",
    "status": "instock",
    "overview": "The Weintek MT6071iP is an iP-series human-machine interface for operator-display tasks. It is a candidate for projects needing a touch interface and a supported serial controller connection. Before ordering, verify the hardware revision, installation requirements and application project; a matching model name alone does not establish machine compatibility.",
    "sell_price": 72.14,
    "overview_ru": "Weintek MT6071iP — панель оператора серии iP для задач визуализации и взаимодействия с системой управления. При подборе необходимо проверить поддерживаемое соединение с контроллером, монтаж и аппаратную версию. Для замены установленной панели также нужны сведения о проекте: совпадение модели само по себе не подтверждает совместимость с конкретным станком или машиной.",
    "price_source": "erp:quote",
    "meta_description": "Review the Weintek MT6071iP HMI: display, serial interfaces and panel cutout. Confirm hardware revision and application project before ordering.",
    "meta_description_ru": "Подбор Weintek MT6071iP: характеристики экрана, интерфейсы и монтаж. Перед заказом согласуйте аппаратную версию и проект.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "drives",
    "faq": [
      {
        "a": "Record FR-F840-11K-1 in full and attach the installed equipment nameplate.",
        "q": "What should I identify first?"
      },
      {
        "a": "No. Mechanical, electrical and control compatibility need a project-specific review.",
        "q": "Does this page establish a drop-in replacement?"
      },
      {
        "a": "Provide the full nameplate, operating duty and relevant load information.",
        "q": "Which motor details are useful?"
      },
      {
        "a": "No. Request batch-specific documents and photographs.",
        "q": "Can the listed information confirm the supplied unit's origin or condition?"
      },
      {
        "a": "Visit [https://www.fouwell.com/](https://www.fouwell.com/) and submit the complete model and purchasing requirements.",
        "q": "How do I request a quotation from Fouwell?"
      }
    ],
    "spec": "FR-F800 variable frequency drive; verify the complete suffix, motor requirements and selected duty before ordering.",
    "brand": "Mitsubishi Electric",
    "model": "FR-F840-11K-1",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/mitsubishi-electric-fr-f800-fr-f840-11k-1/9886.jpg",
    "series": "FR-F800",
    "status": "instock",
    "overview": "The Mitsubishi Electric FR-F840-11K-1 is a variable frequency drive in the FR-F800 series. This page helps buyers prepare an exact-model inquiry and a selection review. For a proposed installation or replacement, provide motor and drive nameplates, operating duty and control requirements before accepting a configuration.",
    "sell_price": 416.79,
    "overview_ru": "FR-F840-11K-1 — преобразователь частоты Mitsubishi Electric серии FR-F800. При закупке важно сохранить полный индекс модели и согласовать условия применения. Для проверки нового привода или замены подготовьте фотографии шильдиков двигателя и установленного преобразователя, описание нагрузки и требования системы управления. Совпадение мощности само по себе не подтверждает совместимость оборудования.",
    "price_source": "erp:quote",
    "meta_description": "Review Mitsubishi Electric FR-F840-11K-1 specifications, duty selection and procurement checks. Send the full model and motor details for an inquiry.",
    "meta_description_ru": "Проверьте модель FR-F840-11K-1, режим нагрузки и данные двигателя перед заказом. Отправьте шильдик и требования к поставке для согласования.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "drives",
    "faq": [
      {
        "a": "No. It is the Smart Line Module on the power-supply side of a SINAMICS S120 system.",
        "q": "Is this a complete motor drive?"
      },
      {
        "a": "DC-link current at 600 V DC. At 540 V DC, the datasheet lists 30 A.",
        "q": "What does the 27 A rating describe?"
      },
      {
        "a": "No. It follows the mean rectified line voltage; the detailed datasheet states approximately 1.35 times line voltage.",
        "q": "Is its DC-link voltage fixed?"
      },
      {
        "a": "No. Match the complete order number and verify the hardware version, interfaces and system configuration.",
        "q": "Can I select a replacement using only 16 kW?"
      },
      {
        "a": "No. The offered unit’s condition, accessories, quantity, delivery and warranty must be confirmed in a quotation.",
        "q": "Are availability and condition guaranteed by this page?"
      },
      {
        "a": "Visit [Fouwell](https://www.fouwell.com/) and provide 6SL3130-6TE21-6AA4, quantity, nameplate information and delivery destination.",
        "q": "How do I request a quotation?"
      }
    ],
    "spec": "SINAMICS S120 Booksize Smart Line Module, 16 kW rated infeed and regeneration, 380–480 V three-phase input, 27 A at 600 V DC, internal air cooling.",
    "brand": "Siemens",
    "model": "6SL3130-6TE21-6AA4",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/siemens-sinamics-s120-6sl3130-6te21-6aa4/9277.jpg",
    "series": "SINAMICS S120",
    "status": "instock",
    "overview": "The Siemens 6SL3130-6TE21-6AA4 is a SINAMICS S120 Smart Line Module for the power-supply side of a drive system. It is intended for configuration-based selection, not standalone motor operation. Start with the complete order number, then check the electrical operating conditions and existing system before requesting a quotation.",
    "sell_price": 1371.27,
    "overview_ru": "Siemens 6SL3130-6TE21-6AA4 — модуль питания Smart Line Module серии SINAMICS S120 в исполнении Booksize. Он предназначен для включения в приводную систему, а не для самостоятельного управления двигателем. При подборе необходимо сверить полный артикул, версию оборудования, параметры сети и состав системы. Для закупки подготовьте данные шильдика и требуемое количество.",
    "price_source": "erp:reference",
    "meta_description": "Review Siemens 6SL3130-6TE21-6AA4 specifications, DC-link current conditions and replacement checks. Request a configuration-specific quotation from Fouwell.",
    "meta_description_ru": "Siemens 6SL3130-6TE21-6AA4: характеристики Smart Line Module, условия тока звена DC и проверка замены. Запросите предложение с учетом конфигурации системы.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "drives",
    "faq": [
      {
        "a": "It is a Mitsubishi Electric FREQROL-A800 general-purpose inverter with a three-phase 400 V class configuration.",
        "q": "What is FR-A840-5.5K-1?"
      },
      {
        "a": "No. Check motor current, duty and the manufacturer's motor-capacity conditions, as well as the installation requirements.",
        "q": "Can I select it from motor kW alone?"
      },
      {
        "a": "No. Compare the required protocol, wiring, settings and any installed options with the applicable documentation.",
        "q": "Does RS-485 identification confirm my complete control configuration?"
      },
      {
        "a": "No direct replacement relationship has been verified for your equipment. Submit the existing drive and system information for comparison.",
        "q": "Is it a confirmed drop-in replacement?"
      },
      {
        "a": "Confirm the full configuration, offered condition, included accessories, quantity, availability, delivery and warranty terms.",
        "q": "What should be confirmed before ordering?"
      },
      {
        "a": "Visit [Fouwell's website](https://www.fouwell.com/) and provide FR-A840-5.5K-1, quantity, motor details and delivery destination.",
        "q": "How do I enquire with Fouwell?"
      }
    ],
    "spec": "FREQROL-A800 general-purpose inverter, three-phase 400 V class, 5.5 kW at ND duty; manufacturer motor conditions apply.",
    "brand": "Mitsubishi Electric",
    "model": "FR-A840-5.5K-1",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/mitsubishi-electric-fr-a840-5-5k-1/9880.jpg",
    "series": "",
    "status": "instock",
    "overview": "The Mitsubishi Electric FR-A840-5.5K-1 is a FREQROL-A800 general-purpose inverter for evaluating motor variable-speed drive requirements. Its three-phase 400 V class configuration and 5.5 kW ND motor-capacity designation help identify the product. Match the motor, load duty, supply and control requirements before confirming suitability for a new installation or replacement.",
    "sell_price": 320.61,
    "overview_ru": "Mitsubishi Electric FR-A840-5.5K-1 — преобразователь частоты общего назначения серии FREQROL-A800, трёхфазного класса 400 В. Значение 5,5 кВт относится к допустимой мощности двигателя в режиме ND при условиях изготовителя. Для подбора привода или оценки замены необходимо сопоставить ток двигателя, характер нагрузки, питание и требования системы управления, а не только обозначение мощности.",
    "price_source": "erp:quote",
    "meta_description": "Review Mitsubishi Electric FR-A840-5.5K-1: 400 V class, 5.5 kW and 12 A at ND duty. Check motor current, supply and interface requirements before requesting a quote.",
    "meta_description_ru": "Mitsubishi Electric FR-A840-5.5K-1: класс 400 В, мощность двигателя 5,5 кВт в режиме ND. Проверьте ток двигателя, нагрузку и интерфейсы перед заказом.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "drives",
    "faq": [
      {
        "a": "Compare the complete drive reference and the motor nameplate, rather than a shortened product description.",
        "q": "What should I compare first?"
      },
      {
        "a": "Input and output values describe different quantities, and output ratings must retain their stated voltage and switching-frequency conditions.",
        "q": "Why do current values need operating conditions?"
      },
      {
        "a": "No direct interchangeability is established. Have the installation and configuration reviewed.",
        "q": "Can a similar model be used without further checks?"
      },
      {
        "a": "Request actual unit identification, clear photographs, included-accessory details and applicable test information.",
        "q": "What evidence should accompany an offer?"
      },
      {
        "a": "No. Availability, condition, delivery and warranty terms must be confirmed in the quotation.",
        "q": "Does a product page prove availability?"
      },
      {
        "a": "Use the enquiry entry on [Fouwell's website](https://www.fouwell.com/) and provide the full reference, quantity and application details.",
        "q": "How do I start an enquiry?"
      }
    ],
    "spec": "Altivar 71 variable speed drive, 18.5 kW / 25 hp at three-phase 380–480 V.",
    "brand": "Schneider Electric",
    "model": "ATV71HD18N4",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/schneider-electric-altivar-71-atv71hd18n4/9271.jpg",
    "series": "Altivar 71",
    "status": "instock",
    "overview": "Schneider Electric ATV71HD18N4 is an Altivar 71 variable speed drive for industrial motor control. This page helps buyers identify the exact reference and prepare a selection or replacement enquiry. Suitability depends on the motor, supply, load duty and installed configuration; matching the power rating alone is not enough.",
    "sell_price": 609.16,
    "overview_ru": "Schneider Electric ATV71HD18N4 — преобразователь частоты серии Altivar 71 для управления промышленными электродвигателями. При закупке важны полная маркировка, данные двигателя и конфигурация оборудования. Страница помогает подготовить технический запрос, но не подтверждает взаимозаменяемость по одной мощности. Для замены необходимо отдельно проверить питание, нагрузку, подключение, установленные опции и настройки существующей системы управления.",
    "price_source": "erp:quote",
    "meta_description": "Review Schneider Electric ATV71HD18N4 specifications and selection checks. Send motor data and the complete drive reference to Fouwell for an enquiry.",
    "meta_description_ru": "Подбор Schneider Electric ATV71HD18N4: характеристики, проверка двигателя и комплектации. Отправьте Fouwell полную маркировку и данные применения.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "sensors",
    "faq": [
      {
        "a": "It is identified as a POSITAL absolute rotary encoder.",
        "q": "What is OCD-DPC1B-0012-C100-H3P?"
      },
      {
        "a": "No. Obtain the exact-model manufacturer datasheet and wiring instructions before installation.",
        "q": "Does this page provide installation ratings?"
      },
      {
        "a": "They have not been confirmed. Request a model-specific mechanical drawing and compare it with the equipment.",
        "q": "Are shaft and flange dimensions available here?"
      },
      {
        "a": "Not necessarily. No direct substitute has been verified; electrical and mechanical compatibility need review.",
        "q": "Is a similar model a direct replacement?"
      },
      {
        "a": "Provide the original nameplate, quantity, required specifications and delivery destination. Price, condition, availability, lead time and warranty are quotation-specific.",
        "q": "What purchasing details should I send?"
      },
      {
        "a": "Visit [Fouwell’s website](https://www.fouwell.com/) and submit the full model OCD-DPC1B-0012-C100-H3P with your requirements.",
        "q": "How do I request a quotation from Fouwell?"
      }
    ],
    "spec": "POSITAL OCD-DPC1B-0012-C100-H3P absolute rotary encoder; confirm electrical and mechanical specifications with the manufacturer before selection.",
    "brand": "POSITAL",
    "model": "OCD-DPC1B-0012-C100-H3P",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/posital-ocd-dpc1b-0012-c100-h3p/9892.jpg",
    "series": "",
    "status": "instock",
    "overview": "The POSITAL OCD-DPC1B-0012-C100-H3P is an absolute rotary encoder identified for exact-model purchasing enquiries. Use this page to prepare a document-based selection review, not as an installation specification. Confirm the electrical interface, supply, resolution and mechanical fit against your equipment before ordering or approving a replacement.",
    "sell_price": 561.07,
    "overview_ru": "POSITAL OCD-DPC1B-0012-C100-H3P — абсолютный энкодер для запроса по точному обозначению модели. Перед закупкой сопоставьте шильдик установленного устройства с документацией производителя. Эта страница помогает подготовить запрос, но не заменяет паспорт изделия. Интерфейс, питание, разрешение, исполнение вала и крепления необходимо подтвердить до выбора, подключения или согласования замены.",
    "price_source": "erp:quote",
    "meta_description": "Enquire about POSITAL OCD-DPC1B-0012-C100-H3P. Review the exact model, required documentation and electrical and mechanical checks before ordering.",
    "meta_description_ru": "Запрос POSITAL OCD-DPC1B-0012-C100-H3P: точная модель и документы для подбора. До заказа подтвердите электрические параметры и монтажные размеры.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "Danfoss 034G2001, type ETS 250.",
        "q": "What is the complete requested reference?"
      },
      {
        "a": "The historical ordering table lists 35 × 35 mm ODF, also shown as 1 3/8 × 1 3/8 in.",
        "q": "Which connection option does it identify?"
      },
      {
        "a": "Do not assume this. Provide the driver reference and verify its suitability for the valve configuration.",
        "q": "Can I use any ETS 250 driver?"
      },
      {
        "a": "No. The complete old code, connections, driver and operating requirements are needed.",
        "q": "Can you confirm a replacement from the type name alone?"
      },
      {
        "a": "Availability, offered condition and delivery must be confirmed in a quotation; this page does not promise stock.",
        "q": "Is the valve currently available?"
      },
      {
        "a": "Visit [Fouwell](https://www.fouwell.com/) and provide 034G2001, quantity, destination and the relevant technical details.",
        "q": "How do I request a quotation?"
      }
    ],
    "spec": "Danfoss 034G2001, ETS 250 electric expansion valve with 35 × 35 mm (1 3/8 × 1 3/8 in.) ODF connections.",
    "brand": "Danfoss",
    "model": "034G2001",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/danfoss-034g2001/9904.jpg",
    "series": "",
    "status": "instock",
    "overview": "Danfoss 034G2001 is the ETS 250 electric expansion valve version listed with 35 × 35 mm ODF connections. It is intended for evaporator liquid injection in refrigeration and air-conditioning systems. For a replacement or new selection, check the complete order code, refrigerant, operating conditions and driver before approving the purchase.",
    "sell_price": 609.16,
    "overview_ru": "Danfoss 034G2001 — исполнение электронного расширительного клапана ETS 250 с соединениями ODF 35 × 35 мм. Клапан предназначен для регулирования подачи жидкого хладагента в испаритель холодильной системы или установки кондиционирования. При подборе запасной части необходимо сверить полный код заказа, параметры контура и драйвер: совпадения названия ETS 250 недостаточно для подтверждения взаимозаменяемости.",
    "price_source": "erp:quote",
    "meta_description": "Identify Danfoss 034G2001 ETS 250 with 35 x 35 mm ODF connections. Review selection checks and send your refrigerant, operating conditions and quantity for inquiry.",
    "meta_description_ru": "Клапан Danfoss 034G2001 ETS 250 с соединениями ODF 35 × 35 мм. Проверьте код заказа, условия работы и драйвер; укажите количество для запроса предложения.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "sensors",
    "faq": [
      {
        "a": "It is identified in the supplied information as an 18D pressure switch.",
        "q": "What is Norgren 0880313?"
      },
      {
        "a": "No. It is the supplied adjustment-range description; actual settings and pressure limits require confirmation.",
        "q": "Is 0.5–8 bar the verified factory setting?"
      },
      {
        "a": "Not yet. Resolve conflicting descriptions with a drawing or physical verification.",
        "q": "Can I rely on the supplied G1/4 connection?"
      },
      {
        "a": "First confirm the actual connector and configuration. Series documentation covers different arrangements.",
        "q": "Can I use a generic 18D wiring diagram?"
      },
      {
        "a": "Provide the original nameplate, port and connector details, medium, required switching/reset pressures and electrical load.",
        "q": "What is required for a replacement assessment?"
      },
      {
        "a": "Visit [Fouwell](https://www.fouwell.com/) and submit model 0880313, quantity and the configuration details for review.",
        "q": "How do I request a quote?"
      }
    ],
    "spec": "Norgren 0880313, supplied as an 18D pressure switch; verify the pressure connection and exact electrical configuration before selection.",
    "brand": "Norgren",
    "model": "0880313",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/norgren-0880313/9898.jpg",
    "series": "",
    "status": "instock",
    "overview": "Norgren 0880313 is identified in the supplied product information as an 18D pressure switch. This page supports identification and selection review for pressure-monitoring requirements. Confirm the actual connection, switching settings and electrical configuration before approving a purchase or replacement; the model number alone is not sufficient evidence of compatibility.",
    "sell_price": 192.37,
    "overview_ru": "Norgren 0880313 указан в исходных данных как реле давления серии 18D. При закупке важно проверить не только обозначение, но и фактическое исполнение: резьбу, разъём, электрические параметры и точки срабатывания. Эта страница помогает подготовить запрос на подбор; совместимость с установленным оборудованием необходимо подтвердить до заказа.",
    "price_source": "erp:quote",
    "meta_description": "Review Norgren 0880313 identification, connection checks and replacement requirements. Send nameplate photos and operating details for a configuration-specific quote.",
    "meta_description_ru": "Подбор Norgren 0880313: идентификация, проверка присоединения и условий замены. Отправьте фото шильдика и рабочие параметры для уточнения исполнения.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "controllers",
    "faq": [
      {
        "a": "A Siemens SINAMICS V90 PROFINET servo drive.",
        "q": "What does this order number identify?"
      },
      {
        "a": "0.75 kW and FSC.",
        "q": "What are the documented power and frame?"
      },
      {
        "a": "No. They describe the drive body in width, height and depth.",
        "q": "Are the listed dimensions for shipping?"
      },
      {
        "a": "Compare the complete order number, motor, supply, feedback, firmware and controller project; do not rely only on power.",
        "q": "How do I check replacement suitability?"
      },
      {
        "a": "No. Availability, condition, accessories, delivery and warranty are quotation-specific.",
        "q": "Does the page confirm stock or warranty?"
      },
      {
        "a": "Visit [Fouwell](https://www.fouwell.com/) and send the full model, required quantity and configuration information.",
        "q": "How do I enquire through Fouwell?"
      }
    ],
    "spec": "SINAMICS V90 PROFINET servo drive, 0.75 kW, frame FSC; body dimensions 80 × 170 × 195 mm (W × H × D).",
    "brand": "Siemens",
    "model": "6SL3210-5FB10-8UF0",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/siemens-sinamics-v90-6sl3210-5fb10-8uf0/11502.jpg",
    "series": "SINAMICS V90",
    "status": "instock",
    "overview": "The Siemens 6SL3210-5FB10-8UF0 is a SINAMICS V90 PROFINET servo drive rated at 0.75 kW in frame FSC. It is a drive component, not a PLC. Evaluate it for a compatible servo system by checking the motor, supply, controller configuration and actual nameplate before ordering.",
    "sell_price": 131.45,
    "overview_ru": "Siemens 6SL3210-5FB10-8UF0 — сервопривод SINAMICS V90 с интерфейсом PROFINET, номинальной мощностью 0,75 кВт и типоразмером FSC. Это приводной компонент, а не ПЛК. При подборе для существующей машины необходимо сверить полный артикул, данные двигателя, питание, версию прошивки и конфигурацию контроллера; одной мощности недостаточно для подтверждения взаимозаменяемости.",
    "price_source": "erp:quote",
    "meta_description": "Review Siemens 6SL3210-5FB10-8UF0: SINAMICS V90 PROFINET servo drive, 0.75 kW, FSC. Check supply, motor and controller details before requesting a quote.",
    "meta_description_ru": "Siemens 6SL3210-5FB10-8UF0: SINAMICS V90 с PROFINET, 0,75 кВт, габарит FSC. Сверьте питание, двигатель и контроллер перед запросом предложения.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "It is an OMRON timer specified in the supplied product information as an ON-delay model.",
        "q": "What is H3DK-A2ET?"
      },
      {
        "a": "OMRON lists H3DK-A2ET AC380-440, corresponding to the requested 380–440 VAC version.",
        "q": "Which voltage version is listed officially?"
      },
      {
        "a": "No. The supplied range is 0.1 s–1200 h; confirm the actual unit's scales and accurate model documentation.",
        "q": "Is the stated timing range verified for every unit?"
      },
      {
        "a": "Check the full model, supply, delay function, timing scales, terminal assignments, contact duty and installation dimensions.",
        "q": "What must be checked for replacement?"
      },
      {
        "a": "No. Availability, condition, lead time and warranty terms are subject to the specific quotation.",
        "q": "Does the page confirm stock or warranty?"
      },
      {
        "a": "Visit [Fouwell](https://www.fouwell.com/) and send the full model, quantity, destination, nameplate photos and circuit requirements.",
        "q": "How do I enquire with Fouwell?"
      }
    ],
    "spec": "OMRON H3DK-A2ET ON-delay timer, 380–440 VAC; supplied specification states 50/60 Hz and DIN rail mounting. Confirm timing scales and contact details before selection.",
    "brand": "OMRON",
    "model": "H3DK-A2ET",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/omron-h3dk-h3dk-a2et/11582.jpg",
    "series": "H3DK",
    "status": "instock",
    "overview": "The OMRON H3DK-A2ET is specified as an ON-delay timer for 380–440 VAC supplies. It is an enquiry target for buyers reviewing timing-control requirements or an existing unit. Before selection, compare the nameplate, timing scales, contact arrangement and wiring diagram; a matching series name does not establish replacement suitability.",
    "sell_price": 67.33,
    "overview_ru": "OMRON H3DK-A2ET — реле времени с задержкой включения для питания 380–440 В переменного тока, согласно исходным данным. При подборе запасного прибора важно сравнить не только обозначение серии, но и полную маркировку, шкалы времени, схему контактов и условия нагрузки. Окончательное решение принимается после проверки документации конкретной модели и установленного прибора.",
    "price_source": "erp:quote",
    "meta_description": "Review OMRON H3DK-A2ET supply voltage, timing requirements and contact configuration. Send the nameplate and wiring diagram for a quotation.",
    "meta_description_ru": "Реле времени OMRON H3DK-A2ET: питание 380–440 В AC. Перед заказом сверьте шкалу времени, схему контактов и маркировку установленного прибора.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "controllers",
    "faq": [
      {
        "a": "It is the requester-supplied I/O module reference; the exact product identity remains unverified.",
        "q": "What is CJ1W-0D232 in this request?"
      },
      {
        "a": "A changed character can point to different documentation. Confirm the physical label rather than normalizing the reference automatically.",
        "q": "Why does 0 versus O matter?"
      },
      {
        "a": "This research did not establish that manufacturer-and-model combination. Further identification evidence is required.",
        "q": "Is this a verified Mitsubishi Electric model?"
      },
      {
        "a": "Not reliably. Provide the nameplate, controller model and wiring information first.",
        "q": "Can specifications or replacements be recommended now?"
      },
      {
        "a": "Visit [Fouwell](https://www.fouwell.com/) and submit the exact reference, photographs, quantity and destination.",
        "q": "How do I contact Fouwell about this request?"
      }
    ],
    "spec": "Requested I/O module reference CJ1W-0D232; manufacturer, exact identity and electrical specifications require confirmation.",
    "brand": "Mitsubishi Electric",
    "model": "CJ1W-0D232",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/mitsubishi-electric-cj1w-0d232/9118.jpg",
    "series": "",
    "status": "instock",
    "overview": "CJ1W-0D232 is the reference supplied in this I/O module request, not a verified manufacturer-and-model combination. Before sourcing a unit for an existing control system, confirm the brand and every character on the nameplate. Use the confirmed identity to review documentation, wiring requirements and replacement suitability.",
    "sell_price": 340,
    "overview_ru": "В заявке на модуль ввода-вывода указано обозначение CJ1W-0D232 и бренд Mitsubishi Electric. Такое сочетание пока не подтверждено. Перед заказом для существующей системы управления необходимо сверить производителя и каждый символ на шильдике, особенно цифру 0 и букву O. Только после этого можно выбирать документацию и оценивать возможность замены установленного модуля.",
    "price_source": "erp:manual",
    "meta_description": "CJ1W-0D232 identity check: confirm the nameplate, brand and exact part number before requesting specifications or a quotation.",
    "meta_description_ru": "Уточните производителя и точное обозначение CJ1W-0D232 по шильдику. Не переносите характеристики похожей модели без проверки идентичности.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "controllers",
    "faq": [
      {
        "a": "OMRON documentation identifies it as an isolated-type universal input unit. Confirm that the offered physical unit matches that documentation.",
        "q": "What is CJ1W-AD04U?"
      },
      {
        "a": "A mismatch between the purchasing record and the nameplate can invalidate selection assumptions and lead to an incorrect order.",
        "q": "Why is manufacturer verification necessary?"
      },
      {
        "a": "Provide each channel's sensor or signal type, operating range and wiring arrangement.",
        "q": "Which signal details are needed?"
      },
      {
        "a": "Not automatically. Review the controller, settings, terminal block, data allocation and program requirements.",
        "q": "Is a related model a direct replacement?"
      },
      {
        "a": "Request written condition, included parts, quantity, price, lead time, warranty and shipping terms.",
        "q": "What purchasing terms require confirmation?"
      },
      {
        "a": "Use the inquiry entry at [Fouwell](https://www.fouwell.com/) and include the model, photographs, configuration and required quantity.",
        "q": "How do I request a review from Fouwell?"
      }
    ],
    "spec": "CJ1W-AD04U universal input unit; verify manufacturer identity, controller configuration and input requirements before ordering.",
    "brand": "Mitsubishi Electric",
    "model": "CJ1W-AD04U",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/mitsubishi-electric-cj1w-ad04u/9106.jpg",
    "series": "",
    "status": "instock",
    "overview": "CJ1W-AD04U is documented by OMRON as an isolated-type universal input unit for controller-based signal acquisition. This guide helps buyers prepare a configuration review and quotation request. Confirm the actual unit's manufacturer, nameplate, input settings and terminal block before ordering, particularly when purchasing records contain inconsistent branding.",
    "sell_price": 201.11,
    "overview_ru": "В документации OMRON модель CJ1W-AD04U обозначена как изолированный модуль универсального ввода для сбора сигналов в системе управления. Для подбора нужны не только обозначение модели, но и данные контроллера, входных цепей и клеммного блока. Если в заявке указан другой изготовитель, сначала устраните расхождение по шильдику и документам поставки.",
    "price_source": "erp:reference",
    "meta_description": "Review CJ1W-AD04U input-module selection: confirm the nameplate, controller, input configuration and terminal block before requesting a quotation.",
    "meta_description_ru": "Проверка CJ1W-AD04U перед закупкой: изготовитель на шильдике, модель контроллера, входные сигналы, настройки и комплектность клеммного блока.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "servo",
    "faq": [
      {
        "a": "It is the Yaskawa SGMEV-07DDA6C AC servo motor, identified by its complete model code.",
        "q": "What is this product?"
      },
      {
        "a": "Similar codes can represent different configurations. Preserve the full identifier during selection and ordering.",
        "q": "Why is the final suffix important?"
      },
      {
        "a": "No. Obtain the installation documentation applicable to the exact motor and drive configuration.",
        "q": "Can I use the series selection guide as wiring instructions?"
      },
      {
        "a": "No. The drive, feedback, brake circuit and mechanical interface require a separate review.",
        "q": "Does this page confirm machine compatibility?"
      },
      {
        "a": "Visit [Fouwell](https://www.fouwell.com/) and submit the complete model, quantity, destination and motor/drive label photos.",
        "q": "How do I request a quotation?"
      }
    ],
    "spec": "SGMEV-07DDA6C AC servo motor, 650 W, 400 V three-phase, with brake and 20-bit incremental encoder.",
    "brand": "Yaskawa",
    "model": "SGMEV-07DDA6C",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/yaskawa-sgmev-07dda6c/9233.jpg",
    "series": "",
    "status": "instock",
    "overview": "The Yaskawa SGMEV-07DDA6C is an AC servo motor for evaluation in a matched servo system. This page helps maintenance and procurement teams identify the complete model and prepare a replacement inquiry. Confirm the drive, feedback connection, brake circuit and mechanical interface before selecting it for an existing axis.",
    "sell_price": 982.2,
    "overview_ru": "Yaskawa SGMEV-07DDA6C — серводвигатель переменного тока для работы в согласованной сервосистеме. При закупке запасной части важно сохранить полный код, включая последний символ. Для оценки замены подготовьте фотографии шильдиков двигателя и сервопривода, сведения о разъёмах и установочных размерах. Совместимость с конкретной осью необходимо подтвердить до заказа, а не только по мощности.",
    "price_source": "erp:reference",
    "meta_description": "Review the Yaskawa SGMEV-07DDA6C servo motor: 650 W, 400 V three-phase, 20-bit incremental encoder and brake. Request a configuration check.",
    "meta_description_ru": "Подбор Yaskawa SGMEV-07DDA6C: 650 Вт, 400 В, трёхфазное исполнение, тормоз и инкрементальный энкодер. Перед заказом проверьте конфигурацию привода.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "controllers",
    "faq": [
      {
        "a": "No. It is an analog input module, not a CPU or a complete control system.",
        "q": "Is this a complete PLC?"
      },
      {
        "a": "It is 6ES7331-7KF02-0AB0; the spaced input designation is 6ES7 331-7KF02-0AB0.",
        "q": "What is the manufacturer part number?"
      },
      {
        "a": "The verified data sheet marks the 0 to +10 V range as unsupported. Do not assume that range is selectable; review the documented ranges and your engineering requirements.",
        "q": "Can I use it as a native 0–10 V input module?"
      },
      {
        "a": "No automatic interchangeability is established. Compare the complete order number, configuration and wiring.",
        "q": "Can another SM 331 replace it directly?"
      },
      {
        "a": "Confirm condition, available quantity, test evidence, accessories, delivery terms and warranty before placing an order.",
        "q": "What purchasing details need confirmation?"
      },
      {
        "a": "Visit [Fouwell](https://www.fouwell.com/) and provide the complete order number, quantity, destination and installed-configuration details.",
        "q": "How do I request a quotation?"
      }
    ],
    "spec": "SIMATIC S7-300 SM 331 analog input module, 8 AI, 4 inputs for resistance measurement, 24 V DC load supply, required 20-pin front connector.",
    "brand": "Siemens",
    "model": "6ES7 331-7KF02-0AB0",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/siemens-6es7-331-7kf02-0ab0/9160.jpg",
    "series": "",
    "status": "instock",
    "overview": "The Siemens 6ES7331-7KF02-0AB0 is an SM 331 analog input module in the SIMATIC S7-300 family. It is a candidate for compatible analog signal acquisition and maintenance replacement tasks. Before ordering, compare the installed module, measuring mode, channel-group configuration and required front connector with your project.",
    "sell_price": 56.11,
    "overview_ru": "Siemens 6ES7331-7KF02-0AB0 — модуль аналогового ввода SM 331 семейства SIMATIC S7-300. Его можно рассматривать для совместимых измерительных задач и замены установленного модуля после технической проверки. До заказа необходимо сопоставить полный артикул, схему подключения датчиков, настройки парных каналов и требуемую комплектацию. Совпадение названия серии само по себе не подтверждает взаимозаменяемость.",
    "price_source": "erp:quote",
    "meta_description": "Review Siemens 6ES7331-7KF02-0AB0 specifications, channel-group selection and connector requirements. Send your configuration for a quotation.",
    "meta_description_ru": "Siemens 6ES7331-7KF02-0AB0: параметры SM 331, группы каналов и проверка комплектации. Перед запросом цены уточните схему подключения и настройки.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "It is the complete Keyence special-order model reference used on this page.",
        "q": "What does EV-112USO(2065) identify?"
      },
      {
        "a": "Compare the entire marking, mounting type and connection arrangement, not just the M12 size.",
        "q": "What should I compare first?"
      },
      {
        "a": "No. The official configuration is two-wire N.O.; verify the wiring diagram before connecting it.",
        "q": "Is a three-wire circuit assumed?"
      },
      {
        "a": "No. Provide the equipment requirements and existing sensor details for a selection assessment.",
        "q": "Is machine compatibility guaranteed?"
      },
      {
        "a": "No. Request current condition, availability, pricing, delivery and warranty terms in the quotation.",
        "q": "Are price and delivery fixed?"
      },
      {
        "a": "Use the inquiry entry on the [Fouwell website](https://www.fouwell.com/) and include EV-112USO(2065), quantity and destination.",
        "q": "How do I request a quote?"
      }
    ],
    "spec": "EV-series two-wire N.O. proximity sensor, M12 non-shielded, 12–24 VDC, with a 500 mm cable; verify mounting and load compatibility.",
    "brand": "Keyence",
    "model": "EV-112USO(2065)",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/keyence-ev-112uso2065/9130.jpg",
    "series": "",
    "status": "instock",
    "overview": "Keyence EV-112USO(2065) is an EV-series proximity sensor identified as an EV-112U special-order model. It is intended for ferrous-metal detection, subject to target and installation requirements. Buyers should compare the complete label, mounting style, connection arrangement and load conditions before approving it for a machine or replacement request.",
    "sell_price": 57.71,
    "overview_ru": "Keyence EV-112USO(2065) — датчик приближения серии EV, обозначенный производителем как специальное исполнение EV-112U. Он предназначен для обнаружения ферромагнитных металлических объектов с учётом условий установки. При закупке для ремонта необходимо сверить полную маркировку, монтаж, подключение и параметры нагрузки. Совпадение базового обозначения или размера корпуса само по себе не подтверждает взаимозаменяемость.",
    "price_source": "erp:quote",
    "compatibility": [
      {
        "from": "EV-112U",
        "note": "官方将目标型号命名为 EV-112U Specially Ordered；这不是直接互换声明，须核对完整后缀、线缆、接插件、安装及电气条件"
      }
    ],
    "meta_description": "Review the Keyence EV-112USO(2065) identity and selection requirements. Send your label photo, load details and required quantity to Fouwell.",
    "meta_description_ru": "Подбор Keyence EV-112USO(2065): проверка маркировки, нагрузки и условий установки. Отправьте Fouwell фото датчика и требуемое количество.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "drives",
    "faq": [
      {
        "a": "The Mitsubishi Electric FR-E740-5.5K-CHT inverter in the FR-E700 series.",
        "q": "What product does this page cover?"
      },
      {
        "a": "No. Verify it against the offered unit and review the full electrical and operating requirements.",
        "q": "Is the 5.5 kW reference sufficient for ordering?"
      },
      {
        "a": "Yes. Retain the complete suffix when matching the product and selecting its documentation.",
        "q": "Does CHT matter?"
      },
      {
        "a": "No. Replacement approval requires comparison of ratings, wiring, mounting and control functions.",
        "q": "Can this listing confirm a direct replacement?"
      },
      {
        "a": "Offered-unit condition, availability, delivery time, price and warranty terms.",
        "q": "What purchasing terms need confirmation?"
      },
      {
        "a": "Open [Fouwell's website](https://www.fouwell.com/) and provide the model, quantity, destination and nameplate details.",
        "q": "How do I request a quotation?"
      }
    ],
    "spec": "Mitsubishi Electric FR-E700 inverter, model FR-E740-5.5K-CHT; 5.5 kW purchasing reference, subject to supplied-unit nameplate verification.",
    "brand": "Mitsubishi Electric",
    "model": "FR- E740-5.5K-CHT",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/mitsubishi-electric-fr-e700-fr-e740-5-5k-cht/9112.jpg",
    "series": "FR-E700",
    "status": "instock",
    "overview": "The Mitsubishi Electric FR-E740-5.5K-CHT is an FR-E700 series inverter requested with a 5.5 kW power reference. It is a model-specific sourcing option for buyers reviewing an existing installation. Confirm the complete nameplate, motor requirements and control arrangement before ordering; matching power alone does not establish replacement compatibility.",
    "sell_price": 346.26,
    "overview_ru": "Mitsubishi Electric FR-E740-5.5K-CHT — преобразователь частоты серии FR-E700. В заявке указана мощность 5,5 кВт; перед покупкой её необходимо сверить с шильдиком предлагаемого устройства. Для подбора к существующей установке нужны данные двигателя, питания и управления. Совпадение мощности само по себе не подтверждает взаимозаменяемость: требуется проверка электрических параметров, подключения и монтажа.",
    "price_source": "erp:quote",
    "meta_description": "Identify the Mitsubishi Electric FR-E740-5.5K-CHT 5.5 kW inverter. Review the full model suffix and send motor and nameplate details for a quotation.",
    "meta_description_ru": "FR-E740-5.5K-CHT серии FR-E700: запрос на 5,5 кВт. Перед заказом проверьте шильдик, параметры двигателя и требования к управлению. Запросите предложение.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "It is a Siemens safety relay explicitly identified in the manufacturer's special-version documentation.",
        "q": "What is Siemens 3SK1121-1CB41-1AA0?"
      },
      {
        "a": "It distinguishes the complete requested version. Do not remove it when comparing documents or placing an order.",
        "q": "Why is the -1AA0 suffix important?"
      },
      {
        "a": "No. Verify those values using the exact-version data sheet before selection; ordinary-model values have not been adopted here.",
        "q": "Does this page establish the supply and timing values?"
      },
      {
        "a": "Not on the basis of the family name. Compare exact part numbers, wiring, functionality, installation and approval requirements first.",
        "q": "Can I replace another 3SK1 relay directly?"
      },
      {
        "a": "The March 2022 special-version manual states that these versions lack UL/CSA approval. Obtain current exact-model evidence if your project requires them.",
        "q": "What approval restriction should I check?"
      },
      {
        "a": "Visit [Fouwell](https://www.fouwell.com/) and use the inquiry entry with the complete model, quantity, destination and technical requirements.",
        "q": "How do I request a quotation?"
      }
    ],
    "spec": "Siemens 3SK1121-1CB41-1AA0 safety relay; verify supply, contact configuration and timing against the exact-version data sheet.",
    "brand": "Siemens",
    "model": "3SK1121-1CB41-1AA0",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/siemens-3sk1121-1cb41-1aa0/9166.jpg",
    "series": "",
    "status": "instock",
    "overview": "Siemens 3SK1121-1CB41-1AA0 is a safety relay for assessment within a machine or installation's safety-related control system. Use the full order number when sourcing this special version. Before selection, compare the applicable documentation with your circuit, installation conditions and required approvals; a similar model number does not establish interchangeability.",
    "overview_ru": "При закупке Siemens 3SK1121-1CB41-1AA0 важно сохранить полный заказной номер: это реле безопасности специального исполнения. Перед включением в спецификацию сравните документацию с электрической схемой, условиями установки и требованиями проекта. Совпадение семейства или сокращённого обозначения не подтверждает взаимозаменяемость. Для подбора замены потребуется проверка точного исполнения.",
    "meta_description": "Siemens 3SK1121-1CB41-1AA0 safety relay. Review the full order number and selection requirements before inquiry.",
    "meta_description_ru": "Реле безопасности Siemens 3SK1121-1CB41-1AA0. Проверка исполнения перед заказом."
  },
  {
    "cat": "controllers",
    "faq": [
      {
        "a": "It is an ET 200S PROFIsafe fail-safe digital output electronic module with four P/M switching outputs.",
        "q": "What is Siemens 6ES7138-4FB04-0AB0?"
      },
      {
        "a": "Check the rated 2 A per channel and the separate module total-current limits for your temperature and installation orientation.",
        "q": "Which current limits should I compare with my load?"
      },
      {
        "a": "No. The cited Siemens manual specifies that parallel connection of two outputs is not possible.([cache.industry.siemens.com](https://cache.industry.siemens.com/dl/files/437/12490437/att_878865/v1/et200s_f_operating_manual_en-US_en-US.pdf))",
        "q": "Can I parallel two outputs for a larger load?"
      },
      {
        "a": "No. The 30 × 81 × 52 mm values describe the module body in width × height × depth order.",
        "q": "Are the dimensions shipping dimensions?"
      },
      {
        "a": "No. Review the existing hardware, firmware, terminal module, power module, wiring and safety configuration before authorizing replacement.",
        "q": "Is replacement compatibility guaranteed by the order number alone?"
      },
      {
        "a": "Open the [Fouwell homepage](https://www.fouwell.com/) and submit 6ES7138-4FB04-0AB0, the quantity, destination and relevant label or configuration details.",
        "q": "How do I ask Fouwell for a quotation?"
      }
    ],
    "spec": "ET 200S PROFIsafe module, 4 P/M switching fail-safe outputs, 24 V DC, rated 2 A per channel; total-current derating applies.",
    "brand": "Siemens",
    "model": "6ES7138-4FB04-0AB0",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/siemens-6es7138-4fb04-0ab0/9172.jpg",
    "series": "",
    "status": "instock",
    "overview": "The Siemens 6ES7138-4FB04-0AB0 is a PROFIsafe fail-safe digital output module for SIMATIC ET 200S. It provides four P/M switching outputs for suitable loads in a configured safety system. Buyers should verify the installed part number, terminal module, load requirements and temperature-dependent total-current limits before selecting a replacement.([cache.industry.siemens.com](https://cache.industry.siemens.com/dl/files/437/12490437/att_878865/v1/et200s_f_operating_manual_en-US_en-US.pdf#page=186))",
    "sell_price": 80.15,
    "overview_ru": "Siemens 6ES7138-4FB04-0AB0 — электронный модуль отказобезопасных дискретных выходов PROFIsafe для системы SIMATIC ET 200S. Он имеет четыре выхода с коммутацией P/M. При подборе запасной части необходимо сверить полный артикул, клеммный модуль, параметры нагрузки, ориентацию установки и температуру. Номинал отдельного канала не заменяет проверку допустимого суммарного тока модуля.([cache.industry.siemens.com](https://cache.industry.siemens.com/dl/files/437/12490437/att_878865/v1/et200s_f_operating_manual_en-US_en-US.pdf#page=186))",
    "price_source": "erp:quote",
    "compatibility": [
      {
        "from": "TM-E30S44-01、TM-E30C44-01、TM-E30S46-A1、TM-E30C46-A1",
        "note": "S01第190页列为本输出模块支持的端子模块；这些是配套端子模块，不是6ES7138-4FB04-0AB0的替代输出模块。应按具体接线及AUX需求选择。"
      }
    ],
    "meta_description": "Siemens 6ES7138-4FB04-0AB0: ET 200S PROFIsafe output module. Check load current, wiring and configuration before ordering.",
    "meta_description_ru": "Siemens 6ES7138-4FB04-0AB0: модуль ET 200S PROFIsafe с 4 выходами P/M.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "sensors",
    "faq": [
      {
        "a": "It is a Kromschroder DG-series pressure switch for suitable gas and air pressure-monitoring duties.",
        "q": "What is the DG150U-5?"
      },
      {
        "a": "No. Its adjustment range is 30–150 mbar. The 600 mbar figure is the maximum inlet pressure.",
        "q": "Can it be adjusted to 600 mbar?"
      },
      {
        "a": "The -5 code denotes a four-pin plug without a socket. Confirm the mating connector and any separately required accessories.",
        "q": "What should I check about the connector?"
      },
      {
        "a": "No. Compare the full designation, pressure function, port arrangement and contact load as well.",
        "q": "Does the same pressure range prove replacement compatibility?"
      },
      {
        "a": "Confirm the actual item condition, configuration, quantity, availability, delivery, warranty and price in the quotation.",
        "q": "What purchasing details need confirmation?"
      },
      {
        "a": "Open the [Fouwell homepage](https://www.fouwell.com/) and submit DG150U-5 with your quantity, label photographs and operating requirements.",
        "q": "How do I enquire through Fouwell?"
      }
    ],
    "spec": "DG150U-5 pressure switch; 30–150 mbar adjustment; maximum inlet pressure 600 mbar; 4-pin plug without socket; IP54.",
    "brand": "Kromschroder",
    "model": "DG150U-5",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/kromschroder-dg150u-5/9185.jpg",
    "series": "",
    "status": "instock",
    "overview": "The Kromschroder DG150U-5 is an adjustable gas pressure switch for pressure-monitoring duties in industrial gas and air systems. Its setting range is 30–150 mbar; 600 mbar is the maximum inlet pressure, not the setpoint range. The -5 version uses a four-pin plug without a socket.",
    "sell_price": 24.05,
    "overview_ru": "Kromschroder DG150U-5 — реле для контроля давления газа и воздуха в пределах условий, установленных производителем. Диапазон настройки составляет 30–150 мбар, а 600 мбар обозначает максимальное входное давление, не уставку срабатывания. Исполнение -5 имеет четырёхконтактный штекер без ответной части; перед заказом необходимо проверить подключение и требуемую комплектность.",
    "price_source": "erp:quote",
    "meta_description": "Kromschroder DG150U-5 gas pressure switch: 30-150 mbar adjustment, 600 mbar maximum inlet pressure. Check the 4-pin plug and socket requirements.",
    "meta_description_ru": "Реле давления DG150U-5: настройка 30–150 мбар, максимум на входе 600 мбар. Проверьте разъём и комплектность.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "An Allen-Bradley PowerFlex 4 adjustable frequency AC drive in the 0.75 kW / 1 HP rating. ([rockwellautomation.com](https://www.rockwellautomation.com/en-us/products/details.22a-D2p3N104.html))",
        "q": "What does 22A-D2P3N104 identify?"
      },
      {
        "a": "They describe different sides of the drive: 2.3 A rated output current and 3.2 A input current. ([literature.rockwellautomation.com](https://literature.rockwellautomation.com/idc/groups/literature/documents/td/22-td001_-en-p.pdf))",
        "q": "Why are both 2.3 A and 3.2 A listed?"
      },
      {
        "a": "No. The confirmed configuration is RS485; do not infer Ethernet or EtherNet/IP from a connector shape. ([configurator.rockwellautomation.com](https://configurator.rockwellautomation.com/api/Product/22A-D2P3N104/cutsheet))",
        "q": "Is its RJ45-style serial connection proof of Ethernet capability?"
      },
      {
        "a": "No. The listed 80 W × 152 H × 136 D mm values describe the standard A-frame IP20 drive body. Packaging dimensions require separate confirmation. ([literature.rockwellautomation.com](https://literature.rockwellautomation.com/idc/groups/literature/documents/um/22a-um001_-en-e.pdf))",
        "q": "Are the dimensions shipping-box dimensions?"
      },
      {
        "a": "No. Ask for the offered unit's condition, evidence, availability and delivery terms before ordering.",
        "q": "Is a new unit or a fixed lead time guaranteed?"
      },
      {
        "a": "Visit [Fouwell](https://www.fouwell.com/) and provide the catalog number, quantity, nameplate photo, motor details and delivery destination.",
        "q": "How do I inquire through Fouwell?"
      }
    ],
    "spec": "PowerFlex 4 AC drive, 0.75 kW (1 HP), 480 V AC-class three-phase input, 2.3 A output, Frame A, IP20, RS485.",
    "brand": "Allen-Bradley",
    "model": "22A-D2P3N104",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/allen-bradley-powerflex-4-22a-d2p3n104/9179.jpg",
    "series": "PowerFlex 4",
    "status": "instock",
    "overview": "The Allen-Bradley 22A-D2P3N104 is a PowerFlex 4 AC drive rated at 0.75 kW / 1 HP with 2.3 A output current. It is a candidate for compatible motor-speed-control requirements using 480 V-class three-phase input. Check the motor, installation and control requirements before selecting an exact-model spare or considering an engineering replacement. ([literature.rockwellautomation.com](https://literature.rockwellautomation.com/idc/groups/literature/documents/td/22-td001_-en-p.pdf))",
    "sell_price": 352.67,
    "overview_ru": "Allen-Bradley 22A-D2P3N104 — частотный преобразователь серии PowerFlex 4 мощностью 0,75 кВт (1 HP) с выходным током 2,3 А. Исполнение рассчитано на трёхфазное питание класса 480 В AC. Для подбора запасного привода необходимо сверить шильдик, параметры двигателя, схему управления и монтажные условия. Возможность инженерной замены оценивается отдельно. ([literature.rockwellautomation.com](https://literature.rockwellautomation.com/idc/groups/literature/documents/td/22-td001_-en-p.pdf))",
    "price_source": "erp:quote",
    "compatibility": [
      {
        "from": "22A-D2P3N104",
        "note": "官方型号页列出 25A-D2P3N104，替代类别为 Engineering Replacement（工程替代）。该关系不等于免改线、免改参数或机械直接互换；实施前须完成电气、控制、通信和安装核对。来源：S01。([rockwellautomation.com](https://www.rockwellautomation.com/en-us/products/details.22a-D2p3N104.html))"
      }
    ],
    "meta_description": "PowerFlex 4 AC drive, 0.75 kW (1 HP), 480V three-phase input, 2.3 A output. Check the full model and request a quote.",
    "meta_description_ru": "PowerFlex 4: 0,75 кВт, 1 HP, 480 В, 3 фазы, 2,3 А.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "Its documented function is to limit excessive energy transfer from a safe area into a hazardous area.([files.pepperl-fuchs.com](https://files.pepperl-fuchs.com/webcat/navi/productInfo/pds/071801_eng.pdf))",
        "q": "What is the Pepperl+Fuchs Z966 used for?"
      },
      {
        "a": "The manufacturer states that this design can be used for AC and DC voltage signals. The actual circuit must still satisfy the documented operating and safety conditions.([files.pepperl-fuchs.com](https://files.pepperl-fuchs.com/webcat/navi/productInfo/pds/071801_eng.pdf))",
        "q": "Does AC version mean DC signals are excluded?"
      },
      {
        "a": "No. Review the complete circuit, working conditions and applicable approval parameters, not just one current value.([files.pepperl-fuchs.com](https://files.pepperl-fuchs.com/webcat/navi/productInfo/116/1160118e.pdf))",
        "q": "Can I select it using fuse rating alone?"
      },
      {
        "a": "No direct substitution is established here. Compare the exact models and approval documents before accepting a change.([files.pepperl-fuchs.com](https://files.pepperl-fuchs.com/webcat/navi/productInfo/pds/072182_eng.pdf))",
        "q": "Can a similar suffix be substituted without review?"
      },
      {
        "a": "Request the nameplate, condition photographs, testing information where required, and the commercial terms applicable to the offered unit.",
        "q": "What unit information should I request?"
      },
      {
        "a": "Visit [the Fouwell homepage](https://www.fouwell.com/) and submit Z966, quantity, destination and supporting label or circuit documents.",
        "q": "How do I request a quote from Fouwell?"
      }
    ],
    "spec": "Z966 zener barrier, 2-channel AC version, 50 mA fuse, maximum series resistance 166 Ω, 35 mm DIN rail mounting.",
    "brand": "Pepperl+Fuchs",
    "model": "Z966",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/pepperlfuchs-z966/9068.jpg",
    "series": "",
    "status": "instock",
    "overview": "The Pepperl+Fuchs Z966 is a two-channel zener barrier for limiting excessive energy transfer from safe-area equipment into hazardous-area circuits. This AC-version device requires selection against the complete circuit and applicable approval documents. Confirm the exact model, grounding arrangement and offered unit details before making a replacement decision.([files.pepperl-fuchs.com](https://files.pepperl-fuchs.com/webcat/navi/productInfo/pds/071801_eng.pdf))",
    "sell_price": 88.17,
    "overview_ru": "Pepperl+Fuchs Z966 — двухканальный стабилитронный барьер искрозащиты версии AC. Он ограничивает передачу недопустимо высокой энергии из безопасной зоны во взрывоопасную. При подборе проверяют не только обозначение, но и документацию всей цепи, заземление и условия действующих для установки разрешительных документов. До заказа необходимо подтвердить исполнение и сведения о предлагаемом экземпляре.([files.pepperl-fuchs.com](https://files.pepperl-fuchs.com/webcat/navi/productInfo/pds/071801_eng.pdf))",
    "price_source": "erp:quote",
    "compatibility": [
      {
        "from": "Z966.F",
        "note": "不作为已确认替代品。其官方数据表列串联电阻最大 169 Ω、熔断器 63 mA，并带可更换后备熔断器；与 Z966 的最大 166 Ω、50 mA 不同。替换须重新核对证书、回路及端子。S01、S02。"
      }
    ],
    "meta_description": "Check Pepperl+Fuchs Z966 specifications, wiring and selection requirements. Request a quote from Fouwell.",
    "meta_description_ru": "Pepperl+Fuchs Z966: характеристики, схема подключения и проверка условий применения. Отправьте запрос цены в Fouwell.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "sensors",
    "faq": [
      {
        "a": "Their main output interfaces differ: C denotes current output, while R denotes relay output. This prevents assuming direct interchangeability.",
        "q": "What is the key difference between DTK4896C12 and DTK4896R12?"
      },
      {
        "a": "No. It describes the front panel. The cited 4896 cutout is 44.5 x 91.5 mm; check the applicable drawing before installation.",
        "q": "Does 48 x 96 mm describe the cutout?"
      },
      {
        "a": "Here it identifies the main control output. Sensor selection must be checked separately against the manual.",
        "q": "Is 4-20 mA the temperature input?"
      },
      {
        "a": "Send the sensor type, process range, supply, wiring diagram, output receiving-device details and communication settings.",
        "q": "Which site details help with a compatibility review?"
      },
      {
        "a": "No. Availability, condition, accessories, delivery and warranty terms are confirmed for the specific offer.",
        "q": "Can I rely on this page for immediate stock or a fixed warranty?"
      },
      {
        "a": "Visit [Fouwell](https://www.fouwell.com/) and use the enquiry entry with the complete model, required quantity and destination.",
        "q": "How do I request a Fouwell quotation?"
      }
    ],
    "spec": "DTK-series temperature controller, 48 x 96 mm front panel, 4-20 mA main output, RS485, two alarm outputs; 100-240 VAC +/-10%, 50/60 Hz.",
    "brand": "Delta",
    "model": "DTK4896C12",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/delta-dtk4896c12/9062.jpg",
    "series": "",
    "status": "instock",
    "overview": "The Delta DTK4896C12 is a panel-mount temperature controller for equipment requiring a current-output temperature-control interface. It combines a 48 x 96 mm front panel, 4-20 mA main output, RS485 and two alarm outputs. Evaluate the sensor, supply, receiving interface and installation dimensions before selecting it for a new or replacement application.([es.co.th](https://www.es.co.th/Documents/DTK-R1.PDF))",
    "sell_price": 29.66,
    "overview_ru": "Delta DTK4896C12 — панельный регулятор температуры для оборудования с токовым управляющим интерфейсом. В этой конфигурации предусмотрены основной выход 4–20 мА, связь RS485 и два выхода сигнализации. Размер лицевой панели составляет 48 × 96 мм. При подборе для новой установки или замены необходимо проверить датчик, питание, принимающее устройство, монтажный вырез и схему подключения.([es.co.th](https://www.es.co.th/Documents/DTK-R1.PDF))",
    "price_source": "erp:quote",
    "compatibility": [
      {
        "from": "DTK4896R12",
        "note": "同系列、相同面板尺寸及通信/报警选项，但 R 为继电器主输出，C 为 4–20 mA 主输出；不能据此认定直接互换。需重新核对被控设备接口和接线。S01"
      },
      {
        "from": "DTK4896V12",
        "note": "同系列、相同面板尺寸及通信/报警选项，但 V 为电压脉冲主输出，与 C 型电流输出不同；没有直接替代确认。S01"
      }
    ],
    "meta_description": "48 x 96 mm PID temperature controller with 4-20 mA output, RS485 and two alarm outputs. Confirm sensor and supply before ordering.",
    "meta_description_ru": "Delta DTK4896C12: 48 × 96 мм, 4–20 мА, RS485, 2 выхода сигнализации.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "The manufacturer specifies conductors and dielectrics. A particular material and geometry still require suitability assessment.([ia.omron.com](https://www.ia.omron.com/products/family/470/specification.html))",
        "q": "What does this sensor detect?"
      },
      {
        "a": "State the rated 12–24 VDC supply separately from the 10–30 VDC operating range.([fa.omron.co.jp](https://www.fa.omron.co.jp/product/item/E2K-C25MF1_2M/en/))",
        "q": "What supply should I specify?"
      },
      {
        "a": "Do not assume the standard-target distance applies. Provide the target material, dimensions, mounting and required gap for evaluation.([ia.omron.com](https://www.ia.omron.com/data_pdf/cat/e2k-c_ds_e_6_5_csm457.pdf))",
        "q": "Does the sensing distance apply to my plastic target?"
      },
      {
        "a": "Compare the complete label, PNP/NO output, supply, wiring, cable and mounting conditions. Similar suffixes are not automatic equivalents.([ia.omron.com](https://www.ia.omron.com/products/family/470/lineup.html))",
        "q": "How should I evaluate a replacement?"
      },
      {
        "a": "No. Obtain confirmation for the specific offer before ordering.",
        "q": "Are stock, condition and warranty confirmed on this page?"
      },
      {
        "a": "Use the inquiry entry at [Fouwell](https://www.fouwell.com/). Include the complete model, quantity, destination and any mandatory technical or documentation requirements.",
        "q": "How do I ask Fouwell for a quotation?"
      }
    ],
    "spec": "Capacitive proximity sensor, PNP NO, DC 3-wire; 12–24 VDC rated supply, 25 mm sensing distance with the standard target, 3–25 mm adjustment range; standard 2 m cable.",
    "brand": "OMRON",
    "model": "E2K-C25MF1",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/omron-e2k-c25mf1/9203.jpg",
    "series": "",
    "status": "instock",
    "overview": "The OMRON E2K-C25MF1 is a capacitive proximity sensor for detecting conductors and dielectrics. It uses a PNP normally open output. Buyers should match the electrical interface, target material, sensing gap and cable configuration before selecting it for a machine or maintenance requirement.([automation.omron.com](https://automation.omron.com/en/us/products/family/E2K-C/e2k-c25mf1))",
    "sell_price": 5.61,
    "overview_ru": "OMRON E2K-C25MF1 — ёмкостный датчик приближения с выходом PNP NO для обнаружения проводников и диэлектриков. При подборе запасной части необходимо проверить не только маркировку, но и вход контроллера, материал объекта, рабочий зазор и длину кабеля. Пригодность для конкретной установки подтверждается с учётом условий монтажа и испытаний с реальным объектом.([automation.omron.com](https://automation.omron.com/en/us/products/family/E2K-C/e2k-c25mf1))",
    "price_source": "erp:quote",
    "compatibility": [
      {
        "from": "E2K-C25MF1 2M",
        "note": "官方列出的标准 2 m 配置，与输入基础型号对应；这不是对未见实物的批次确认。S01、S04"
      },
      {
        "from": "E2K-C25MF2 2M",
        "note": "同系列 PNP 常闭 NC 型，与目标型号的常开 NO 逻辑不同；不作为直接替代品。S04"
      },
      {
        "from": "E2K-C25ME1 2M",
        "note": "同系列 NPN 常开 NO 型，与目标型号 PNP 输出不同；未经控制器与接线核对不能替代。S04"
      }
    ],
    "meta_description": "OMRON E2K-C25MF1 capacitive sensor with PNP NO output. Check sensing conditions and request a quote.",
    "meta_description_ru": "OMRON E2K-C25MF1: PNP NO, 12–24 VDC, 25 мм. Подбор по материалу объекта и условиям монтажа.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "controllers",
    "faq": [
      {
        "a": "It is an ET 200S digital input electronic module. It should not be selected as a standalone CPU. ([cache.industry.siemens.com](https://cache.industry.siemens.com/dl/files/564/25511564/att_107651/v1/et200s_8di_dc24v_manual_en-US_en-US.pdf#page=1))",
        "q": "Is 6ES71314BF000AA0 a CPU or an input module?"
      },
      {
        "a": "The manufacturer format is 6ES7131-4BF00-0AA0. Use the full number when comparing documents and labels.",
        "q": "Why does the manual show a differently formatted number?"
      },
      {
        "a": "Check the terminal module, interface order number, firmware requirements and sensor wiring against the manual.",
        "q": "What should I check besides voltage and channel count?"
      },
      {
        "a": "No replacement equivalence is established on this page. Request a documented engineering comparison before accepting an alternative.",
        "q": "Is another suffix an approved replacement?"
      },
      {
        "a": "No. Confirm the proposed item and commercial conditions in the quotation.",
        "q": "Are stock, condition and delivery guaranteed by this page?"
      },
      {
        "a": "Visit [Fouwell](https://www.fouwell.com/) and provide the complete part number, required quantity, station details and delivery destination.",
        "q": "How do I request a quotation?"
      }
    ],
    "spec": "SIMATIC ET 200S digital input electronic module, 8DI, 24 V DC nominal input, 15 mm width; manufacturer part number 6ES7131-4BF00-0AA0.",
    "brand": "Siemens",
    "model": "6ES71314BF000AA0",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/siemens-6es71314bf000aa0/9191.jpg",
    "series": "",
    "status": "instock",
    "overview": "The Siemens 6ES71314BF000AA0 is an ET 200S digital input electronic module for a compatible distributed I/O station. Identified by manufacturer part number 6ES7131-4BF00-0AA0, it provides eight inputs rated at 24 V DC. It is not a PLC CPU; check terminal and interface requirements before ordering. ([cache.industry.siemens.com](https://cache.industry.siemens.com/dl/files/564/25511564/att_107651/v1/et200s_8di_dc24v_manual_en-US_en-US.pdf#page=1))",
    "sell_price": 12.82,
    "overview_ru": "Siemens 6ES71314BF000AA0 — электронный модуль дискретных входов системы ET 200S, а не центральный процессор ПЛК. Артикул изготовителя: 6ES7131-4BF00-0AA0. Модуль имеет восемь входов с номинальным напряжением 24 В DC. Перед закупкой необходимо сверить терминальный модуль, интерфейсный модуль и требования к версии прошивки с документацией установленной станции. ([cache.industry.siemens.com](https://cache.industry.siemens.com/dl/files/564/25511564/att_107651/v1/et200s_8di_dc24v_manual_en-US_en-US.pdf#page=1))",
    "price_source": "erp:quote",
    "compatibility": [
      {
        "from": "6ES7131-4BF00-0AA0",
        "note": "以下均为配套端子模块，不是替代输入模块：弹簧端子 TM-E15C26-A1（6ES7193-4CA50-0AA0）、TM-E15C24-01（6ES7193-4CB30-0AA0）；螺钉端子 TM-E15S26-A1（6ES7193-4CA40-0AA0）、TM-E15S24-01（6ES7193-4CB20-0AA0）；Fast Connect 端子 TM-E15N26-A1（6ES7193-4CA80-0AA0）、TM-E15N24-01（6ES7193-4CB70-0AA0）。依据 S01 第 8 页；不能据此推断其他后缀可直接替换。"
      }
    ],
    "meta_description": "Siemens 6ES71314BF000AA0: ET 200S, 8DI, 24 V DC, 15 mm. Confirm terminal module and interface compatibility.",
    "meta_description_ru": "Siemens 6ES71314BF000AA0: 8 входов, 24 В DC, ширина 15 мм. Проверьте совместимость перед заказом.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "drives",
    "faq": [
      {
        "a": "No. It is the V20 Smart Access Web server module, accessed from a supported wireless device and browser.",
        "q": "Is this an operator display?"
      },
      {
        "a": "Those functions are documented. Review the applicable procedure and the suitability of the backup for the target converter before restoring settings.",
        "q": "Can it perform parameter backup and restore?"
      },
      {
        "a": "The 3.93-or-later condition applies to the V20 converter when using Smart Access for control; it is not a statement that every supplied module has a particular firmware installed.",
        "q": "What does the firmware requirement apply to?"
      },
      {
        "a": "No. The manufacturer limits the module to commissioning use.",
        "q": "Is permanent attachment allowed?"
      },
      {
        "a": "No. Request unit-specific confirmation of availability, condition, warranty, delivery, and supplied items.",
        "q": "Are stock and warranty confirmed on this page?"
      },
      {
        "a": "Visit [the Fouwell homepage](https://www.fouwell.com/) and provide 6SL3255-0VA00-5AA0, quantity, destination, converter details, and documentation requirements.",
        "q": "How do I send Fouwell an inquiry?"
      }
    ],
    "spec": "SINAMICS V20 Smart Access Wi-Fi web server module; commissioning only. Converter control requires V20 firmware 3.93 or later, subject to configuration verification.",
    "brand": "Siemens",
    "model": "6SL3255-0VA00-5AA0",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/siemens-6sl3255-0va00-5aa0/9197.jpg",
    "series": "",
    "status": "instock",
    "overview": "The Siemens 6SL3255-0VA00-5AA0 is a SINAMICS V20 Smart Access module for wireless, browser-based commissioning. It supports setup and service tasks on a suitable V20 converter. Before purchase, check the converter firmware, module revision, and intended use: this accessory is not designed to remain connected permanently.",
    "sell_price": 101.45,
    "overview_ru": "Siemens 6SL3255-0VA00-5AA0 — модуль SINAMICS V20 Smart Access для беспроводного доступа к преобразователю через браузер при наладке. Это дополнительный модуль, а не сам преобразователь частоты. При подборе проверьте версию прошивки V20 и исполнение модуля. Постоянное подключение не допускается; условия поставки и комплектность согласовываются для конкретного предложения.",
    "price_source": "erp:reference",
    "compatibility": [
      {
        "from": "SINAMICS V20 变频器",
        "note": "属于该系列的配套 Smart Access 选件；控制功能按 12/2024 手册要求变频器固件 3.93 或更高版本。仍须核对实际设备与模块版本；此项为配套关系，不是变频器替代关系。S02。"
      }
    ],
    "meta_description": "Siemens 6SL3255-0VA00-5AA0 V20 Smart Access module. Check converter firmware, commissioning use and selection details before requesting a quote.",
    "meta_description_ru": "Модуль Siemens 6SL3255-0VA00-5AA0 для SINAMICS V20. Подбор по версии прошивки и задаче наладки.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "The complete SMC ordering code SY3140-5FU-Q, not an unspecified valve assembly.",
        "q": "What is this page identifying?"
      },
      {
        "a": "24 VDC; the installed interface still needs checking.",
        "q": "What supply rating is recorded?"
      },
      {
        "a": "No. Obtain the full base code and compare the configuration.",
        "q": "Can I select it from the series name alone?"
      },
      {
        "a": "Resolve the manual override description and check the required installation accessories.",
        "q": "What needs special confirmation?"
      },
      {
        "a": "Visit [Fouwell](https://www.fouwell.com/) and submit the ordering code, quantity, destination and assembly details.",
        "q": "How do I start an inquiry?"
      }
    ],
    "spec": "SMC SY3140-5FU-Q solenoid valve, 24 VDC; verify the base interface and manual override configuration before selection.",
    "brand": "SMC",
    "model": "SY3140-5FU-Q",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/smc-sy3140-5fu-q/9074.jpg",
    "series": "",
    "status": "instock",
    "overview": "The SMC SY3140-5FU-Q is a solenoid valve identified for a documented pneumatic manifold configuration. This page helps buyers prepare an accurate selection or replacement inquiry. Match the complete ordering code, check the installed base and wiring, and confirm application conditions before approving a purchase.",
    "sell_price": 108,
    "overview_ru": "SMC SY3140-5FU-Q — электромагнитный клапан для оценки в составе соответствующего пневматического распределительного блока. При закупке важно сверять полный артикул, а не только напряжение питания. Подготовьте обозначение основания, данные электрического подключения и условия работы: это позволит предметно проверить предлагаемое исполнение до согласования заказа и уточнить необходимую комплектацию поставки.",
    "price_source": "erp:manual",
    "meta_description": "Review the SMC SY3140-5FU-Q valve identity and 24 VDC rating. Check the manifold interface and complete suffix before requesting a quotation.",
    "meta_description_ru": "Подбор SMC SY3140-5FU-Q: проверьте полный артикул, основание и электрический интерфейс. Для запроса цены подготовьте количество и данные установленного узла.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "controllers",
    "faq": [
      {
        "a": "No. It is an input extension module used with a supported controller configuration.",
        "q": "Is this a complete PLC?"
      },
      {
        "a": "Send FX5-16EX/ES with the full suffix and, where available, a readable installed-module label.",
        "q": "Which identification should I send?"
      },
      {
        "a": "The complete CPU model, installed extensions, power allocation and signal-wiring arrangement.",
        "q": "What does a compatibility check require?"
      },
      {
        "a": "No. CPU scan and application behavior must be considered separately.",
        "q": "Can the published module response be used as total system response?"
      },
      {
        "a": "No. Request current commercial terms for your quantity and destination.",
        "q": "Are price and delivery guaranteed by this page?"
      },
      {
        "a": "Visit [Fouwell's homepage](https://www.fouwell.com/) and provide the complete model, quantity and configuration details.",
        "q": "How do I enquire through Fouwell?"
      }
    ],
    "spec": "MELSEC iQ-F digital input extension module with 16 sink/source inputs, 24 V DC input signal voltage (+20% / -15%) and M3 screw terminals.",
    "brand": "Mitsubishi Electric",
    "model": "FX5-16EX/ES",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/mitsubishi-electric-fx5-16ex-es/11904.jpg",
    "series": "",
    "status": "instock",
    "overview": "The Mitsubishi Electric FX5-16EX/ES is a digital input extension module for supported MELSEC control configurations. It is intended for adding discrete signal inputs, not for standalone program execution. Before ordering, verify the CPU model, expansion arrangement, power budget and sensor wiring, including any conversion module required for the connection.",
    "sell_price": 48.09,
    "overview_ru": "Mitsubishi Electric FX5-16EX/ES — модуль расширения дискретных входов для совместимых конфигураций MELSEC. Он не заменяет процессорный модуль и не выполняет программу автономно. Для подбора необходимо проверить точную модель CPU, состав расширений, доступную мощность питания и схему подключения датчиков. При заказе для ремонта также следует сверить полное обозначение установленного модуля, включая суффикс /ES.",
    "price_source": "erp:quote",
    "compatibility": [
      {
        "from": "FX5UJ、FX5U CPU模块",
        "note": "官方列为适用CPU范围；仍须按完整CPU型号核对扩展数量、电源预算及系统配置，不是CPU替代件。"
      },
      {
        "from": "FX5UC CPU模块",
        "note": "官方说明连接时需要FX5-CNV-IFC或FX5-C1PS-5V；不能按无转换模块直接连接处理。"
      },
      {
        "from": "MX控制器MX-F型号",
        "note": "日本规格页列为适用范围；连接时需要FX5-CNV-IFC或FX5-C1PS-5V，具体系统配置另行核对。"
      },
      {
        "from": "FX2N-16EX-ES/UL",
        "note": "欧洲目录列在Predecessor字段；这不证明接线、机械、电气或跨系列系统可直接互换，不作为即插即用替代承诺。"
      }
    ],
    "meta_description": "Review the Mitsubishi Electric FX5-16EX/ES input module, wiring requirements and CPU selection notes. Send your configuration to Fouwell for a quote.",
    "meta_description_ru": "Подбор модуля FX5-16EX/ES: характеристики, подключение и проверка конфигурации MELSEC iQ-F. Отправьте Fouwell модель CPU и количество для запроса цены.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "A Siemens circuit breaker documented for transformer protection.",
        "q": "What is this product?"
      },
      {
        "a": "Use the full model and a readable original-device label, including any additional markings.",
        "q": "How should I identify the requested unit?"
      },
      {
        "a": "No. Release characteristics and circuit conditions also require assessment.",
        "q": "Can a current-range match prove suitability?"
      },
      {
        "a": "No. Confirm electrical, mechanical and accessory compatibility first.",
        "q": "Can I order a successor without further checks?"
      },
      {
        "a": "No. Those details are specific to the unit offered at quotation.",
        "q": "Does this page confirm stock or condition?"
      },
      {
        "a": "Visit [Fouwell](https://www.fouwell.com/) and provide the model, quantity, destination and technical requirements.",
        "q": "How do I enquire?"
      }
    ],
    "spec": "Siemens SIRIUS S0 transformer protection circuit breaker, 3 poles, adjustable overload release 7-10 A, short-circuit release 208 A, CLASS 10, screw terminals.",
    "brand": "Siemens",
    "model": "3RV1421-1JA10",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/siemens-3rv1421-1ja10/9080.jpg",
    "series": "",
    "status": "instock",
    "overview": "Siemens 3RV1421-1JA10 is a transformer protection circuit breaker for buyers identifying an existing component or preparing a replacement enquiry. Start with the complete order number, then check the transformer data and circuit conditions. Installation compatibility and the condition of any offered unit must be confirmed before purchase.",
    "sell_price": 44.89,
    "overview_ru": "Siemens 3RV1421-1JA10 — автоматический выключатель для защиты трансформатора. При подборе запасной части важно сверить полный артикул, данные трансформатора и параметры цепи, а не только диапазон тока. Для оценки замены подготовьте маркировку установленного аппарата и сведения о дополнительных элементах. Совместимость, состояние предлагаемого изделия и условия поставки необходимо подтвердить до заказа.",
    "price_source": "erp:quote",
    "compatibility": [
      {
        "from": "3RV1421-1JA10",
        "note": "2018 年制造商数据表列 3RV2411-1JA10 为首选后继型号；不等于直接互换，须复核尺寸、端子、附件和保护配合。"
      }
    ],
    "meta_description": "Identify Siemens 3RV1421-1JA10 and prepare a transformer protection enquiry. Review release settings, installation and replacement requirements before ordering.",
    "meta_description_ru": "Подбор Siemens 3RV1421-1JA10: проверка назначения, параметров расцепителей и условий замены. Укажите данные трансформатора и количество для запроса.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "It is an external-pilot solenoid configuration in the VNA two-port process-valve family.",
        "q": "What is SMC VNA211A-15A 5GB?"
      },
      {
        "a": "Product listings use VNA211A-15A-5GB. Confirm the exact designation from the supplied unit's nameplate.",
        "q": "Is the space in the model a confirmed order-code separator?"
      },
      {
        "a": "No. Its position matters: B within GB identifies the manual override, while a separate bracket suffix is a different option.",
        "q": "Does the B suffix always mean a bracket?"
      },
      {
        "a": "Check the medium, temperature, main-line pressure, pilot supply, electrical configuration and installation fit against the catalog.",
        "q": "What should be checked for application suitability?"
      },
      {
        "a": "No. A documented configuration comparison is required; no direct replacement has been confirmed here.",
        "q": "Is a similar model automatically interchangeable?"
      },
      {
        "a": "Visit [Fouwell](https://www.fouwell.com/) and submit the full model, label photograph, quantity and destination.",
        "q": "How do I request a quotation?"
      }
    ],
    "spec": "SMC VNA two-port process valve; external pilot solenoid, normally closed, Rc 1/2, 24 VDC, NBR seals.",
    "brand": "SMC",
    "model": "VNA211A-15A 5GB",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/smc-vna211a-15a-5gb/9098.jpg",
    "series": "",
    "status": "instock",
    "overview": "SMC VNA211A-15A 5GB is a two-port process valve for compressed-air and air-hydro circuit evaluation. Selection depends on the complete order code, medium, pilot-air supply and installation details. Use the installed nameplate to confirm the configuration before requesting a replacement or procurement quotation. It is not intended for water service.",
    "sell_price": 88.17,
    "overview_ru": "SMC VNA211A-15A 5GB — двухходовой клапан для управления контурами сжатого воздуха и пневмогидравлическими системами. Перед закупкой необходимо сверить полное обозначение на шильдике, рабочую среду, параметры пилотного воздуха и монтажные условия. Клапан не является позиционером. Применение с водой не допускается; окончательную пригодность для конкретного контура следует подтвердить по документации производителя.",
    "price_source": "erp:quote",
    "meta_description": "Review SMC VNA211A-15A 5GB identification, configuration checks and procurement requirements. Send a full label photo and operating conditions for quotation.",
    "meta_description_ru": "Проверка обозначения SMC VNA211A-15A 5GB перед закупкой: исполнение, условия применения и данные для запроса цены. Подготовьте фото шильдика и параметры контура.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "It is the manufacturer part number corresponding to CPE18-M1H-5L-1/4; include both in the inquiry.",
        "q": "Is 163142 the same identifier as the full model?"
      },
      {
        "a": "No. The verified internal-pilot operating range starts at 2.5 bar.",
        "q": "Does the pressure range mean it can operate from zero pressure?"
      },
      {
        "a": "No. Function, voltage, pilot arrangement, routing and mounting must also match the circuit.",
        "q": "Can I choose by thread size alone?"
      },
      {
        "a": "No. The 220 g entry is product weight; packaged weight requires a separate check.",
        "q": "Does the catalog weight include shipping packaging?"
      },
      {
        "a": "No. Request written confirmation of the offered package and commercial conditions.",
        "q": "Are availability and accessories guaranteed by this page?"
      },
      {
        "a": "Visit the [Fouwell homepage](https://www.fouwell.com/) and submit the model, quantity, destination and selection requirements.",
        "q": "How do I inquire through Fouwell?"
      }
    ],
    "spec": "CPE18 pneumatic solenoid valve, part 163142; 5/2-way single solenoid, 24 V DC, G1/4, internal pilot air, 2.5–10 bar.",
    "brand": "Festo",
    "model": "CPE18-M1H-5L-1/4",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/festo-cpe18-m1h-5l-1-4/9124.jpg",
    "series": "",
    "status": "instock",
    "overview": "Festo CPE18-M1H-5L-1/4 is a pneumatic directional-control solenoid valve identified by part number 163142. It is a selection candidate for circuits requiring its verified configuration. Before ordering a replacement, compare the existing valve's electrical supply, pilot-air arrangement, ports and mounting rather than relying on the series name alone.",
    "sell_price": 115.08,
    "overview_ru": "Для подбора пневмораспределителя Festo CPE18-M1H-5L-1/4 используйте полный код и артикул 163142. Это электромагнитный клапан для переключения пневматических линий. При замене важны не только резьба и давление: необходимо сверить питание катушки, схему работы, пилотное питание и монтаж. Применимость к конкретному оборудованию подтверждается после проверки его пневмосхемы и подключения.",
    "price_source": "erp:reference",
    "meta_description": "Check Festo CPE18-M1H-5L-1/4 (163142): 5/2-way single solenoid valve, 24 V DC, G1/4. Review pressure and pilot-air requirements before requesting a quote.",
    "meta_description_ru": "Подбор Festo CPE18-M1H-5L-1/4 (163142): схема 5/2, катушка 24 В DC, резьба G1/4. Сверьте давление, пилотное питание и комплектацию перед заказом.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "drives",
    "faq": [
      {
        "a": "It is an LS Electric iG5A general-purpose AC inverter for motor speed control.",
        "q": "What is the SV004iG5A-4?"
      },
      {
        "a": "No. The manufacturer's motor-capacity condition applies, and motor current, load and control requirements must also be checked.",
        "q": "Does 0.4 kW guarantee compatibility with my motor?"
      },
      {
        "a": "No. Compare the actual supply and nameplate ratings, then follow the corresponding manual.",
        "q": "Is the voltage class enough to approve installation?"
      },
      {
        "a": "Regional documents show different dimensions and weights for this model designation, so confirm the offered unit before planning installation.",
        "q": "Why must the physical version be checked?"
      },
      {
        "a": "Neither is confirmed here. Obtain the test scope and commercial terms in writing before ordering.",
        "q": "Is a tested unit or a particular delivery time guaranteed?"
      },
      {
        "a": "Use the inquiry entry on [Fouwell's website](https://www.fouwell.com/) and include the model, quantity, destination and nameplate photographs.",
        "q": "How do I request a quotation?"
      }
    ],
    "spec": "iG5A general-purpose AC inverter, 0.4 kW applicable motor capacity under the manufacturer's four-pole standard-motor condition, three-phase 400 V class.",
    "brand": "LS Electric",
    "model": "SV004iG5A-4",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/ls-electric-ig5a-sv004ig5a-4/11797.jpg",
    "series": "IG5A",
    "status": "instock",
    "overview": "The LS Electric SV004iG5A-4 is an iG5A general-purpose AC inverter for motor speed control. Its 0.4 kW designation uses the manufacturer's four-pole standard-motor condition. This three-phase 400 V class drive requires motor-current, load and installation-version checks before it is selected for a new application or maintenance replacement.",
    "sell_price": 185.95,
    "overview_ru": "LS Electric SV004iG5A-4 — преобразователь частоты общего назначения серии iG5A для регулирования скорости электродвигателя. Модель относится к трёхфазному классу 400 В. Обозначение 0,4 кВт связано с условием изготовителя для стандартного четырёхполюсного двигателя. Перед покупкой необходимо проверить ток двигателя, нагрузку, параметры сети и исполнение конкретного устройства, особенно при замене привода в существующем шкафу управления.",
    "price_source": "erp:quote",
    "meta_description": "Review the LS Electric SV004iG5A-4 iG5A inverter: 0.4 kW, three-phase 400 V class. Check motor ratings, installation version and quotation requirements.",
    "meta_description_ru": "LS Electric SV004iG5A-4 серии iG5A: 0,4 кВт, трёхфазный класс 400 В. Проверка двигателя, исполнения и условий поставки перед заказом.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "The R431003973 service kit, not a complete cylinder assembly.",
        "q": "What does this page offer information about?"
      },
      {
        "a": "The documented legacy number is P-056556-00005. Compare it with the original label.",
        "q": "Can I identify it using an old reference?"
      },
      {
        "a": "No. Check the complete host-cylinder number and revision.",
        "q": "Is an eight-position description enough to select it?"
      },
      {
        "a": "Not as an itemized list here. Request confirmation for the proposed supply.",
        "q": "Are materials and supplied parts specified?"
      },
      {
        "a": "Visit [Fouwell](https://www.fouwell.com/) and provide the part number, nameplate images, required quantity and destination.",
        "q": "How do I request a quotation?"
      }
    ],
    "spec": "R431003973 pneumatic cylinder repair kit; legacy reference P-056556-00005. Confirm cylinder revision and supplied components before ordering.",
    "brand": "Bosch Rexroth",
    "model": "R431003973",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/bosch-rexroth-r431003973/9142.jpg",
    "series": "",
    "status": "instock",
    "overview": "Bosch Rexroth R431003973 is a pneumatic cylinder repair kit, not a complete actuator. This page supports maintenance buyers checking an existing service-part requirement. Before ordering, provide the cylinder identification, equipment revision and required components so the proposed supply can be checked against the repair task.",
    "sell_price": 216.41,
    "overview_ru": "Bosch Rexroth R431003973 обозначает ремонтный комплект пневмоцилиндра, а не цилиндр в сборе. При подборе для обслуживания важно сверить маркировку установленного узла и состав необходимых деталей. Отправьте фотографию шильдика, сведения об исполнении оборудования и требуемое количество, чтобы проверить соответствие предлагаемого комплекта вашей ремонтной задаче до оформления заказа.",
    "price_source": "erp:quote",
    "compatibility": [
      {
        "from": "P-056556-00005",
        "note": "历史目录列为 R431003973 的旧编号；属于编号对应，不是独立性能升级证明"
      },
      {
        "from": "R431003808",
        "note": "历史目录将 R431003973 指定为其维修包；不是整缸替代型号，实际版本须复核"
      }
    ],
    "meta_description": "Identify Bosch Rexroth R431003973 before ordering. Check the cylinder number, legacy kit reference and required contents with Fouwell.",
    "meta_description_ru": "Проверка ремонтного комплекта R431003973: номер цилиндра, комплектность и маркировка. Отправьте данные оборудования для согласования поставки.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "A Siemens electric actuator for burner air dampers and control valves, with manufacturer part number BPZ:SQM40.281A20.",
        "q": "What does SQM40.281A20 identify?"
      },
      {
        "a": "Yes, the official model table specifies three-position step modulation input.",
        "q": "Does it use three-position control?"
      },
      {
        "a": "No. Check feedback requirements separately before specifying the actuator.",
        "q": "Is a feedback potentiometer included?"
      },
      {
        "a": "Compare the full designation, electrical interface, shaft, rotation, feedback, mounting and travel against the existing installation.",
        "q": "How should I assess replacement suitability?"
      },
      {
        "a": "No. Third-party listings do not establish Fouwell stock, condition or delivery terms.",
        "q": "Can the published listing establish current availability?"
      },
      {
        "a": "Visit [Fouwell](https://www.fouwell.com/) and send the full model, quantity, destination and installation details.",
        "q": "How do I request a quotation?"
      }
    ],
    "spec": "Siemens SQM40.281A20, 230 V AC, 3-position step modulation, shaft No. 1, counterclockwise facing the shaft end, without potentiometer.",
    "brand": "Siemens",
    "model": "SQM40.281A20",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/siemens-sqm40-281a20/11949.jpg",
    "series": "",
    "status": "instock",
    "overview": "The Siemens SQM40.281A20 is an electric actuator for air dampers and control valves on oil and gas burners. This 230 V AC version uses three-position step modulation and is supplied without a potentiometer. Selection requires checking the complete model, shaft connection, rotation and equipment control requirements.",
    "sell_price": 272.52,
    "overview_ru": "Siemens SQM40.281A20 — электропривод для воздушных заслонок и регулирующих клапанов газовых и жидкотопливных горелок. Исполнение рассчитано на питание 230 В AC и трёхпозиционное шаговое управление; потенциометр не установлен. При подборе для ремонта важно сверить полный индекс, соединение вала, направление вращения, требуемый ход и электрический интерфейс системы управления.",
    "price_source": "erp:quote",
    "meta_description": "Compare Siemens SQM40.281A20 actuator specifications, control input and shaft configuration. Send your nameplate and application details for a quotation.",
    "meta_description_ru": "Подбор привода Siemens SQM40.281A20: питание, управление, вал и условия номинальных параметров. Отправьте шильдик и требования для запроса цены.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "controllers",
    "faq": [
      {
        "a": "It is a Siemens SIMATIC S7-1500 front connector, not a CPU.",
        "q": "What is 6ES7592-1BM00-0XB0?"
      },
      {
        "a": "The complete article number, push-in terminals, 40 poles and corresponding 35 mm module-width category.",
        "q": "What are the key selection identifiers?"
      },
      {
        "a": "No. It refers to the matching module width and is not a package measurement.",
        "q": "Does 35 mm describe the shipping package?"
      },
      {
        "a": "No. Check the exact module's accessory list and wiring documentation before proposing a replacement.",
        "q": "Does a similar order number prove compatibility?"
      },
      {
        "a": "No. The catalog describes the standard configuration; verify the actual delivery contents and condition in the quotation.",
        "q": "Are the standard accessories guaranteed for every offered item?"
      },
      {
        "a": "Visit [Fouwell](https://www.fouwell.com/) and provide the full part number, host module number, quantity and destination.",
        "q": "How do I request a quotation?"
      }
    ],
    "spec": "SIMATIC S7-1500 40-pole push-in front connector for corresponding 35 mm wide modules; standard catalog configuration includes four potential bridges.",
    "brand": "Siemens",
    "model": "6ES7592-1BM00-0XB0",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/siemens-simatic-s7-1500-6es7592-1bm00-0xb0/11840.jpg",
    "series": "SIMATIC S7-1500",
    "status": "instock",
    "overview": "Siemens 6ES7592-1BM00-0XB0 is a push-in front connector for corresponding SIMATIC S7-1500 I/O modules. It is a wiring accessory, not a PLC CPU. Use this page to identify the required variant, review module-width selection and prepare an inquiry with your host module number, quantity and delivery requirements.",
    "sell_price": 69.45,
    "overview_ru": "Для закупки Siemens 6ES7592-1BM00-0XB0 сначала проверьте артикул установленного модуля. Это фронтальный соединитель SIMATIC S7-1500 для подключения проводов к соответствующим модулям ввода-вывода, а не процессор PLC. Полный номер исполнения, тип зажимов и ширина модуля помогают исключить ошибку при подборе. Для запроса укажите количество, требуемое состояние изделия и место доставки.",
    "price_source": "erp:reference",
    "compatibility": [
      {
        "from": "6ES7592-1AM00-0XB0",
        "note": "官方目录列为 35 mm 模块用 40 极螺钉端子前连接器；端子形式与目标不同，不据此认定可无条件直接替代。"
      },
      {
        "from": "6ES7592-1BM00-0XA0",
        "note": "官方目录列为 25 mm 模块用推入式前连接器；不能因编号相近认定与本型号通用。"
      }
    ],
    "meta_description": "Review Siemens 6ES7592-1BM00-0XB0 front connector specifications, module-width selection and wiring checks. Send your module number and quantity to Fouwell.",
    "meta_description_ru": "Фронтальный соединитель Siemens 6ES7592-1BM00-0XB0: параметры, проверка совместимости и подготовка запроса. Укажите артикул модуля и количество.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "It is specified for motor protection; suitability for your circuit must be checked against the complete installation.",
        "q": "What is the purpose of this product?"
      },
      {
        "a": "No. Include voltage, nameplate current and starting conditions, and verify protective coordination.",
        "q": "Can I choose it using only the motor's kW rating?"
      },
      {
        "a": "Published breaking-capacity values depend on voltage. Use the rating corresponding to the actual circuit, not a headline maximum.",
        "q": "Why does circuit voltage matter?"
      },
      {
        "a": "No. Obtain an appropriate replacement assessment covering electrical ratings, mounting and accessories.",
        "q": "Can a successor be ordered without further checks?"
      },
      {
        "a": "Confirm the exact unit, condition, accessory scope, availability and commercial terms in writing.",
        "q": "What should be confirmed before ordering?"
      },
      {
        "a": "Visit [Fouwell](https://www.fouwell.com/) and send the order number, quantity, relevant photographs and delivery destination.",
        "q": "How do I start an inquiry?"
      }
    ],
    "spec": "SIRIUS S0 motor protection circuit breaker, CLASS 10, adjustable overload range 4.5–6.3 A, screw terminals.",
    "brand": "Siemens",
    "model": "3RV1021-1GA10",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/siemens-3rv1021-1ga10/9092.jpg",
    "series": "",
    "status": "instock",
    "overview": "The Siemens 3RV1021-1GA10 is a motor protection circuit breaker for assessment in motor protection circuits. For maintenance purchasing, match the full order number to the installed device, then review the motor nameplate, circuit conditions and attached accessories. Fouwell accepts quotation requests with these details to clarify the required supply scope.",
    "sell_price": 41.68,
    "overview_ru": "Siemens 3RV1021-1GA10 — автоматический выключатель для защиты двигателя. При закупке для ремонта важно проверить не только полный артикул, но и параметры двигателя, условия пуска, напряжение цепи и установленные принадлежности. Для запроса предложения подготовьте фотографии маркировки и перечень комплектующих: это поможет уточнить требуемое исполнение и состав поставки до оформления заказа.",
    "price_source": "erp:quote",
    "meta_description": "Identify the Siemens 3RV1021-1GA10 motor protection breaker. Review selection checks and send your motor nameplate, installed accessories and required quantity.",
    "meta_description_ru": "Подбор Siemens 3RV1021-1GA10 по шильдику двигателя и установленным принадлежностям. Отправьте полный артикул, параметры цепи и требуемое количество.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "A Siemens SIRIUS motor protection circuit breaker with an S0 frame.",
        "q": "What is 3RV1021-4AA10?"
      },
      {
        "a": "The documented range is 11-16 A; the setting must be selected for the actual motor and installation.",
        "q": "Can the overload setting be adjusted?"
      },
      {
        "a": "No. The cited value is specified at AC-3, 400 V.",
        "q": "Does the 7.5 kW rating apply at every voltage?"
      },
      {
        "a": "No. Check the complete installation and accessory arrangement before approving a replacement.",
        "q": "Can I order a successor without checking accessories?"
      },
      {
        "a": "Offered-unit identity, condition, quantity, commercial terms and suitability for the circuit.",
        "q": "What should be confirmed before purchase?"
      },
      {
        "a": "Visit [Fouwell](https://www.fouwell.com/) and submit the model, quantity, destination and selection requirements.",
        "q": "How do I request a quotation?"
      }
    ],
    "spec": "Siemens SIRIUS 3RV1021-4AA10 motor protection circuit breaker, S0, 3 poles, CLASS 10, 11-16 A overload adjustment, screw terminals.",
    "brand": "Siemens",
    "model": "3RV1021-4AA10",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/siemens-3rv1021-4aa10/9136.jpg",
    "series": "",
    "status": "instock",
    "overview": "The Siemens 3RV1021-4AA10 is a SIRIUS motor protection circuit breaker for motor protection circuits. Its documented configuration includes an S0 frame, three poles and CLASS 10 overload protection. Use the complete model and motor data to assess suitability; availability and the condition of offered units require quotation confirmation.",
    "sell_price": 63.77,
    "overview_ru": "Siemens 3RV1021-4AA10 — автоматический выключатель SIRIUS для защиты электродвигателей. В исторической документации указаны габарит S0, три полюса и класс расцепления 10. При подборе запасной части необходимо сверить полный артикул, данные двигателя, условия пуска и установленную аппаратуру. Наличие, состояние предлагаемого изделия и условия поставки подтверждаются отдельно при согласовании предложения с поставщиком.",
    "price_source": "erp:reference",
    "compatibility": [
      {
        "from": "3RV1021-4AA10",
        "note": "S01 历史制造商数据表列出优选后继型号 3RV2021-4AA10；该信息不是直接互换证明。替换前由电气工程师核对安装尺寸、附件、接线、保护参数及组合协调。"
      }
    ],
    "meta_description": "Siemens 3RV1021-4AA10 motor protection circuit breaker: 11-16 A, Class 10, S0. Check selection details and request a quotation.",
    "meta_description_ru": "Siemens 3RV1021-4AA10: автомат защиты двигателя S0, 11–16 А, класс 10. Сверьте параметры цепи и комплектацию перед запросом цены.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "It is a circuit breaker designed for motor protection; suitability for a specific installation still requires selection checks.",
        "q": "What is the Siemens 3RV1031-4DA10 used for?"
      },
      {
        "a": "The documented adjustable range is 18-25 A.",
        "q": "What is its overload setting range?"
      },
      {
        "a": "It identifies the documented trip class. Compare it with the motor starting requirements instead of selecting by current range alone.",
        "q": "What does Class 10 identify?"
      },
      {
        "a": "No. The documented rating is 11 kW at 400 V under AC-3.",
        "q": "Is the 11 kW rating universal?"
      },
      {
        "a": "No. It is named as a preferred successor in an archived datasheet; interfaces, accessories and protection coordination must be checked.",
        "q": "Is 3RV2031-4DA10 an automatic drop-in replacement?"
      },
      {
        "a": "Send the complete model, quantity, destination and device details through the enquiry entry on the [Fouwell website](https://www.fouwell.com/).",
        "q": "How do I request a quotation?"
      }
    ],
    "spec": "SIRIUS motor protection circuit breaker, size S2, 3 poles, 18-25 A overload adjustment, Class 10, 325 A short-circuit release, screw terminals.",
    "brand": "Siemens",
    "model": "3RV1031-4DA10",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/siemens-3rv1031-4da10/9086.jpg",
    "series": "",
    "status": "instock",
    "overview": "The Siemens 3RV1031-4DA10 is a SIRIUS motor protection circuit breaker with an adjustable overload release. It is intended for motor protection duties assessed against the motor and supply conditions. For an existing installation, match the complete order number and review connections, accessories and protection requirements before ordering.",
    "sell_price": 104.2,
    "overview_ru": "Siemens 3RV1031-4DA10 — автоматический выключатель SIRIUS для защиты двигателя с регулируемым расцепителем перегрузки. При подборе запасной части необходимо сверить полный артикул, ток двигателя, напряжение сети и установленные принадлежности. Совпадение диапазона тока само по себе не подтверждает взаимозаменяемость: отдельно проверяются монтаж, подключение и согласование защиты конкретной цепи.",
    "price_source": "erp:quote",
    "compatibility": [
      {
        "from": "3RV1031-4DA10",
        "note": "S01、S02 历史制造商数据表列出优选后继型号 3RV2031-4DA10。该关系仅为后继选型线索，不证明尺寸、附件、接线及保护协调完全兼容，须工程复核。"
      }
    ],
    "meta_description": "Siemens 3RV1031-4DA10: SIRIUS motor protection circuit breaker, 18-25 A, Class 10, size S2. Review selection details and request a quotation.",
    "meta_description_ru": "Siemens 3RV1031-4DA10: автомат защиты двигателя SIRIUS, 18–25 А, класс 10, типоразмер S2. Параметры выбора и запрос предложения.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "No. It is a configurable SRAM memory extension used with relevant processors.",
        "q": "Is TSXMRPC001M a processor?"
      },
      {
        "a": "The official document entry lists 192–1024 kB, depending on configuration.",
        "q": "What application capacity is documented?"
      },
      {
        "a": "Historical documentation presents it as a configurable data-storage range. Confirm the actual allocation rather than combining both memory maxima.",
        "q": "Why does the data capacity run from 832 to 0 kB?"
      },
      {
        "a": "No interchangeable substitute is established here. Check the complete CPU, software version and manufacturer compatibility information.",
        "q": "Can another SRAM card be used instead?"
      },
      {
        "a": "Visit [Fouwell](https://www.fouwell.com/) and submit TSXMRPC001M, CPU details, quantity, destination and any condition requirements.",
        "q": "How do I request a quotation?"
      }
    ],
    "spec": "Modicon Premium configurable SRAM processor memory extension; 192–1024 kB application memory, with application/data allocation to be checked.",
    "brand": "Schneider Electric",
    "model": "TSXMRPC001M",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/schneider-electric-tsxmrpc001m/11679.jpg",
    "series": "",
    "status": "instock",
    "overview": "Schneider Electric TSXMRPC001M is a configurable SRAM memory extension for Modicon Premium processors. Its documented application-memory range is 192–1024 kB. For an existing system or a memory-selection enquiry, confirm the complete CPU reference, software version and application/data allocation before treating this card as a suitable match.",
    "sell_price": 641.22,
    "overview_ru": "TSXMRPC001M Schneider Electric — конфигурируемое расширение памяти SRAM для процессоров Modicon Premium. В официальном описании указан диапазон памяти приложения 192–1024 kB. При подборе для существующего оборудования необходимо сверить полный артикул процессора, версию программного обеспечения и распределение памяти между приложением и данными. Совпадение ёмкости само по себе не подтверждает совместимость.",
    "price_source": "erp:quote",
    "compatibility": [
      {
        "from": "TSX57C.",
        "note": "历史数据表列于 Product compatibility；点号为原资料写法，不代表已核准任意完整 CPU 型号"
      },
      {
        "from": "TSX570. 至 TSX576.",
        "note": "历史数据表所列处理器范围；具体完整编号、软件及项目配置仍需核对"
      },
      {
        "from": "TSXPCI572./3.",
        "note": "历史数据表所列兼容范围；不是替代内存卡型号，也不是无条件互换承诺"
      }
    ],
    "meta_description": "Explore Schneider Electric TSXMRPC001M configurable SRAM memory for Modicon Premium. Check processor reference and application/data allocation before requesting a quote.",
    "meta_description_ru": "Подбор Schneider Electric TSXMRPC001M для Modicon Premium: память SRAM для приложения и файлов. Уточните модель процессора и распределение памяти перед заказом.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "controllers",
    "faq": [
      {
        "a": "It is the reference supplied for a Siemens I/O module enquiry; its exact manufacturer identity remains unverified.",
        "q": "What is 6ES7332-SHD01-0AB0?"
      },
      {
        "a": "The supplied number differs from a similar reference in Siemens documentation, and similarity does not establish equivalence.",
        "q": "Why is the S-versus-5 distinction important?"
      },
      {
        "a": "Not as specifications for this supplied reference without first verifying that the physical item's order number matches.",
        "q": "Can I use specifications for 6ES7332-5HD01-0AB0?"
      },
      {
        "a": "Provide the full nameplate, installed controller and rack references, hardware version and required signal details. Compatibility must then be checked against the correct documentation.",
        "q": "What is needed for replacement selection?"
      },
      {
        "a": "No. Request current availability and written commercial terms after the item has been identified.",
        "q": "Is stock or a delivery time confirmed?"
      },
      {
        "a": "Start at [Fouwell](https://www.fouwell.com/) and send the full reference, readable label photographs, required quantity and destination.",
        "q": "How do I contact Fouwell about this reference?"
      }
    ],
    "spec": "Supplied as a Siemens I/O module; verify the complete order number and matching manufacturer specifications before selection.",
    "brand": "Siemens",
    "model": "6ES7332-SHD01-0AB0",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/siemens-6es7332-shd01-0ab0/9209.jpg",
    "series": "",
    "status": "instock",
    "overview": "Siemens 6ES7332-SHD01-0AB0 is the reference supplied for an I/O module enquiry. Its exact manufacturer identity requires verification before technical selection. Use this page to prepare an identification request with nameplate photographs, installed system details and quantity; do not assume ratings or compatibility from a similar order number.",
    "sell_price": 385.57,
    "overview_ru": "В исходном запросе Siemens 6ES7332-SHD01-0AB0 указан как модуль ввода-вывода. До подбора необходимо подтвердить полный артикул изготовителя по шильдику. Подготовьте фотографии маркировки, сведения об установленном контроллере и стойке, а также требуемое количество. Характеристики похожего артикула нельзя автоматически переносить на эту позицию, а совместимость следует проверять только после идентификации.",
    "price_source": "erp:manual",
    "compatibility": [
      {
        "from": "6ES7332-SHD01-0AB0",
        "note": "未确认与 6ES7332-5HD01-0AB0 为同一订货号，也未确认兼容或替代关系；不得据近似字符直接替换。"
      }
    ],
    "meta_description": "Verify the supplied Siemens 6ES7332-SHD01-0AB0 reference before selection. Send a nameplate photo, system details and quantity for an enquiry.",
    "meta_description_ru": "Уточните артикул Siemens 6ES7332-SHD01-0AB0 до подбора модуля. Для запроса подготовьте фото шильдика, данные системы и количество.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "controllers",
    "faq": [
      {
        "a": "It adds temperature-control functions to a supported PLC system; it does not replace the main controller.",
        "q": "What distinguishes this item from a PLC CPU?"
      },
      {
        "a": "Confirm the sensor type, wiring, range and channel settings against the module documentation.",
        "q": "What should I check about the sensors?"
      },
      {
        "a": "No. Check the complete CPU designation, version, extension interfaces and available system capacity.",
        "q": "Can I select it from the series name alone?"
      },
      {
        "a": "Provide identification photos and retain the original wiring, program and configuration backup for engineering review.",
        "q": "What is needed for a same-model spare?"
      },
      {
        "a": "No. Current supply and all commercial terms must be confirmed for the offered unit.",
        "q": "Does a catalogue entry prove availability?"
      },
      {
        "a": "Open the [Fouwell homepage](https://www.fouwell.com/) and send FX3U-4LC, quantity, destination and the relevant system details.",
        "q": "How do I request a quotation?"
      }
    ],
    "spec": "MELSEC-F temperature control expansion block with 4 sensor-input channels, 4 built-in transistor outputs and 4 CT inputs; PLC configuration must be checked.",
    "brand": "Mitsubishi Electric",
    "model": "FX3U-4LC",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/mitsubishi-electric-fx3u-4lc/9215.jpg",
    "series": "",
    "status": "instock",
    "overview": "The Mitsubishi Electric FX3U-4LC is a temperature control expansion block for compatible PLC systems, not a standalone CPU. It is relevant to buyers specifying temperature regulation or maintaining an existing installation. Before ordering, check the CPU version, sensor configuration, output allocation and the identity of the offered unit.",
    "sell_price": 176.34,
    "overview_ru": "FX3U-4LC Mitsubishi Electric — модуль расширения для регулирования температуры в совместимой системе ПЛК, а не самостоятельный центральный процессор. При подборе запасной части важно проверить не только обозначение модуля, но и версию CPU, типы датчиков, подключение выходов и сохранённые настройки. Условия поставки согласуются для конкретного предложения до оформления заказа.",
    "price_source": "erp:quote",
    "compatibility": [
      {
        "from": "FX3U系列主机",
        "note": "V2.20及以后；属于连接适用性，不是替代关系；仍需核对系统容量"
      },
      {
        "from": "FX3UC系列主机",
        "note": "V2.20及以后；需FX2NC-CNV-IF或FX3UC-1PS-5V；属于连接适用性"
      },
      {
        "from": "FX3G系列主机",
        "note": "用户手册第3.2节列出V1.00及以后、最多8台；须结合目标主机手册复核"
      },
      {
        "from": "FX3GC系列主机",
        "note": "用户手册第3.2节列出V1.40及以后、最多6台；需转换接口或相应电源单元"
      },
      {
        "from": "FX5U / FX5UC",
        "note": "当前官方规格页列入适用主机；需按配置选FX5-CNV-BUS或FX5-CNV-BUSC，不是直接插接"
      },
      {
        "from": "FX5-4LC",
        "note": "欧洲目录列为后继产品；不代表端子、程序及机械安装可无改动替换"
      }
    ],
    "meta_description": "Identify the Mitsubishi Electric FX3U-4LC temperature control block. Check sensor inputs, PLC version, output configuration and enquiry requirements.",
    "meta_description_ru": "Подбор FX3U-4LC для системы ПЛК: проверка датчиков, версии CPU, схемы выходов и параметров установленного модуля перед заказом.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "It is an OMRON E2K-C capacitive proximity sensor model, not an inductive-only sensor.",
        "q": "What type of sensor is E2K-C25ME1?"
      },
      {
        "a": "The official ordering table identifies NPN normally open output in the DC three-wire group.",
        "q": "What does the ME1 configuration indicate?"
      },
      {
        "a": "The reviewed official item includes the 2M cable suffix. Confirm the full designation of the unit being purchased.",
        "q": "What is the difference between the base model and the reviewed item?"
      },
      {
        "a": "No. The manufacturer's reference uses a specified standard target. Check the actual object's material, size, grounding and mounting conditions.",
        "q": "Can I use the rated sensing distance for any material?"
      },
      {
        "a": "Send the complete old-unit label, wiring information, target details, installation dimensions and cable requirement. No direct replacement is assumed.",
        "q": "What should I send for a replacement assessment?"
      },
      {
        "a": "Submit your model, quantity, label photo and delivery destination through [Fouwell's website](https://www.fouwell.com/). Ask for confirmation of the offered configuration and commercial terms.",
        "q": "How do I request a quotation?"
      }
    ],
    "spec": "E2K-C capacitive proximity sensor, DC 3-wire, NPN normally open, unshielded, with adjustable sensitivity; confirm the full cable configuration and unit label.",
    "brand": "OMRON",
    "model": "E2K-C25ME1",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/omron-e2k-c25me1/9221.jpg",
    "series": "",
    "status": "instock",
    "overview": "OMRON E2K-C25ME1 is an E2K-C capacitive proximity sensor model with NPN normally open output and adjustable sensitivity. It is intended for assessing conductor and dielectric target detection. Before ordering, match the complete cable configuration, receiving input and installation conditions; published reference specifications do not establish the identity of an unverified unit.",
    "sell_price": 5.61,
    "overview_ru": "При подборе OMRON E2K-C25ME1 сначала проверьте схему входа и полное обозначение датчика. Это емкостная модель серии E2K-C с выходом NPN NO и регулировкой чувствительности для оценки обнаружения проводников и диэлектриков. Совместимость с конкретным объектом и условиями монтажа необходимо подтвердить; базовое обозначение не определяет длину кабеля поставляемого изделия.",
    "price_source": "erp:quote",
    "meta_description": "Review OMRON E2K-C25ME1 identification, NPN NO output and selection checks. Confirm cable suffix, target material and installation before requesting a quote.",
    "meta_description_ru": "Подбор OMRON E2K-C25ME1: емкостный принцип, выход NPN NO и проверка исполнения. Согласуйте длину кабеля, материал объекта и условия монтажа перед заказом.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "A Schneider Electric Preventa safety relay with a 230 V AC rated supply.",
        "q": "What does XPSAT3710 identify?"
      },
      {
        "a": "Three instantaneous NO safety outputs, two time-delayed NO safety outputs and one NC signalling contact.",
        "q": "What is its output configuration?"
      },
      {
        "a": "It should not be treated as such; its documented role is auxiliary signalling.",
        "q": "Is the NC contact interchangeable with a safety NO output?"
      },
      {
        "a": "It is listed as discontinued. That status does not establish current supplier stock or unit condition.",
        "q": "Is this model still in production?"
      },
      {
        "a": "Supply the complete label, wiring diagram, timing requirement, output loads and signalling requirements. A substitute requires engineering review.",
        "q": "What is needed for a replacement assessment?"
      },
      {
        "a": "Visit [Fouwell's website](https://www.fouwell.com/) and submit XPSAT3710, quantity, label photograph and delivery destination.",
        "q": "How do I enquire through Fouwell?"
      }
    ],
    "spec": "Preventa XPSAT3710 safety relay, 230 V AC supply, 3 instantaneous NO safety outputs, 2 time-delayed NO safety outputs and 1 NC signalling contact.",
    "brand": "Schneider Electric",
    "model": "XPSAT3710",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/schneider-electric-xpsat3710/11508.jpg",
    "series": "",
    "status": "discont",
    "overview": "The Schneider Electric XPSAT3710 is a discontinued Preventa safety relay for emergency stop and limit switch monitoring applications. It uses a 230 V AC supply, with three instantaneous NO and two time-delayed NO safety outputs. Buyers should verify the installed reference, circuit timing and auxiliary signalling requirements before ordering.",
    "sell_price": 961.83,
    "overview_ru": "Schneider Electric XPSAT3710 — снятое с производства реле безопасности Preventa для контроля аварийного останова и концевых выключателей. Питание — 230 В переменного тока. Предусмотрены три мгновенных и два нормально открытых выхода безопасности с задержкой. При закупке для существующего оборудования необходимо сверить полный артикул, схему подключения, требуемую задержку и использование вспомогательного сигнального контакта.",
    "price_source": "erp:quote",
    "compatibility": [
      {
        "from": "XPSAT3710",
        "note": "官方西班牙 FAQ 列出 XPSUAT33A3AP 迁移方向，并列 XPSUEP34AP 扩展模块；若需保留旧 XPSAT 的瞬时信号触点 41–42，FAQ 提示可增加 XPSUEP。这是迁移参考，不是免改线、尺寸相同或直接插拔替换声明；须按新旧图纸复核。来源 S02。"
      }
    ],
    "meta_description": "Review Schneider Electric XPSAT3710: 230 V AC, 3 instantaneous NO and 2 time-delayed NO safety outputs. Send your label and circuit details for an enquiry.",
    "meta_description_ru": "Реле безопасности Preventa XPSAT3710: питание 230 В AC, три мгновенных и два NO-выхода с задержкой. Подбор по маркировке и схеме оборудования.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "The documented rated supply is three-phase 400/480 V AC, 50/60 Hz. Check the actual unit label and applicable manual before installation.",
        "q": "What supply does ESMD371L4TXA require?"
      },
      {
        "a": "Use the rating for the actual voltage and carrier frequency: at rated mains and 4/6/8 kHz, 1.3 A at 400 V or 1.1 A at 480 V; at 10 kHz, 1.2 A or 1.0 A respectively. Check C90 and applicable derating.",
        "q": "Which current should I use for motor matching?"
      },
      {
        "a": "No. It describes output frequency. The rated supply frequency is 50/60 Hz, and motor overspeed limits must be respected.",
        "q": "Does 0–500 Hz describe the supply frequency?"
      },
      {
        "a": "No direct replacement relationship has been established here. Provide the existing model label, wiring, motor data and settings for assessment.",
        "q": "Can this drive replace another Lenze model?"
      },
      {
        "a": "No. The 146 × 93 × 100 mm figure is height × width × depth of the drive body. Packed dimensions and shipping weight require separate confirmation.",
        "q": "Is the quoted body size a shipping size?"
      },
      {
        "a": "Use the inquiry entry at [Fouwell](https://www.fouwell.com/) and include ESMD371L4TXA, quantity, label photos and delivery destination.",
        "q": "How do I request a quotation?"
      }
    ],
    "spec": "SMD frequency inverter, 0.37 kW, three-phase 400/480 V AC; rated output 1.3 A at 400 V or 1.1 A at 480 V at rated mains and 4/6/8 kHz carrier frequency; check C90.",
    "brand": "Lenze",
    "model": "ESMD371L4TXA",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/lenze-esmd371l4txa/11520.jpg",
    "series": "",
    "status": "instock",
    "overview": "The Lenze ESMD371L4TXA is an smd series frequency inverter rated at 0.37 kW for three-phase 400/480 V AC supply. It is intended for matching motor-control requirements, with selection based on motor current, supply voltage and carrier frequency. Confirm the full drive label, wiring and parameter requirements before assessing a replacement.",
    "sell_price": 128.24,
    "overview_ru": "Lenze ESMD371L4TXA — преобразователь частоты серии smd с каталожной мощностью 0,37 кВт и трёхфазным питанием 400/480 В AC. При подборе для управления двигателем необходимо сопоставить ток на шильдике, напряжение сети и частоту коммутации. Для замены установленного привода дополнительно проверьте полное обозначение, схему подключения и сохранённые настройки.",
    "price_source": "erp:quote",
    "meta_description": "Review the Lenze ESMD371L4TXA SMD inverter: 0.37 kW, three-phase 400/480 V. Check voltage-dependent current ratings and selection requirements.",
    "meta_description_ru": "Lenze ESMD371L4TXA: 0,37 кВт, трёхфазное питание 400/480 В. Сверьте ток двигателя, настройки и условия замены перед заказом.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "Supply the full existing model, label photographs, wiring diagram and reflector identification.",
        "q": "What should I send for a replacement review?"
      },
      {
        "a": "No. Output, connection, adjustment method, workpiece and reflector must also match the application.",
        "q": "Can I select it solely by sensing distance?"
      },
      {
        "a": "No. E3S-DBP21 is the PNP configuration.",
        "q": "Is this an NPN sensor?"
      },
      {
        "a": "No. The official lineup states that reflectors are selected separately; confirm the order contents.",
        "q": "Can I assume the reflector comes with it?"
      },
      {
        "a": "No. Obtain written confirmation of condition, availability, delivery and warranty in the quotation.",
        "q": "Are condition and delivery guaranteed on this page?"
      },
      {
        "a": "Visit [Fouwell](https://www.fouwell.com/) and submit E3S-DBP21, quantity and your selection requirements.",
        "q": "How do I request a quote?"
      }
    ],
    "spec": "Retro-reflective transparent-object sensor with PNP output, Smart Teaching and M12 connector; 0–3.5 m with E39-R8.",
    "brand": "OMRON",
    "model": "E3S-DBP21",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/omron-e3s-dbp21/11673.jpg",
    "series": "",
    "status": "instock",
    "overview": "OMRON E3S-DBP21 is a retro-reflective photoelectric sensor for transparent object detection. It uses PNP output, Smart Teaching and an M12 connector. For replacement or new installation, review the reflector, electrical input and actual workpiece together; the published sensing range depends on the specified reflector arrangement.",
    "sell_price": 286.02,
    "overview_ru": "OMRON E3S-DBP21 — фотоэлектрический датчик для обнаружения прозрачных объектов, работающий с отражателем. Модель оснащена выходом PNP, настройкой Smart Teaching и разъёмом M12. При подборе для замены важно проверить полный артикул, схему входа контроллера и выбранный отражатель. Пригодность для конкретной детали подтверждают испытанием в реальных условиях установки.",
    "price_source": "erp:reference",
    "compatibility": [
      {
        "from": "E3S-DBP21T",
        "note": "官方列为十一圈调节器型，E3S-DBP21 为 Smart Teaching 型；不能视为设定方式相同的直接替代。"
      },
      {
        "from": "E3S-DBN21",
        "note": "官方列为 NPN 输出，目标型号为 PNP 输出；需核对控制系统输入类型，不能直接混换。"
      },
      {
        "from": "E3S-DBP22",
        "note": "属于窄光束配置，官方配 E39-R21 时为 0–0.5 m；不等同目标型号的检测范围。"
      }
    ],
    "meta_description": "Specify OMRON E3S-DBP21 with PNP output, Smart Teaching and M12 connection. Check reflector selection and application requirements before requesting a quote.",
    "meta_description_ru": "Подбор OMRON E3S-DBP21: выход PNP, Smart Teaching и разъём M12. Перед заказом проверьте отражатель, схему подключения и условия обнаружения.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "It is an OMRON S8VK-S series DIN rail switching power supply with Push-In Plus terminals.",
        "q": "What is the S8VK-S12024?"
      },
      {
        "a": "Output is 24 VDC, 5 A and 120 W; rated input is 100–240 VAC. Operating and derating conditions still apply.",
        "q": "What are its rated electrical values?"
      },
      {
        "a": "No. Input, mounting, terminals, load behavior and the equipment's requirements must also be checked.",
        "q": "Does a matching output rating prove compatibility?"
      },
      {
        "a": "Use the official S8VK-S technical data for wiring, installation and derating instructions, selecting the sections applicable to S8VK-S12024.",
        "q": "Which document should an installer consult?"
      },
      {
        "a": "No. Confirm the offered unit's condition, availability, lead time and warranty with the quotation.",
        "q": "Are availability and warranty confirmed on this page?"
      },
      {
        "a": "Visit [Fouwell](https://www.fouwell.com/) and provide S8VK-S12024, quantity, destination and any replacement-assessment information.",
        "q": "How do I request a quotation?"
      }
    ],
    "spec": "OMRON S8VK-S12024, 120 W, 24 VDC, 5 A, 100–240 VAC rated input, DIN rail mounting and Push-In Plus terminals.",
    "brand": "OMRON",
    "model": "S8VK-S12024",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/omron-s8vk-s12024/12346.jpg",
    "series": "",
    "status": "instock",
    "overview": "The OMRON S8VK-S12024 is a DIN rail switching power supply rated at 120 W, with 24 VDC, 5 A output and 100–240 VAC input. It is a candidate for control-panel DC power requirements. Check load demand, wiring, installation space and the manufacturer's derating instructions before selecting it.",
    "sell_price": 60.92,
    "overview_ru": "OMRON S8VK-S12024 — импульсный блок питания серии S8VK-S для монтажа на DIN-рейку. Номинальные параметры: выход 24 В постоянного тока, 5 А, мощность 120 Вт; вход 100–240 В переменного тока. При подборе для шкафа управления необходимо проверить нагрузку, условия монтажа, подключение и требования производителя по снижению допустимой нагрузки.",
    "price_source": "erp:quote",
    "meta_description": "Review OMRON S8VK-S12024 specifications: 120W, 24VDC, 5A and 100-240VAC rated input. Check installation conditions and request a quote.",
    "meta_description_ru": "Блок питания OMRON S8VK-S12024: 120 Вт, 24 В DC, 5 А, вход 100–240 В AC. Проверьте условия монтажа и нагрузку перед заказом.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "controllers",
    "faq": [
      {
        "a": "It is a Siemens mounting accessory for system assembly, not an electronic controller.",
        "q": "What is 6ES7590-1AC40-0AA0?"
      },
      {
        "a": "Its nominal length is 245 mm, identified as width in the data sheet.",
        "q": "Which dimension defines this rail version?"
      },
      {
        "a": "Not by itself. Review the actual module widths, arrangement and installation requirements.",
        "q": "Can rail length determine the number of modules?"
      },
      {
        "a": "First compare the full part number, dimensions and mounting configuration. No generic substitute is confirmed here.",
        "q": "Can I order a visually similar rail?"
      },
      {
        "a": "Supply condition, quantity, availability, delivery, documentation and commercial terms.",
        "q": "What will be confirmed with a quotation?"
      },
      {
        "a": "Visit [Fouwell's homepage](https://www.fouwell.com/) and submit the complete part number, required quantity and destination.",
        "q": "How do I enquire through Fouwell?"
      }
    ],
    "spec": "SIMATIC S7-1500 mounting rail, 245 mm; aluminum construction, grounding screw and integrated DIN rail.",
    "brand": "Siemens",
    "model": "6ES7590-1AC40-0AA0",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/siemens-simatic-s7-1500-6es7590-1ac40-0aa0/11834.jpg",
    "series": "SIMATIC S7-1500",
    "status": "instock",
    "overview": "Siemens 6ES7590-1AC40-0AA0 is a mounting rail for SIMATIC S7-1500 system assembly, also listed among ET 200MP accessories. It is a mechanical support component, not a PLC CPU. Use the complete order number and your cabinet layout to check the required rail before requesting supply conditions.",
    "sell_price": 32.06,
    "overview_ru": "Для заказа монтажной рейки Siemens 6ES7590-1AC40-0AA0 сначала сверьте полный артикул и компоновку шкафа. Это механический монтажный компонент системы SIMATIC S7-1500, также указанный в перечне принадлежностей ET 200MP, а не процессорный модуль. Длина данного исполнения составляет 245 мм; условия поставки и соответствие конкретному проекту необходимо согласовать до покупки.",
    "price_source": "erp:quote",
    "compatibility": [
      {
        "from": "6ES7590-1AC40-0AA0",
        "note": "官方手册将其列为 S7-1500／ET 200MP 的 245 mm 带孔安装导轨；这是系统附件范围，不代表对所有模块组合均已逐项验证。"
      },
      {
        "from": "6ES7590-1AB60-0AA0",
        "note": "官方列为 160 mm 带孔导轨，与目标型号长度不同；不是已确认的直接替代品。"
      },
      {
        "from": "6ES7590-1AE80-0AA0",
        "note": "官方列为 482 mm 带孔导轨，与目标型号长度不同；不是已确认的直接替代品。"
      }
    ],
    "meta_description": "Identify the Siemens 6ES7590-1AC40-0AA0 mounting rail, review dimensions and mounting requirements, and prepare a complete procurement enquiry.",
    "meta_description_ru": "Монтажная рейка Siemens 6ES7590-1AC40-0AA0: проверка размеров, исполнения и данных для заказа. Запросите условия поставки для вашего проекта.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "A Schneider Electric Preventa XPSAR safety relay with screw terminals.",
        "q": "What is XPSAR371144?"
      },
      {
        "a": "State your intended supply: 230 V AC or 24 V DC. The rated tolerance is −15% to +10% for each option; use the correct wiring documentation.",
        "q": "Which voltage should my enquiry state?"
      },
      {
        "a": "It means 7 NO safety outputs, 2 NC auxiliary outputs and 4 solid-state outputs—not 13 safety outputs.",
        "q": "What does the output configuration mean?"
      },
      {
        "a": "Use the model number to start the assessment, then provide the supply, wiring and safety-function requirements for engineering review.",
        "q": "Can I order a replacement using only the old model number?"
      },
      {
        "a": "Offered condition, quantity, availability, delivery, price and warranty terms must be confirmed in the quotation.",
        "q": "What commercial details need confirmation?"
      },
      {
        "a": "Visit [Fouwell](https://www.fouwell.com/) and send XPSAR371144, quantity, destination and the installed unit's nameplate and wiring details.",
        "q": "How do I request a quotation?"
      }
    ],
    "spec": "Preventa XPSAR371144 safety relay; 230 V AC or 24 V DC (−15% to +10%); 7 NO safety outputs, 2 NC auxiliary outputs, 4 solid-state outputs; screw terminals.",
    "brand": "Schneider Electric",
    "model": "XPSAR371144",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/schneider-electric-xpsar371144/11514.jpg",
    "series": "",
    "status": "discont",
    "overview": "Schneider Electric XPSAR371144 is a Preventa XPSAR safety relay with screw terminals, 7 NO safety outputs, 2 NC auxiliary outputs and 4 solid-state outputs. For buyers matching an existing unit, the first checks are the full model reference, intended supply connection and circuit requirements—not a similar-looking enclosure.",
    "sell_price": 448.85,
    "overview_ru": "Schneider Electric XPSAR371144 — реле безопасности серии Preventa XPSAR с винтовыми клеммами. Предусмотрены 7 NO безопасных выходов, 2 NC вспомогательных и 4 полупроводниковых выхода. При закупке для существующего оборудования важно сопоставить полную маркировку, вариант питания и схему подключения. Внешнее сходство с другим реле не подтверждает взаимозаменяемость: проверку выполняют по документации конкретной установки.",
    "price_source": "erp:quote",
    "compatibility": [
      {
        "from": "XPSAR371144",
        "note": "官方美国 FAQ 列出 XPSUAF33AP + XPSUEP34AP，以及另一方案 XPSUAT33A3AP；须重新核对端子、接线、输出及应用安全要求，不代表直接插拔替换。历史 2019 数据表则列出 XPSUAF33AP + XPSUEP14AP，扩展模块差异须向制造商确认。"
      }
    ],
    "meta_description": "Compare XPSAR371144 supply voltage, output configuration and terminals. Send your nameplate and wiring details to Fouwell for a specification-matched enquiry.",
    "meta_description_ru": "Подбор Schneider Electric XPSAR371144: питание 230 В AC / 24 В DC, 7 NO, 2 NC и 4 полупроводниковых выхода. Отправьте маркировку и схему для проверки.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "No. It is a mechanical mounting accessory.",
        "q": "Is this a PLC CPU?"
      },
      {
        "a": "Match the entire article number 6ES7590-1AE80-0AA0 against the bill of materials and installation records.",
        "q": "How should I identify the required item?"
      },
      {
        "a": "Use the linked Siemens S7-1500 / ET 200MP accessory documentation.",
        "q": "Where can I verify the system accessory listing?"
      },
      {
        "a": "No. Compare fixing points, module arrangement, cabinet space and grounding requirements.",
        "q": "Does a similar length prove replacement compatibility?"
      },
      {
        "a": "Request confirmation of quantity, condition, included accessories, price, availability, packing and delivery terms.",
        "q": "What will be confirmed in the offer?"
      },
      {
        "a": "Use the inquiry entry at [Fouwell](https://www.fouwell.com/) and provide your complete article number and purchasing requirements.",
        "q": "How do I contact Fouwell for a quotation?"
      }
    ],
    "spec": "SIMATIC mounting rail for S7-1500 / ET 200MP, with drill holes; verify the installation drawing and required accessories before ordering.",
    "brand": "Siemens",
    "model": "6ES7590-1AE80-0AA0",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/siemens-simatic-s7-1500-6es7590-1ae80-0aa0/11828.jpg",
    "series": "SIMATIC S7-1500",
    "status": "instock",
    "overview": "Siemens 6ES7590-1AE80-0AA0 is a mounting rail listed for SIMATIC S7-1500 and ET 200MP assemblies. It is a mechanical accessory for system installation, not a PLC module. Buyers should match the complete article number, mounting layout and required accessories before requesting a quotation or approving a replacement.",
    "sell_price": 60.95,
    "overview_ru": "Siemens 6ES7590-1AE80-0AA0 — монтажная рейка, включённая в перечень принадлежностей SIMATIC S7-1500 и ET 200MP. Это механический элемент для сборки системы, а не процессор или модуль ввода-вывода. При подборе для нового шкафа или замены сверяйте полный артикул, расположение креплений, компоновку модулей и требования к заземлению. Для запроса предложения укажите количество и необходимую комплектацию.",
    "price_source": "erp:reference",
    "compatibility": [
      {
        "from": "6ES7590-1AB60-0AA0",
        "note": "官方列示的 160 mm 导轨。历史应用文档允许按设计选择不同长度，但不等于目标型号的等尺寸直接替代。"
      },
      {
        "from": "6ES7590-1AF30-0AA0",
        "note": "官方列示的 530 mm 导轨。需重新核对占用空间、孔位及模块布局。"
      },
      {
        "from": "6ES7590-1AJ30-0AA0",
        "note": "官方列示的 830 mm 导轨。不是目标型号的无条件直接替代件。"
      },
      {
        "from": "6ES7590-1BC00-0AA0",
        "note": "官方列示的 2000 mm 可裁切导轨，无预钻孔；目录说明接地螺钉另订，不能按目标型号附件配置采购。"
      }
    ],
    "meta_description": "Identify Siemens 6ES7590-1AE80-0AA0, review mounting-rail dimensions and prepare an S7-1500 or ET 200MP inquiry with layout and quantity details.",
    "meta_description_ru": "Монтажная рейка Siemens 6ES7590-1AE80-0AA0 для S7-1500 и ET 200MP. Сверьте артикул, габариты и схему монтажа перед запросом цены.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "servo",
    "faq": [
      {
        "a": "It identifies a Kinco iWMC integrated servo wheel with a gearbox, wheel, drive and holding brake.",
        "q": "What does this model identify?"
      },
      {
        "a": "The specified wheel diameter is 165mm. Check the installation drawing separately for mounting and clearance.",
        "q": "What is its wheel diameter?"
      },
      {
        "a": "It is the typical power-input voltage. Do not apply it indiscriminately to logic, communication or brake circuits.",
        "q": "What does 48VDC refer to?"
      },
      {
        "a": "Equivalence is not established here. Obtain a revision-specific comparison of safety functions, wiring, mounting and control requirements.",
        "q": "Can I use an AS053 version instead?"
      },
      {
        "a": "No. Obtain confirmed performance data for the exact supplied revision and assess the complete vehicle duty.",
        "q": "Are torque and vehicle payload guaranteed by this page?"
      },
      {
        "a": "Visit [Fouwell](https://www.fouwell.com/) and send the complete model, quantity, destination and technical requirements.",
        "q": "How do I request a quotation?"
      }
    ],
    "spec": "Integrated servo wheel with 48VDC typical power input, 165mm wheel diameter, integrated drive, motor, gearbox and holding brake.",
    "brand": "Kinco",
    "model": "iWMC10409-02222-A165-MBDT",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/kinco-iwmc10409-02222-a165-mbdt/11526.jpg",
    "series": "",
    "status": "instock",
    "overview": "The Kinco iWMC10409-02222-A165-MBDT is an integrated servo wheel with a drive, motor, gearbox and holding brake. The specified configuration uses a 165mm wheel and 48VDC typical power input. It is a candidate for mobile-robot travel systems, subject to verification of loads, mounting, wiring and controller compatibility.",
    "sell_price": 283.74,
    "overview_ru": "Kinco iWMC10409-02222-A165-MBDT — интегрированное сервоколесо, объединяющее привод, двигатель, редуктор и колесо с удерживающим тормозом. Для этой конфигурации указаны диаметр колеса 165 мм и типовое силовое питание 48 В DC. Модуль рассматривается для ходовых систем мобильных роботов; перед заказом необходимо проверить нагрузки, монтаж, электрические цепи и совместимость с контроллером.",
    "price_source": "erp:quote",
    "compatibility": [
      {
        "from": "iWMC10409-02222-A165-MADT",
        "note": "官方手册列为不带抱闸版本；不能视为目标MBDT的直接替代。"
      },
      {
        "from": "iWMC10409-02222-0000-MBDT",
        "note": "官方手册列为带减速机及抱闸、但不带165mm包胶轮的配置；不能按完整轮组直接替代。"
      },
      {
        "from": "iWMC10409-02222-A165-MBDT-AS053",
        "note": "当前官网列出带该后缀的版本；不能删除后缀后将其STO、认证或性能参数套用于目标型号。"
      }
    ],
    "meta_description": "Identify the Kinco iWMC10409-02222-A165-MBDT servo wheel: 48VDC, 165mm wheel, integrated drive and holding brake. Review selection checks before requesting a quote.",
    "meta_description_ru": "Сервоколесо Kinco iWMC10409-02222-A165-MBDT: типовое силовое питание 48 В DC, колесо 165 мм, встроенные привод, двигатель, редуктор и удерживающий тормоз.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "controllers",
    "faq": [
      {
        "a": "A Siemens ET 200SP standard digital output module with the DQ 4x24VDC/2A ST designation.",
        "q": "What does this part number identify?"
      },
      {
        "a": "BaseUnit selection and the actual connection arrangement must be checked alongside the electronic module.",
        "q": "Why should I send a BaseUnit photograph?"
      },
      {
        "a": "The official data sheet does not permit paralleling for increased current capacity.",
        "q": "Can outputs be paralleled to increase current?"
      },
      {
        "a": "No direct replacement is established here. Compare the exact identification and engineering configuration first.",
        "q": "Can a similar order number replace it?"
      },
      {
        "a": "No. These are quotation-specific commercial conditions.",
        "q": "Does this page confirm stock or a warranty period?"
      },
      {
        "a": "Visit [Fouwell](https://www.fouwell.com/) and submit the complete part number, quantity and installation details.",
        "q": "How do I contact Fouwell for a quotation?"
      }
    ],
    "spec": "SIMATIC ET 200SP standard digital output module, DQ 4x24VDC/2A ST, PNP source outputs, BU type A0, CC02; total-current derating applies.",
    "brand": "Siemens",
    "model": "6ES7132-6BD20-0BA0",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/siemens-simatic-et200sp-6es7132-6bd20-0ba0/9227.jpg",
    "series": "SIMATIC ET200SP",
    "status": "instock",
    "overview": "The Siemens 6ES7132-6BD20-0BA0 is a standard digital output module for SIMATIC ET 200SP systems. It is identified as DQ 4x24VDC/2A ST and uses PNP source outputs. For selection or spare-parts procurement, check the installed BaseUnit, load requirements and mounting conditions before requesting a quotation.",
    "sell_price": 40.08,
    "overview_ru": "Siemens 6ES7132-6BD20-0BA0 — стандартный модуль цифровых выходов системы SIMATIC ET 200SP с обозначением DQ 4x24VDC/2A ST. При закупке для существующего шкафа важно сверить полный артикул, тип BaseUnit, подключённые нагрузки и условия монтажа. Эти данные нужны для проверки применимости; совпадение названия серии само по себе не подтверждает взаимозаменяемость.",
    "price_source": "erp:quote",
    "meta_description": "Review Siemens 6ES7132-6BD20-0BA0 specifications, BaseUnit selection and load derating. Send your installed module details to Fouwell for an inquiry.",
    "meta_description_ru": "Подбор Siemens 6ES7132-6BD20-0BA0: характеристики, BaseUnit и проверка нагрузки. Отправьте Fouwell данные установленного модуля и требуемое количество.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "controllers",
    "faq": [
      {
        "a": "A Mitsubishi Electric analog input/output special adapter, not a standalone CPU.",
        "q": "What is FX3U-3A-ADP?"
      },
      {
        "a": "No. The specified current steps differ: 5 μA input and 4 μA output.",
        "q": "Does 12-bit mean the same current step for input and output?"
      },
      {
        "a": "Voltage output requires 5 kΩ–1 MΩ; current output requires 500 Ω or less.",
        "q": "What output loading must be checked?"
      },
      {
        "a": "No. Channel-to-channel isolation is not provided.",
        "q": "Are the analog channels isolated from each other?"
      },
      {
        "a": "Direct interchangeability is not established; verify the target PLC platform and installation requirements.",
        "q": "Can a successor be ordered without an engineering review?"
      },
      {
        "a": "Visit [Fouwell](https://www.fouwell.com/) and provide the full model, quantity, PLC details and destination.",
        "q": "How do I request a quotation?"
      }
    ],
    "spec": "MELSEC-F analog special adapter with 2 inputs and 1 output; 0–10 V DC or 4–20 mA DC signals, subject to PLC configuration requirements.",
    "brand": "Mitsubishi Electric",
    "model": "FX3U-3A-ADP",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/mitsubishi-electric-fx3u-3a-adp/9148.jpg",
    "series": "",
    "status": "instock",
    "overview": "The Mitsubishi Electric FX3U-3A-ADP is an analog input/output special adapter for supported MELSEC-F PLC systems. It is intended for matching analog signal acquisition and output requirements, not standalone control. Check your main-unit version, connection hardware and signal configuration before selecting this model for a new installation or spare-part purchase.",
    "sell_price": 72.14,
    "overview_ru": "Mitsubishi Electric FX3U-3A-ADP — аналоговый адаптер для совместимых систем ПЛК MELSEC-F, а не самостоятельный контроллер. Он применяется для ввода и вывода аналоговых сигналов. Перед покупкой запасной части необходимо проверить полную модель и версию основного блока, установленную плату подключения, режимы сигналов и требования существующей программы управления, а также документацию на подключаемое оборудование.",
    "price_source": "erp:quote",
    "compatibility": [
      {
        "from": "FX3U-3A-ADP → FX3S主机",
        "note": "需FX3S-CNV-ADP；系统配置仍须按手册核对。不是替代型号关系。"
      },
      {
        "from": "FX3U-3A-ADP → FX3G主机",
        "note": "主机Ver.1.20及以后；需FX3G-CNV-ADP。不是替代型号关系。"
      },
      {
        "from": "FX3U-3A-ADP → FX3U主机",
        "note": "主机Ver.2.61及以后；需功能扩展板。不是替代型号关系。"
      },
      {
        "from": "FX3U-3A-ADP → FX3GC主机",
        "note": "官方列为适用PLC；须核对完整系统配置。不是替代型号关系。"
      },
      {
        "from": "FX3U-3A-ADP → FX3UC主机",
        "note": "主机Ver.2.61及以后；FX3UC-32MT-LT(-2)需扩展板。不是替代型号关系。"
      },
      {
        "from": "FX3U-3A-ADP → FX5-4A-ADP",
        "note": "欧洲目录列为后继产品；这不是直接插拔兼容证明，迁移须重新核对PLC平台、连接方式、接线及程序。"
      }
    ],
    "meta_description": "Explore the Mitsubishi Electric FX3U-3A-ADP analog I/O adapter. Check signal ranges, PLC version requirements and interface hardware before requesting a quote.",
    "meta_description_ru": "Аналоговый адаптер FX3U-3A-ADP Mitsubishi Electric: входы и выход, требования к ПЛК и подключению. Уточните комплектацию и условия поставки перед заказом.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "controllers",
    "faq": [
      {
        "a": "It is a Siemens ET 200S digital output electronic module, not an independent controller.",
        "q": "What is 6ES7132-4BF00-0AA0?"
      },
      {
        "a": "It provides eight digital outputs.",
        "q": "How many output channels does it provide?"
      },
      {
        "a": "No. Also verify current limits, load type, interface firmware, terminal module and wiring.",
        "q": "Can I select it only by voltage and channel count?"
      },
      {
        "a": "The manual describes an approximately 50 μs output signal when 24 V DC is applied to the power module through a mechanical contact; assess this behavior in the application.",
        "q": "What matters for pulse-sensitive circuits?"
      },
      {
        "a": "Contact [Fouwell through its website](https://www.fouwell.com/) with the full part number, quantity, destination and required condition.",
        "q": "How do I request a quotation?"
      }
    ],
    "spec": "ET 200S digital output electronic module, 8 outputs, 24 V DC rated load voltage, 0.5 A per output, 4 A module total-current limit, 15 mm width.",
    "brand": "Siemens",
    "model": "6ES7132-4BF00-0AA0",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/siemens-6es7132-4bf00-0aa0/9154.jpg",
    "series": "",
    "status": "instock",
    "overview": "Siemens 6ES7132-4BF00-0AA0 is an eight-output electronic module for SIMATIC ET 200S distributed I/O stations. It is intended for compatible digital-output configurations, not input acquisition. Use its complete order number and electrical ratings to assess a replacement, then verify the station interface, firmware and terminal-module arrangement before purchasing.",
    "sell_price": 12.82,
    "overview_ru": "Siemens 6ES7132-4BF00-0AA0 — электронный модуль с восемью цифровыми выходами для станции SIMATIC ET 200S. Это не модуль входов и не самостоятельный ПЛК. При подборе запасной части необходимо сверить полный артикул, параметры нагрузки, тип интерфейсного и клеммного модулей, а также версию прошивки установленной станции.",
    "price_source": "erp:quote",
    "compatibility": [
      {
        "from": "6ES7132-4BF00-0AA0",
        "note": "S01列明可用端子模块包括6ES7193-4CA50-0AA0、6ES7193-4CB30-0AA0、6ES7193-4CA40-0AA0、6ES7193-4CB20-0AA0、6ES7193-4CA80-0AA0、6ES7193-4CB70-0AA0；它们是配套端子模块，不是替代输出模块。未确认跨型号直接替代关系。"
      }
    ],
    "meta_description": "Identify the Siemens 6ES7132-4BF00-0AA0 ET 200S digital output module: 8 outputs, 24 V DC and 0.5 A per channel. Check selection details and request a quote.",
    "meta_description_ru": "Модуль Siemens 6ES7132-4BF00-0AA0 для ET 200S: 8 цифровых выходов, 24 В DC, 0,5 А на канал. Проверьте конфигурацию станции перед заказом.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "It is a Bussmann high-speed square-body fuse link, classified aR and DIN size 3.",
        "q": "What is Eaton 170M6812D?"
      },
      {
        "a": "It is the rated current, not a complete compatibility decision. Equipment and protection requirements must also be checked.",
        "q": "What does the 800 A value mean for selection?"
      },
      {
        "a": "The documented values are 690 V IEC and 700 V UL. Select according to the equipment's applicable rating basis.",
        "q": "Which AC voltage rating applies?"
      },
      {
        "a": "No. Obtain the relevant DC voltage and breaking conditions before evaluating DC use.",
        "q": "Does this page confirm a DC rating?"
      },
      {
        "a": "No equivalent is confirmed here. Obtain documented approval before changing the complete part number.",
        "q": "Can I order an equivalent part without the D suffix?"
      },
      {
        "a": "Use the enquiry entry on [Fouwell's website](https://www.fouwell.com/) and send the model, quantity, destination and equipment details.",
        "q": "How do I request a quotation from Fouwell?"
      }
    ],
    "spec": "Eaton Bussmann 170M6812D high-speed fuse link, 800 A, 690 V AC IEC / 700 V AC UL, aR, DIN size 3, 200 kA breaking capacity.",
    "brand": "Eaton",
    "model": "170M6812D",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/eaton-bussmann-170m6812d/12287.jpg",
    "series": "Bussmann",
    "status": "instock",
    "overview": "Eaton 170M6812D is a Bussmann high-speed square-body fuse link rated 800 A, 690 V AC IEC and 700 V AC UL. This DIN size 3, aR model is intended for semiconductor protection applications. Check the full part number, holder interface and equipment protection requirements before specifying a replacement.",
    "sell_price": 36.87,
    "overview_ru": "Eaton Bussmann 170M6812D — быстродействующая плавкая вставка с квадратным корпусом для защиты силовых полупроводников. Номинальный ток составляет 800 А, напряжение — 690 В AC по IEC или 700 В AC по UL. Категория применения — aR, типоразмер — DIN 3. Перед заказом необходимо проверить полное обозначение, держатель и согласование защиты с требованиями оборудования.",
    "price_source": "erp:quote",
    "meta_description": "Compare the Eaton 170M6812D high-speed fuse: 800A, 690 VAC IEC, DIN 3 and 200 kA. Review selection checks and request a quote.",
    "meta_description_ru": "Eaton Bussmann 170M6812D: 800 А, 690 В AC IEC, 700 В AC UL, aR, DIN 3, 200 кА. Параметры и проверка совместимости перед заказом.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "drives",
    "faq": [
      {
        "a": "It is a soft starter for asynchronous motor applications, subject to application-specific selection.",
        "q": "What is this product used for?"
      },
      {
        "a": "Device rating, factory setting and duty-dependent continuous-current limits are different parameters.",
        "q": "Why is one current value insufficient for selection?"
      },
      {
        "a": "Yes. Supply-line and motor-delta arrangements have different rating conditions.",
        "q": "Does changing the connection affect selection?"
      },
      {
        "a": "Send the installed nameplate, motor data, control-supply details and wiring diagram.",
        "q": "What information is needed for a replacement review?"
      },
      {
        "a": "No. Those terms require a written offer for the actual goods.",
        "q": "Does this page confirm stock or warranty?"
      },
      {
        "a": "Visit [Fouwell's website](https://www.fouwell.com/) and submit the model, quantity, destination and technical requirements.",
        "q": "How do I contact Fouwell for a quotation?"
      }
    ],
    "spec": "Altistart 48 soft starter for asynchronous motors; selection depends on supply voltage, motor current, connection and duty.",
    "brand": "Schneider Electric",
    "model": "ATS48C21Q",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/schneider-electric-ats48c21q/12242.jpg",
    "series": "",
    "status": "instock",
    "overview": "The Schneider Electric ATS48C21Q is an Altistart 48 soft starter for asynchronous motors. This page helps maintenance and purchasing teams identify the exact reference and prepare a selection review. Check motor current, supply voltage, connection arrangement and starting duty before approving an original-reference purchase or a replacement proposal.",
    "sell_price": 585.11,
    "overview_ru": "Schneider Electric ATS48C21Q — устройство плавного пуска серии Altistart 48 для асинхронных двигателей. При закупке для существующей установки важно проверить полный артикул, ток двигателя, напряжение питания и схему подключения. Для оценки замены также потребуются данные цепи управления и рабочий цикл. Условия поставки подтверждаются отдельно для конкретного предложения.",
    "price_source": "erp:quote",
    "compatibility": [
      {
        "from": "ATS48C21Q",
        "note": "官方型号页推荐 ATS480C21Y 为后继替代型号；这不是无改动互换承诺。替代产品页面摘要列控制电源 110–230 V AC，而原型号历史数据表列控制回路 220 V −15% 至 415 V +10%、50/60 Hz，须检查控制电源、接线、安装及参数迁移。"
      }
    ],
    "meta_description": "Review ATS48C21Q specifications, connection-dependent motor ratings and replacement considerations. Send your motor nameplate and duty details to Fouwell.",
    "meta_description_ru": "Подбор ATS48C21Q: питание 230–415 В, режим нагрузки, схема подключения и проверка замены. Отправьте шильдик двигателя и параметры установки.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "FR-E740-11K-CHT. Retain the -CHT suffix when comparing documents and offers.",
        "q": "What is the complete model?"
      },
      {
        "a": "Yes. Manufacturer documentation lists the complete model within the FR-E700 family.",
        "q": "Is this an FR-E700 inverter?"
      },
      {
        "a": "They are third-party exact-model reference values. Confirm the offered unit's nameplate, rated current and input/output conditions before approval.",
        "q": "Are 11 kW and 380-480 V AC final selection values?"
      },
      {
        "a": "No. Review the full variant, motor data, controls, communications, options and installation requirements.",
        "q": "Can I replace a similar drive based on the power figure?"
      },
      {
        "a": "The official Chinese document directory marks the FR-E700-CHT family as discontinued. Confirm the exact model's lifecycle and support arrangements with the manufacturer.",
        "q": "Is the product currently being manufactured?"
      },
      {
        "a": "Visit [Fouwell's website](https://www.fouwell.com/) and provide the complete model, quantity, destination and available nameplate photos. Request condition, availability and commercial terms for the specific offer.",
        "q": "How do I request a quotation?"
      }
    ],
    "spec": "Mitsubishi Electric FR-E740-11K-CHT, FR-E700 inverter; third-party listing states 11 kW and 380-480 V AC. Verify the supplied unit's nameplate and CHT specifications.",
    "brand": "Mitsubishi Electric",
    "model": "FR-E740-11K-CHT",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/mitsubishi-electric-fr-e700-fr-e740-11k-cht/12138.jpg",
    "series": "FR-E700",
    "status": "instock",
    "overview": "The Mitsubishi Electric FR-E740-11K-CHT is an FR-E700 variable frequency drive for motor-drive selection and replacement assessment. An exact-model third-party page lists 11 kW and 380-480 V AC. Before ordering, verify the supplied unit's nameplate, full suffix, motor ratings and interface requirements against the applicable CHT documentation.",
    "sell_price": 538.63,
    "overview_ru": "Mitsubishi Electric FR-E740-11K-CHT — преобразователь частоты серии FR-E700. При подборе для электропривода или замены важно сохранить полный индекс, включая CHT. Сторонний каталог указывает 11 кВт и 380–480 В AC; перед заказом необходимо проверить шильдик предлагаемого устройства, ток двигателя, условия питания и интерфейсы управления по документации соответствующего исполнения.",
    "price_source": "erp:quote",
    "meta_description": "Review the Mitsubishi Electric FR-E740-11K-CHT inverter: listed 11 kW, 380-480 V AC. Check the full suffix, motor data and replacement requirements.",
    "meta_description_ru": "Подбор Mitsubishi Electric FR-E740-11K-CHT: заявлены 11 кВт и 380–480 В AC. Сверьте шильдик, параметры двигателя и требования к замене.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "The Delta VFD007M23A VFD-M series AC motor drive.",
        "q": "What does this page identify?"
      },
      {
        "a": "It identifies the input configuration and version; similar codes are not automatically equivalent.",
        "q": "Why is the suffix important?"
      },
      {
        "a": "Motor voltage, current, load duty, operating range and the available supply.",
        "q": "What should be checked for motor selection?"
      },
      {
        "a": "No. Wiring, control, parameters and installation must also be reviewed.",
        "q": "Can the drive be approved as a replacement from the model name alone?"
      },
      {
        "a": "Use the inquiry entry at [Fouwell](https://www.fouwell.com/) and send the complete model, quantity and application information.",
        "q": "How do I request a quotation?"
      }
    ],
    "spec": "Delta VFD-M AC motor drive, model VFD007M23A, for three-phase input; verify motor ratings, load and installation requirements before selection.",
    "brand": "Delta",
    "model": "VFD007M23A",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/delta-vfd-m-vfd007m23a/12758.jpg",
    "series": "VFD-M",
    "status": "instock",
    "overview": "The Delta VFD007M23A is a VFD-M series AC motor drive for three-phase motor-control systems. This page helps buyers identify the exact model and prepare an informed inquiry. Before selecting a unit for an existing machine, compare the motor nameplate, supply configuration, control requirements and available installation space.",
    "sell_price": 44.89,
    "overview_ru": "Delta VFD007M23A — преобразователь частоты серии VFD-M для систем управления трёхфазным электродвигателем. При закупке запасного привода важно сверить полный код, а не только название серии. Для оценки применимости потребуются данные двигателя, параметры питающей сети, схема управления и размеры монтажного пространства. Совпадение мощности само по себе не подтверждает взаимозаменяемость.",
    "price_source": "erp:quote",
    "meta_description": "Compare Delta VFD007M23A specifications and selection requirements. Request a quote with motor nameplate details and the complete drive model.",
    "meta_description_ru": "Подбор Delta VFD007M23A серии VFD-M: проверка питания, двигателя и условий замены. Для запроса цены подготовьте полный код и данные шильдика.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "It is a MEAN WELL enclosed, single-output switching power supply.",
        "q": "What is the LRS-350-24?"
      },
      {
        "a": "The suffix identifies the output version and helps prevent an incorrect substitution.",
        "q": "Why should I retain the complete model code?"
      },
      {
        "a": "No. Check the incoming supply and manually selected AC range before operation.",
        "q": "Is the input range automatic?"
      },
      {
        "a": "Compare load requirements, input, terminals, dimensions, mounting and cooling. A matching output voltage is insufficient by itself.",
        "q": "What should I compare for a replacement?"
      },
      {
        "a": "Confirm the offered condition, quantity, batch documentation, price, delivery terms and warranty.",
        "q": "What must be confirmed before purchase?"
      },
      {
        "a": "Visit [Fouwell](https://www.fouwell.com/) and send the complete model, quantity, destination and any replacement requirements.",
        "q": "How do I request a quotation?"
      }
    ],
    "spec": "Single-output enclosed AC/DC supply: 24V DC, 14.6A, 350.4W; switch-selected AC input; observe derating.",
    "brand": "MEAN WELL",
    "model": "LRS-350-24",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/mean-well-lrs-350-24/12600.jpg",
    "series": "",
    "status": "instock",
    "overview": "The MEAN WELL LRS-350-24 is an enclosed switching power supply for integration into compatible equipment. Buyers should assess the load, incoming supply and installation conditions before ordering. For replacement projects, the full model code is only the starting point: wiring, mounting and thermal requirements also need review.",
    "sell_price": 16.67,
    "overview_ru": "MEAN WELL LRS-350-24 — импульсный блок питания в корпусе для встраивания в совместимое оборудование. При подборе важны не только обозначение модели и напряжение выхода: необходимо проверить нагрузку, сеть питания, монтаж и охлаждение. Для замены установленного блока подготовьте фотографию шильдика и требования оборудования; совпадение одного параметра не подтверждает взаимозаменяемость.",
    "price_source": "erp:quote",
    "meta_description": "Compare output ratings, selectable AC input and installation requirements for the MEAN WELL LRS-350-24. Request a specification-based quote.",
    "meta_description_ru": "Параметры и подбор MEAN WELL LRS-350-24: выход 24 В, выбор входного напряжения и проверка монтажа. Отправьте запрос с данными нагрузки.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "It supplies AS-Interface modules, sensors and actuators.",
        "q": "What is the product's intended role?"
      },
      {
        "a": "Use AC1258 and include the complete existing-unit label.",
        "q": "Which identifier should I use for procurement?"
      },
      {
        "a": "Compare it with the manufacturer's two specified AC input ranges; do not assume a continuous range between them.",
        "q": "What must I check about the mains supply?"
      },
      {
        "a": "No. AS-i requirements, wiring, mechanical fit and thermal conditions also require review.",
        "q": "Does a matching power rating prove replacement compatibility?"
      },
      {
        "a": "Offered condition, availability, delivery, price and warranty must be confirmed for the actual supply.",
        "q": "What commercial details need confirmation?"
      },
      {
        "a": "Visit [Fouwell](https://www.fouwell.com/) and submit AC1258, quantity, destination and application details.",
        "q": "How do I request a quotation?"
      }
    ],
    "spec": "AC1258 AS-Interface power supply, 30.5 V DC, 8 A, 244 W continuous; derate by 6 W/K at 60–70°C and provide convection clearance.",
    "brand": "ifm",
    "model": "AC1258",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/ifm-ac1258/12707.jpg",
    "series": "",
    "status": "instock",
    "overview": "The ifm AC1258 is an AS-Interface power supply for modules, sensors and actuators. It is identified as PSU-1AC/ASi-8A. For cabinet integration or replacement assessment, check the existing unit label, mains supply, connected load and installation conditions before requesting a quotation.",
    "sell_price": 347.86,
    "overview_ru": "ifm AC1258 — блок питания AS-Interface для модулей, датчиков и исполнительных устройств. При подборе запасной части начните с фотографии маркировки установленного изделия. Затем проверьте сеть питания, суммарную нагрузку, место на DIN-рейке и температуру в шкафу. Эти сведения помогут подготовить предметный запрос, но сами по себе не подтверждают взаимозаменяемость.",
    "price_source": "erp:quote",
    "meta_description": "Identify ifm AC1258, review input and output ratings, and prepare an AS-i power supply enquiry with installation and load details.",
    "meta_description_ru": "Подбор ifm AC1258: проверка питания AS-i, условий монтажа и нагрузки. Отправьте маркировку оборудования и количество для запроса предложения.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "sensors",
    "faq": [
      {
        "a": "It is specified as a rectangular inductive proximity sensor with NPN normally closed output.",
        "q": "What is the Autonics PSE17-5DN2?"
      },
      {
        "a": "The supplied specification lists 5 mm and 10–30 VDC. Confirm exact operating and installation conditions before use.",
        "q": "What are its listed distance and voltage?"
      },
      {
        "a": "Not necessarily. The usable gap depends on the target and the exact model's setting-distance requirements.",
        "q": "Is 5 mm the correct mounting gap?"
      },
      {
        "a": "Interchangeability has not been established. Compare manufacturer documentation, wiring and mechanical dimensions before choosing a replacement.",
        "q": "Is it interchangeable with PSN17-5DN2?"
      },
      {
        "a": "No. Availability, product condition, delivery, price and warranty terms require confirmation in a quotation.",
        "q": "Are stock and delivery guaranteed?"
      },
      {
        "a": "Visit [Fouwell](https://www.fouwell.com/) and submit PSE17-5DN2, quantity, destination and any identification or installation documents available.",
        "q": "How do I request a quotation?"
      }
    ],
    "spec": "Autonics PSE17-5DN2 rectangular inductive proximity sensor; 5 mm sensing distance, NPN normally closed output, 10–30 VDC.",
    "brand": "Autonics",
    "model": "PSE17-5DN2",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/autonics-pse17-5dn2/12606.jpg",
    "series": "",
    "status": "instock",
    "overview": "The Autonics PSE17-5DN2 is specified as a rectangular inductive proximity sensor with 5 mm sensing distance, NPN normally closed output and a 10–30 VDC supply range. For a proposed detection task or replacement enquiry, confirm the target, wiring and mounting arrangement before selection.",
    "sell_price": 3.53,
    "overview_ru": "Autonics PSE17-5DN2 — прямоугольный индуктивный датчик приближения. В предоставленных данных указаны расстояние срабатывания 5 мм, нормально замкнутый выход NPN и питание 10–30 В постоянного тока. Для подбора замены необходимо сверить полное обозначение, схему подключения и монтажные размеры. Пригодность для конкретного объекта и рабочего зазора проверяют до установки.",
    "price_source": "erp:quote",
    "meta_description": "Review the Autonics PSE17-5DN2: rectangular inductive proximity sensor, 5mm sensing, NPN NC and 10-30VDC. Check wiring and mounting before ordering.",
    "meta_description_ru": "Autonics PSE17-5DN2: прямоугольный индуктивный датчик, 5 мм, выход NPN NC, питание 10–30 В DC. Перед заказом проверьте схему подключения и монтаж.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "hmi",
    "faq": [
      {
        "a": "It is a PI3000ig-series HMI in the Wi-Fi configuration, with a 7-inch 800x480 resistive TFT display.",
        "q": "What is WECON PI3070ig-C(W)?"
      },
      {
        "a": "Check both the 24V DC nominal rating and the documented 12–28V DC input range, together with the applicable wiring instructions.",
        "q": "Which supply values should I check?"
      },
      {
        "a": "Not automatically. Confirm the PLC model, supported driver, protocol and wiring with the relevant software and hardware documentation.",
        "q": "Can I connect any PLC through Ethernet or RS485?"
      },
      {
        "a": "Reuse has not been established. Provide the project file, original model and software information for evaluation before ordering.",
        "q": "Can the existing HMI program be reused?"
      },
      {
        "a": "Manufacturer publications differ on brightness, power consumption and backlight life. Obtain a written specification for the delivered hardware version when these values are important.",
        "q": "Why are some performance values omitted?"
      },
      {
        "a": "Visit [Fouwell](https://www.fouwell.com/) and send the complete PI3070ig-C(W) model, quantity, destination, PLC details and required accessory scope.",
        "q": "How do I request a quotation?"
      }
    ],
    "spec": "PI3070ig-C(W), 7-inch 800x480 resistive TFT HMI, Wi-Fi, Ethernet and serial interfaces; 24V DC nominal, 12–28V DC input.",
    "brand": "WECON",
    "model": "PI3070ig-C(W)",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/wecon-pi3070ig-cw/12151.jpg",
    "series": "",
    "status": "instock",
    "overview": "WECON PI3070ig-C(W) is a 7-inch Wi-Fi HMI with an 800x480 resistive TFT display and nominal 24V DC supply. Evaluate it for panel-mounted operator-interface projects by checking the controller protocol, wiring, cabinet fit and PI Studio project requirements. Final suitability depends on the actual installation and delivered hardware version.",
    "sell_price": 99.39,
    "overview_ru": "WECON PI3070ig-C(W) — панель оператора серии PI3000ig с Wi-Fi, резистивным TFT-экраном 7 дюймов и разрешением 800x480. Номинальное питание — 24 В DC. Для подбора к шкафу или замены существующей панели необходимо проверить протокол ПЛК, распиновку, монтажное пространство и проект PI Studio. Окончательная совместимость зависит от оборудования и поставляемой аппаратной версии.",
    "price_source": "erp:quote",
    "meta_description": "Compare the WECON PI3070ig-C(W) HMI: 7-inch 800x480 display, Wi-Fi and 24V DC supply. Check panel fit, PLC protocol and project requirements before ordering.",
    "meta_description_ru": "Подбор WECON PI3070ig-C(W): экран 800x480, Wi-Fi и питание 24 В DC. Проверьте протокол ПЛК, проект и монтаж перед заказом.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "controllers",
    "faq": [
      {
        "a": "It adds 16 digital input points to a compatible PLC system.",
        "q": "What does this module add?"
      },
      {
        "a": "No. LX3V-16EX is an input expansion module.",
        "q": "Does it provide the PLC CPU function?"
      },
      {
        "a": "Contact, NPN and PNP. The actual wiring must match the applicable diagram.",
        "q": "Which input signal types are listed?"
      },
      {
        "a": "Only after checking your host point count and expansion order. Examples are not universal address assignments.",
        "q": "Can I reuse an address example from the manual?"
      },
      {
        "a": "Input ON/OFF current thresholds conflict across manufacturer pages; obtain clarification for the supplied version.",
        "q": "Which specifications need extra attention?"
      },
      {
        "a": "Visit [Fouwell](https://www.fouwell.com/) and submit the model, quantity, destination, host model and existing module configuration.",
        "q": "How do I request a quote?"
      }
    ],
    "spec": "WECON LX3V-16EX, 16-point digital input expansion module with contact, NPN or PNP input options; verify host compatibility and wiring.",
    "brand": "WECON",
    "model": "LX3V-16EX",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/wecon-lx3v-lx3v-16ex/9239.jpg",
    "series": "LX3V",
    "status": "instock",
    "overview": "The WECON LX3V-16EX is a 16-point digital input expansion module for a compatible PLC system. It supports input expansion using contact, NPN or PNP signals. Before ordering, check the complete host model, expansion layout and wiring requirements; this module is not a standalone PLC processor.",
    "sell_price": 140.98,
    "overview_ru": "WECON LX3V-16EX — модуль расширения на 16 дискретных входов для совместимой системы ПЛК. Он предназначен для подключения контактных сигналов, NPN или PNP и не заменяет процессор контроллера. Перед закупкой необходимо сверить полную модель ПЛК, порядок установленных модулей, схему подключения и адреса входов в проекте управления конкретной машины.",
    "price_source": "erp:reference",
    "compatibility": [
      {
        "from": "LX3V-1212MR-A",
        "note": "官方手册给出连接LX3V-16EX的地址分配示例；不等于确认所有主机版本、任意模块组合均适用。"
      },
      {
        "from": "LX3V-8EX",
        "note": "官方手册说明其输入点数与LX3V-16EX不同，其余功能和尺寸相同；不是无条件直接替代，须核对点数、地址及实物版本。"
      }
    ],
    "meta_description": "Review the WECON LX3V-16EX 16-point digital input expansion module. Check host compatibility, wiring and input addressing before requesting a quote.",
    "meta_description_ru": "Модуль расширения WECON LX3V-16EX: 16 дискретных входов. Сверьте модель ПЛК, схему подключения и адресацию перед заказом.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "It supports configuration comparison and quotation preparation for the complete model shown.",
        "q": "What is this page for?"
      },
      {
        "a": "No. Preserve all range, mounting, length and option codes.",
        "q": "Is a similar MDT462F designation enough?"
      },
      {
        "a": "No. Obtain actual packed dimensions and gross weight.",
        "q": "Can the stem and capillary lengths be used for freight calculations?"
      },
      {
        "a": "No. Check material compatibility and operating conditions with the responsible engineer.",
        "q": "Can I assume the offered unit is suitable for my medium?"
      },
      {
        "a": "No. Availability and commercial terms require a current quotation.",
        "q": "Is stock or a delivery date guaranteed here?"
      },
      {
        "a": "Visit [Fouwell's website](https://www.fouwell.com/) and provide the complete model, nameplate, quantity, destination and application requirements.",
        "q": "How do I start an inquiry?"
      }
    ],
    "spec": "Melt pressure transmitter, 0–350 bar, two-wire 4–20 mA, 1/2-20 UNF, 152 mm rigid stem and 457 mm flexible capillary.",
    "brand": "Others",
    "model": "MDT462F-1/2-3.5C-15/46-SIL2",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/others-mdt462f-1-2-3-5c-15-46-sil2/9331.jpg",
    "series": "",
    "status": "instock",
    "overview": "MDT462F-1/2-3.5C-15/46-SIL2 identifies a melt pressure transmitter configuration for evaluating hot-media pressure measurement requirements. This page helps maintenance buyers and instrument engineers compare the complete ordering code with an existing installation. Confirm the nameplate, mechanical fit, electrical interface and applicable safety documentation before approving a purchase or replacement.",
    "sell_price": 679.52,
    "overview_ru": "MDT462F-1/2-3.5C-15/46-SIL2 — обозначение конфигурации преобразователя давления расплава с жёстким стержнем и гибким капилляром. Страница предназначена для специалистов КИПиА и закупщиков, которым необходимо сверить исполнение перед заказом. Для оценки применения на конкретном оборудовании нужны фото шильдика, монтажные размеры, схема подключения и рабочие условия. Совпадение сокращённого названия не подтверждает взаимозаменяемость.",
    "price_source": "erp:quote",
    "meta_description": "Review MDT462F-1/2-3.5C-15/46-SIL2 selection details: 350 bar range, two-wire output and mounting checks. Send your nameplate and application requirements.",
    "meta_description_ru": "Подбор MDT462F-1/2-3.5C-15/46-SIL2: диапазон 0–350 бар, токовый выход и проверка монтажа. Подготовьте фото шильдика и требования процесса.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "The requested product is a Siemens 3UA6640-3B thermal overload relay.",
        "q": "What product is identified here?"
      },
      {
        "a": "The supplied range is 125-200 A. It is a checkpoint, not proof that the relay suits every circuit within that range.",
        "q": "What does the listed range mean for procurement?"
      },
      {
        "a": "Compare the offered nameplate and assembly details with the purchase requirement before approval.",
        "q": "Can I approve an offer from the model text alone?"
      },
      {
        "a": "Review the mounting, terminals, trip class, reset arrangement and protection coordination, including the required transformer and accessories.",
        "q": "What needs checking for a replacement?"
      },
      {
        "a": "Visit [Fouwell](https://www.fouwell.com/) and provide the complete model, quantity, nameplates and installation photographs.",
        "q": "How do I request a quotation?"
      }
    ],
    "spec": "Siemens 3UA6640-3B thermal overload relay, supplied setting range 125-200 A; verify the offered nameplate, trip class and installation configuration.",
    "brand": "Siemens",
    "model": "3UA6640-3B",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/siemens-3ua6640-3b/9313.jpg",
    "series": "",
    "status": "instock",
    "overview": "Siemens 3UA6640-3B is a thermal overload relay identified in the supplied specification with a 125-200 A setting range. For maintenance sourcing, use the complete model as the starting point, then verify the offered nameplate, installation arrangement and required protection characteristics before deciding whether it suits the existing circuit.",
    "sell_price": 157.1,
    "overview_ru": "Siemens 3UA6640-3B — тепловое реле перегрузки с указанным в исходных данных диапазоном уставки 125–200 А. При закупке для замены сначала сверьте полное обозначение и шильдик предлагаемого изделия. Затем проверьте монтаж, подключение и требуемые характеристики защиты: совпадение диапазона тока само по себе не подтверждает совместимость с установленным оборудованием.",
    "price_source": "erp:quote",
    "meta_description": "Review Siemens 3UA6640-3B thermal overload relay information and prepare a replacement inquiry with nameplate, current range and installation details.",
    "meta_description_ru": "Подбор Siemens 3UA6640-3B: сверка полного обозначения, диапазона 125–200 А, шильдика и монтажа перед закупкой. Подготовьте данные установленного оборудования.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "A Schneider Electric TeSys K contactor identified by its full manufacturer reference.",
        "q": "What is LC1K09008P7?"
      },
      {
        "a": "A replacement must preserve the required normally open and normally closed circuit functions, not merely the pole count.",
        "q": "Why does contact configuration matter?"
      },
      {
        "a": "Only after its supply requirements and all other relevant specifications have been independently checked.",
        "q": "Can a different coil suffix be accepted?"
      },
      {
        "a": "No. The documented application used here is resistive-load control; motor selection needs separate validation.",
        "q": "Does the description confirm a motor application?"
      },
      {
        "a": "Identity, electrical duty, wiring, installation, condition and the quotation-specific commercial terms.",
        "q": "What should I verify before ordering?"
      },
      {
        "a": "Open [Fouwell's website](https://www.fouwell.com/) and send the full model, quantity, destination and original nameplate information.",
        "q": "How do I request a quotation?"
      }
    ],
    "spec": "TeSys K AC-1 contactor, 4P (2 NO + 2 NC), with a 230 V AC 50/60 Hz coil for resistive-load control.",
    "brand": "Schneider Electric",
    "model": "LC1K09008P7",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/schneider-electric-lc1k09008p7/9307.jpg",
    "series": "",
    "status": "instock",
    "overview": "Schneider Electric LC1K09008P7 is a TeSys K contactor for resistive-load control. Buyers should verify the complete reference, contact logic and AC coil requirements against their circuit before ordering. It is a candidate for application review, not an automatically approved substitute for another contactor in the same family.",
    "sell_price": 56.91,
    "overview_ru": "Контактор Schneider Electric LC1K09008P7 относится к серии TeSys K и предназначен для управления активной нагрузкой. При закупке важно сверить полный артикул, функции контактов и питание катушки с электрической схемой. Принадлежность к одной серии сама по себе не подтверждает взаимозаменяемость: решение о замене принимают после проверки условий конкретной установки.",
    "price_source": "erp:quote",
    "meta_description": "Review LC1K09008P7 contact logic, AC coil requirements and replacement checks. Send the complete reference and application details to request a quotation.",
    "meta_description_ru": "Подбор контактора LC1K09008P7: схема контактов, питание катушки и проверка замены. Укажите полный артикул, количество и условия работы для запроса предложения.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "No. The reference reviewed here is the body without a coil.",
        "q": "Is LC1F780 a complete coil-equipped contactor?"
      },
      {
        "a": "It describes three normally open main contacts, not an auxiliary-contact package.",
        "q": "What does 3NO describe?"
      },
      {
        "a": "The 780 A rating applies at up to 440 V AC; the reviewed historical datasheet also specifies ambient temperature below 55 °C. Do not transfer it to another duty without checking that duty's rating.",
        "q": "How should I interpret its AC-3 rating?"
      },
      {
        "a": "Provide the old unit's full label, coil identification, control supply, mounting and connection details, and accessory list.",
        "q": "What is needed for a replacement assessment?"
      },
      {
        "a": "No. Availability, condition, delivery, price and warranty must be confirmed for the actual offer.",
        "q": "Can you confirm delivery or warranty from this page?"
      },
      {
        "a": "Visit [Fouwell](https://www.fouwell.com/) and submit LC1F780, quantity, destination and the required body/coil scope.",
        "q": "How do I request a quotation?"
      }
    ],
    "spec": "Telemecanique LC1F780, TeSys F contactor body without coil, 3P with 3NO main contacts; verify the coil and installation before ordering.",
    "brand": "Telemecanique",
    "model": "LC1F780",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/telemecanique-lc1f780/9918.jpg",
    "series": "",
    "status": "discont",
    "overview": "Telemecanique LC1F780 is a TeSys F contactor body without a coil, with three normally open main poles. It is a reference for buyers checking existing motor-control or resistive-load equipment. Confirm the coil, control supply, installation and duty before ordering; the body alone does not define a complete operating assembly.",
    "sell_price": 1250.38,
    "overview_ru": "Для заказа запасной части важно различать корпус и контактор в сборе. Telemecanique LC1F780 серии TeSys F — корпус без катушки, с тремя нормально разомкнутыми силовыми контактами. Он применяется в задачах управления двигателями и резистивными нагрузками после проверки режима работы. Перед закупкой сопоставьте цепь управления, монтаж, подключения и комплектность со старым аппаратом.",
    "price_source": "erp:quote",
    "compatibility": [
      {
        "from": "LC1F780",
        "note": "S01 比利时官网列出 LC1F1700、LC1G800KUEN、LC1G800EHEN 为推荐替代候选；仅代表官方候选关系，不代表机械、电气、附件或控制回路可直接互换，须由工程人员核对。"
      }
    ],
    "meta_description": "Compare LC1F780 coil requirements, 3P 3NO configuration and selection documents. Send your existing nameplate and control supply details for an inquiry.",
    "meta_description_ru": "LC1F780 TeSys F: 3 полюса, 3 НО контакта, поставка без катушки. Проверьте цепь управления и монтаж до заказа; отправьте фото шильдика для подбора.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "sensors",
    "faq": [
      {
        "a": "It is a mechanical temperature-switching device. Heater and fan control arrangements appear in manufacturer documentation; each application still requires a circuit suitability check.",
        "q": "What is the Kacon KTC-50 used for?"
      },
      {
        "a": "The KTC-50 range is 0–50°C.",
        "q": "What temperature range is specified?"
      },
      {
        "a": "It is the listed electrical rating, not a guarantee for every load type or operating condition.",
        "q": "What does the 16A 250VAC marking tell me?"
      },
      {
        "a": "Only after comparing temperature requirements, switching action, electrical loading, wiring and mounting. No universal replacement claim is made.",
        "q": "Can I replace a different model with it?"
      },
      {
        "a": "Confirm quantity, product condition, availability, price, lead time and warranty terms in the quotation.",
        "q": "What purchase details need confirmation?"
      },
      {
        "a": "Open the [Fouwell website](https://www.fouwell.com/) and submit KTC-50 with your quantity, destination and technical requirements.",
        "q": "How do I request a Fouwell quotation?"
      }
    ],
    "spec": "Kacon KTC-50 mechanical thermostat, 0–50°C, rated 16A at 250VAC; verify load, wiring and mounting before selection.",
    "brand": "Kacon",
    "model": "KTC-50",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/kacon-ktc-50/12788.jpg",
    "series": "",
    "status": "instock",
    "overview": "The Kacon KTC-50 is a mechanical thermostat with a 0–50°C temperature range and a listed rating of 16A at 250VAC. It is a candidate for temperature-switching requirements that match these specifications. Before ordering for a new installation or replacement, confirm the connected load, switching action, terminal arrangement and mounting interface.",
    "sell_price": 12.34,
    "overview_ru": "Kacon KTC-50 — механический термостат с диапазоном регулирования 0–50 °C и указанным номиналом 16 A при 250 VAC. При подборе для нового оборудования или замены важно сопоставить не только обозначение модели, но и характер нагрузки, требуемую логику переключения, расположение клемм и монтажные размеры. Окончательную пригодность необходимо подтвердить до заказа.",
    "price_source": "erp:quote",
    "meta_description": "Review Kacon KTC-50 mechanical thermostat specifications: 0-50°C and 16A 250VAC. Check wiring, load and mounting before requesting a quote.",
    "meta_description_ru": "Термостат Kacon KTC-50: диапазон 0–50 °C, номинал 16 A при 250 VAC. Проверьте нагрузку, подключение и монтаж перед заказом.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "drives",
    "faq": [
      {
        "a": "It is a Mitsubishi Electric A800-E inverter with Ethernet communication.",
        "q": "What is FR-A840-03250-E2-60?"
      },
      {
        "a": "Use the documented ND rating of 110 kW / 216 A, then verify it against the actual motor and load.",
        "q": "Which rating applies to a normal-duty requirement?"
      },
      {
        "a": "No. The 160 kW / 325 A pairing is the SLD rating.",
        "q": "Can I use the 160 kW figure for ND selection?"
      },
      {
        "a": "Provide the complete original model, motor nameplate, options, control requirements and installation details.",
        "q": "What information is needed for compatibility review?"
      },
      {
        "a": "No. Confirm the supply scope, condition, price, availability, delivery and warranty in the quotation.",
        "q": "Are accessories and commercial terms included automatically?"
      },
      {
        "a": "Visit [https://www.fouwell.com/](https://www.fouwell.com/) and send FR-A840-03250-E2-60, quantity, destination and the relevant technical information.",
        "q": "How do I inquire through Fouwell?"
      }
    ],
    "spec": "Mitsubishi Electric FR-A800-E general-purpose inverter, 3-phase AC 380–500 V input, ND rating 110 kW/216 A, SLD rating 160 kW/325 A, IP00",
    "brand": "Mitsubishi Electric",
    "model": "FR-A840-03250-E2-60",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/mitsubishi-electric-fr-a840-03250-e2-60/12446.jpg",
    "series": "",
    "status": "instock",
    "overview": "The Mitsubishi Electric FR-A840-03250-E2-60 is an A800-E Ethernet inverter for industrial motor-control evaluation. It uses a three-phase AC 380–500 V rated supply, with ND 110 kW / 216 A and SLD 160 kW / 325 A ratings. Match the duty, motor current and installation requirements before selecting this model.",
    "sell_price": 2404.58,
    "overview_ru": "Mitsubishi Electric FR-A840-03250-E2-60 — преобразователь частоты серии A800-E с интерфейсом Ethernet для задач управления электродвигателем. Номинальное питание: трёхфазное, 380–500 В переменного тока. В режиме ND указаны 110 кВт и 216 А, в режиме SLD — 160 кВт и 325 А. При подборе необходимо учитывать ток двигателя, цикл нагрузки и условия установки, а не только мощность.",
    "price_source": "erp:quote",
    "compatibility": [
      {
        "from": "FR-A840-03250-2-60",
        "note": "官方资料列为前代，订货号 266758；这不是无条件即插即用替换证明，仍须核对通信、选件、参数及接线。"
      }
    ],
    "meta_description": "Compare ND 110kW/216A and SLD 160kW/325A ratings for the Mitsubishi Electric FR-A840-03250-E2-60. Check duty, supply and installation before requesting a quote.",
    "meta_description_ru": "Подбор FR-A840-03250-E2-60: питание 380–500 В, 3 фазы; ND 110 кВт/216 А. Сверьте нагрузку, двигатель и условия монтажа перед запросом цены.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "drives",
    "faq": [
      {
        "a": "It is a Mitsubishi Electric FR-E800 Ethernet inverter, identified by European order code 587770.",
        "q": "What is FR-E840-0380EPA-60?"
      },
      {
        "a": "ND is 18.5 kW/38 A and LD is 22 kW/45 A. They apply to different duty ratings and must remain separate during selection.",
        "q": "Why are two power ratings shown?"
      },
      {
        "a": "No. It is the normal-duty rated output current. The 45 A figure is the light-duty rated output current.",
        "q": "Is 38 A the input current?"
      },
      {
        "a": "A replacement cannot be confirmed from power or series alone. Supply the existing label, motor data, load duty, network configuration and wiring for comparison.",
        "q": "Will it replace my existing inverter?"
      },
      {
        "a": "No. Those are commercial conditions to confirm for the offered unit in a quotation.",
        "q": "Does the published specification confirm stock or warranty?"
      },
      {
        "a": "Visit [Fouwell](https://www.fouwell.com/) and submit FR-E840-0380EPA-60, quantity, destination, motor details and the required duty and network protocol.",
        "q": "How do I request a quotation?"
      }
    ],
    "spec": "Mitsubishi Electric FR-E800 general-purpose inverter, 3-phase 380–480 V AC input, ND rating 18.5 kW / 38 A, LD rating 22 kW / 45 A, dual Ethernet ports, IP20",
    "brand": "Mitsubishi Electric",
    "model": "FR-E840-0380EPA-60",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/mitsubishi-electric-fr-e800-fr-e840-0380epa-60/12422.jpg",
    "series": "FR-E800",
    "status": "instock",
    "overview": "The Mitsubishi Electric FR-E840-0380EPA-60 is an FR-E800 Ethernet inverter for motor-drive applications requiring a three-phase 380–480 V AC supply. Its ratings are 18.5 kW/38 A in normal duty and 22 kW/45 A in light duty. Select it by motor current, load duty and network requirements—not power alone.",
    "sell_price": 721.37,
    "overview_ru": "Mitsubishi Electric FR-E840-0380EPA-60 — преобразователь частоты серии FR-E800 с интерфейсом Ethernet для управления электродвигателем при трёхфазном питании 380–480 В переменного тока. В режиме ND указаны 18,5 кВт и 38 А, в режиме LD — 22 кВт и 45 А. При подборе необходимо учитывать ток двигателя, характер нагрузки и требования сети, а не только мощность.",
    "price_source": "erp:quote",
    "meta_description": "Compare 18.5 kW ND and 22 kW LD ratings for Mitsubishi Electric FR-E840-0380EPA-60. Check 380-480 V supply, motor current and Ethernet requirements.",
    "meta_description_ru": "FR-E840-0380EPA-60: питание 380–480 В, 3 фазы; ND 18,5 кВт/38 А, LD 22 кВт/45 А. Параметры Ethernet, IP20 и данные для подбора.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "drives",
    "faq": [
      {
        "a": "It is a Mitsubishi Electric FR-A800-E AC inverter, manufacturer material number 297578.",
        "q": "What is FR-A840-00930-E2-60?"
      },
      {
        "a": "No. ND is 37 kW/71 A; SLD is 45 kW/93 A. The duty-specific values must remain paired.",
        "q": "Can I use the SLD current for an ND selection?"
      },
      {
        "a": "Compare the site's three-phase supply against the rated AC 380–500 V range, then review the motor and installation requirements.",
        "q": "What supply should I check?"
      },
      {
        "a": "No. Review the required enclosure protection, cooling and environment with the installation engineer.",
        "q": "Does IP00 remove the need to review the enclosure?"
      },
      {
        "a": "Send the original drive label, motor nameplate, load information, options, wiring and parameter records. Direct interchangeability is not assumed.",
        "q": "What should I send for a replacement review?"
      },
      {
        "a": "Visit [Fouwell's website](https://www.fouwell.com/) and provide FR-A840-00930-E2-60, quantity, technical requirements and delivery destination.",
        "q": "How do I request a Fouwell quotation?"
      }
    ],
    "spec": "Mitsubishi Electric FR-A800-E inverter, 3-phase 380–500 V input, ND rating 37 kW/71 A, SLD rating 45 kW/93 A, IP00",
    "brand": "Mitsubishi Electric",
    "model": "FR-A840-00930-E2-60",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/mitsubishi-electric-fr-a840-00930-e2-60/12428.jpg",
    "series": "",
    "status": "instock",
    "overview": "The Mitsubishi Electric FR-A840-00930-E2-60 is an A800-E inverter for motor-drive selection on three-phase AC 380–500 V supplies. Its ND rating is 37 kW/71 A; SLD is 45 kW/93 A. Evaluate the required duty, motor data, IP00 installation conditions and control interfaces before specifying it for a new or replacement installation.",
    "sell_price": 881.68,
    "overview_ru": "Mitsubishi Electric FR-A840-00930-E2-60 — частотный преобразователь серии A800-E с трёхфазным питанием 380–500 В переменного тока. Для режима ND указаны 37 кВт и 71 А, для SLD — 45 кВт и 93 А. При подборе для привода двигателя или замены оборудования необходимо проверить нагрузку, данные двигателя, интерфейсы управления и условия установки исполнения IP00.",
    "price_source": "erp:quote",
    "compatibility": [
      {
        "from": "FR-A840-00930-2-60",
        "note": "官方资料将物料号 266753 的该型号列为 Predecessor。仅证明前代关系，不证明端子、通信、参数或选件可直接互换；须由工程人员按原机配置核对。"
      }
    ],
    "meta_description": "Compare duty ratings and request FR-A840-00930-E2-60 selection support. Three-phase 380-500V, ND 37kW/71A, SLD 45kW/93A, IP00.",
    "meta_description_ru": "Подбор FR-A840-00930-E2-60: питание 380–500 В, 3 фазы; ND 37 кВт/71 А, SLD 45 кВт/93 А, IP00. Сверьте нагрузку, двигатель и условия установки перед запросом.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "It identifies the requested product and the information needed for selection or replacement sourcing.",
        "q": "What does this page help me check?"
      },
      {
        "a": "No. Review the load cycle, controller interface, supply and mechanical arrangement as well.",
        "q": "Can I choose it by power alone?"
      },
      {
        "a": "No. Check the applicable torque-speed curve and operating conditions.",
        "q": "Does maximum speed imply full rated torque?"
      },
      {
        "a": "No. Compare shaft, mounting, connectors, control requirements and brake configuration.",
        "q": "Is a matching frame size proof of compatibility?"
      },
      {
        "a": "Final packed weight and dimensions must be confirmed for the actual shipment.",
        "q": "Are shipping weight and packaging confirmed?"
      },
      {
        "a": "Use the inquiry entry at [Fouwell](https://www.fouwell.com/) and include the complete model, quantity and technical requirements.",
        "q": "How do I contact Fouwell for a quotation?"
      }
    ],
    "spec": "Brake-equipped integrated servo motor; verify the full model, load profile, controller interface and mounting requirements before selection.",
    "brand": "Leadshine",
    "model": "ISV2-RS6040V48G",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/leadshine-isv2-rs6040v48g/13227.jpg",
    "series": "",
    "status": "instock",
    "overview": "The Leadshine ISV2-RS6040V48G is an integrated servo motor with a brake. This page supports specification review and replacement sourcing, not an unconditional compatibility claim. Before selecting a unit, compare your controller interface, supply, load profile, brake requirements and mounting drawing with the documentation for the offered configuration.",
    "sell_price": 718.1,
    "overview_ru": "Leadshine ISV2-RS6040V48G — интегрированный сервомотор с тормозом для оценки параметров привода и подбора запасного узла. Совпадение мощности или части обозначения не подтверждает взаимозаменяемость. Перед заказом сопоставьте питание, интерфейс контроллера, рабочий цикл, требования к тормозу и монтажный чертёж с документацией предлагаемого исполнения. Для проверки замены подготовьте фотографии шильдика и разъёмов установленного устройства.",
    "price_source": "erp:manual",
    "meta_description": "Review Leadshine ISV2-RS6040V48G specifications and selection notes. Send your controller, load profile and mounting requirements to request a quote.",
    "meta_description_ru": "Подбор Leadshine ISV2-RS6040V48G: характеристики, проверка нагрузки и монтажа. Отправьте данные контроллера, режим работы и количество для запроса цены.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "spares",
    "faq": [
      {
        "a": "It is an SMC VQC2000 five-port, base-mounted plug-in solenoid valve.",
        "q": "What is VQC2101N-51?"
      },
      {
        "a": "The listed coil is 24 VDC and the common arrangement is negative common.",
        "q": "What distinguishes its electrical configuration?"
      },
      {
        "a": "Compare the manifold interface, wiring, valve function and operating conditions with the existing installation.",
        "q": "What should be checked before installation?"
      },
      {
        "a": "No. The series contains different configurations; a full-code comparison is required.",
        "q": "Is it interchangeable with every VQC2000 valve?"
      },
      {
        "a": "No. Confirm the supplied components, condition, availability, delivery and warranty in the quotation.",
        "q": "Are accessories and commercial terms fixed?"
      },
      {
        "a": "Visit [Fouwell](https://www.fouwell.com/) and provide the complete model, quantity, label photos and manifold information.",
        "q": "How do I send an inquiry?"
      }
    ],
    "spec": "VQC2000 base-mounted plug-in 5-port valve, 2-position single solenoid, rubber seal, 24 VDC, negative common.",
    "brand": "SMC",
    "model": "VQC2101N-51",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/smc-vqc2101n-51/14001.jpg",
    "series": "",
    "status": "instock",
    "overview": "The SMC VQC2101N-51 is a VQC2000 base-mounted plug-in solenoid valve for pneumatic directional control. It uses two-position single-solenoid actuation and a rubber seal. For selection, check the complete code, 24 VDC supply, negative common wiring and matching manifold interface before confirming suitability for your equipment.",
    "sell_price": 26.45,
    "overview_ru": "Для заказа SMC VQC2101N-51 важно проверить не только напряжение, но и электрическую схему существующего блока. Это пятилинейный двухпозиционный пневмораспределитель серии VQC2000 с одной катушкой и монтажом на плиту. Исполнение предусматривает питание 24 VDC, эластичное уплотнение и отрицательный общий провод. Совместимость с конкретным оборудованием подтверждают по полному коду и монтажному интерфейсу.",
    "price_source": "erp:quote",
    "meta_description": "Identify SMC VQC2101N-51 and check its 24 VDC negative common configuration, manifold interface and procurement requirements before ordering.",
    "meta_description_ru": "Подбор SMC VQC2101N-51: проверьте полный код, питание 24 VDC, отрицательный общий провод и совместимость с монтажной плитой перед заказом.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "controllers",
    "faq": [
      {
        "a": "WECON LX3V-3624MT-A, part of the LX3V PLC series.",
        "q": "What is the exact product model?"
      },
      {
        "a": "Transistor outputs. Check the load circuit rather than using relay-output assumptions.",
        "q": "What output type does it use?"
      },
      {
        "a": "No. Supply, terminals, hardware and program requirements also need review.",
        "q": "Does a matching I/O count prove replacement compatibility?"
      },
      {
        "a": "It helps identify the complete suffix, hardware information and electrical ratings of the existing unit.",
        "q": "Why should I provide a nameplate photo?"
      },
      {
        "a": "No. Request confirmation of availability, condition, lead time and warranty terms for your order.",
        "q": "Are stock and delivery terms fixed on this page?"
      },
      {
        "a": "Visit [Fouwell](https://www.fouwell.com/) and send LX3V-3624MT-A, quantity, destination and your technical requirements.",
        "q": "How do I request a quotation?"
      }
    ],
    "spec": "WECON LX3V-3624MT-A PLC with 36 digital inputs, 24 transistor outputs and AC supply; verify electrical ratings and wiring against the supplied unit.",
    "brand": "WECON",
    "model": "LX3V-3624MT-A",
    "photo": "https://zhul-erp-prod-public.oss-cn-hangzhou.aliyuncs.com/website/1/wecon-lx3v-lx3v-3624mt-a/13039.jpg",
    "series": "LX3V",
    "status": "instock",
    "overview": "The WECON LX3V-3624MT-A is an AC-powered programmable logic controller with 36 digital inputs and 24 transistor outputs. It is a candidate for control projects or same-model spare-parts evaluation when the electrical, wiring and programming requirements match. Confirm the complete suffix and supplied-unit documentation before making a purchase decision.",
    "sell_price": 118.63,
    "overview_ru": "WECON LX3V-3624MT-A — программируемый контроллер серии LX3V с питанием от сети переменного тока, 36 дискретными входами и 24 транзисторными выходами. При подборе для шкафа управления или замены существующего устройства необходимо проверить полную маркировку, схему подключения и требования программы. Совпадение серии само по себе не подтверждает совместимость с вашим оборудованием.",
    "price_source": "erp:quote",
    "compatibility": [
      {
        "from": "LX3V-3624MT-D",
        "note": "官网单独列为不同型号；不可视为-A交流供电版本的直接替代。"
      },
      {
        "from": "LX3V-3624MT4H-A",
        "note": "官网列为4路脉冲输出配置，与目标型号2路不同；未取得直接替换证明。"
      }
    ],
    "meta_description": "Evaluate WECON LX3V-3624MT-A: 36 digital inputs, 24 transistor outputs and AC power. Check wiring, load requirements and the complete model before requesting a quote.",
    "meta_description_ru": "ПЛК WECON LX3V-3624MT-A: 36 дискретных входов, 24 транзисторных выхода, питание AC. Проверьте схему подключения и нагрузку перед заказом.",
    "sell_price_currency": "USD"
  },
  {
    "cat": "spares",
    "spec": "E1540H centrifugal blower, 24 VDC, 740 mA, 150 × 152 × 40 mm",
    "brand": "Nidec",
    "model": "E1540H24B7AZ-00",
    "series": "E1540H",
    "status": "quote"
  },
];

/* ---- Brand names ERP uses → the site's brand name. ERP keeps each brand's full name
   (e.g. "Mitsubishi Electric"); the site's brand pages, logos and URLs were built on the
   short name. A brand listed here keeps its /brands/<slug>/ URL and its BRANDS entry,
   while product pages show the ERP name. Site-maintained, not written by ERP. */
const BRAND_ALIASES = {
  "Mitsubishi Electric": "Mitsubishi",
  "Schneider Electric": "Schneider",
  "Bürkert": "Burkert",
  "ASA": "ASA-Schalttechnik",
  "The Imaging Source": "ImagingSource",
  "Weintek": "Weinview",
  "Engler": "ENGLER",
  "MEAN WELL": "Mean Well"
};

/* ---- Brand wall — 35+ brands we supply
   `logo` points to a real PNG/SVG in assets/brands/; if missing, render text-only fallback.
   `color` is the brand's primary color, used to render the text logo with brand identity. */
const BRANDS = [
  { name: "Mean Well", country: "Taiwan", logo: "", color: "#0072CE" },
  { name: "STIKO", country: "Netherlands", logo: "", color: "#263b56" },
  { name: "Pilz", country: "Germany", logo: "", color: "#f0c400" },
  { name: "ENGLER", country: "Germany", logo: "", color: "#263b56" },
  { name: "Siemens",       country: "Germany",       logo: "/assets/brands/real/siemens.svg",    color: "#009999" },
  { name: "Schneider",     country: "France",        logo: "/assets/brands/real/schneider-electric.svg",  color: "#3DCD58" },
  { name: "ABB",           country: "Switzerland",   logo: "/assets/brands/real/abb.svg", color: "#FF000F" },
  { name: "Mitsubishi",    country: "Japan",         logo: "/assets/brands/real/mitsubishi.svg", color: "#E60012" },
  { name: "OMRON",         country: "Japan",         logo: "/assets/brands/real/omron.svg", color: "#1F3A93" },
  { name: "Yaskawa",       country: "Japan",         logo: "/assets/brands/real/yaskawa.ico", color: "#0F4C9C" },
  { name: "Panasonic",     country: "Japan",         logo: "/assets/brands/real/panasonic.svg", color: "#0F2D62" },
  { name: "Keyence",       country: "Japan",         logo: "/assets/brands/real/keyence.ico", color: "#E60012" },
  { name: "SICK",          country: "Germany",       logo: "/assets/brands/real/sick.svg", color: "#004A98" },
  { name: "Balluff",       country: "Germany",       logo: "/assets/brands/real/balluff.svg", color: "#000000" },
  { name: "ifm",           country: "Germany",       logo: "/assets/brands/real/ifm.svg", color: "#F39200" },
  { name: "Endress+Hauser",country: "Switzerland",   logo: "/assets/brands/real/endress-hauser.svg", color: "#005CA9" },
  { name: "Pepperl+Fuchs", country: "Germany",       logo: "/assets/brands/real/pepperl-fuchs.svg", color: "#E2001A" },
  { name: "Honeywell",     country: "USA",           logo: "/assets/brands/real/honeywell.svg", color: "#EE2A24" },
  { name: "TURCK",         country: "Germany",       logo: "/assets/brands/real/turck.svg", color: "#FECC00" },
  { name: "WIKA",          country: "Germany",       logo: "/assets/brands/real/wika.svg", color: "#005CA9" },
  { name: "NORD",          country: "Germany",       logo: "/assets/brands/real/nord.svg", color: "#004A98" },
  { name: "Autonics",      country: "Korea",         logo: "/assets/brands/real/autonics.svg", color: "#0066B3" },
  { name: "Baumer",        country: "Germany",       logo: "/assets/brands/real/baumer.svg", color: "#003D7E" },
  { name: "Fuji Electric", country: "Japan",         logo: "/assets/brands/real/fuji-electric.svg", color: "#DA251D" },
  { name: "Festo",         country: "Germany",       logo: "/assets/brands/real/festo.svg", color: "#007CC0" },
  { name: "SMC",           country: "Japan",         logo: "/assets/brands/real/smc.svg", color: "#0F4C9C" },
  { name: "Norgren",       country: "UK",            logo: "/assets/brands/real/norgren.ico", color: "#004A98" },
  { name: "AirTAC",        country: "Taiwan, China", logo: "/assets/brands/real/airtac.ico", color: "#005BAC" },
  { name: "Burkert",       country: "Germany",       logo: "/assets/brands/real/burkert.svg", color: "#1A3A6C" },
  { name: "Dungs",         country: "Germany",       logo: "/assets/brands/real/dungs.svg", color: "#003D7E" },
  { name: "ASCA",          country: "France",        logo: "/assets/brands/real/asca.svg", color: "#E2001A" },
  { name: "Danfoss",       country: "Denmark",       logo: "/assets/brands/real/danfoss.svg", color: "#003D7E" },
  { name: "Lenze",         country: "Germany",       logo: "/assets/brands/real/lenze.svg", color: "#005CA9" },
  { name: "Toshiba",       country: "Japan",         logo: "/assets/brands/real/toshiba.svg", color: "#FF0000" },
  { name: "Weidmüller",    country: "Germany",       logo: "/assets/brands/real/weidmuller.svg", color: "#006F4E" },
  { name: "Phoenix Contact", country: "Germany",     logo: "/assets/brands/real/phoenix-contact.svg", color: "#0F4C9C" },
  { name: "Legrand",       country: "France",        logo: "/assets/brands/real/legrand.svg", color: "#C8102E" },
  { name: "SKF",           country: "Sweden",        logo: "/assets/brands/real/skf.svg", color: "#003D7E" },
  { name: "Finder",        country: "Italy",         logo: "/assets/brands/real/finder.svg", color: "#005CA9" },
  { name: "ebm-papst",     country: "Germany",       logo: "/assets/brands/real/ebmpapst.svg", color: "#003D7E" },
  { name: "Leuze",         country: "Germany",       logo: "/assets/brands/real/leuze-electronic.svg", color: "#000000" },
  { name: "CHINT",         country: "China",         logo: "/assets/brands/real/chint.svg", color: "#E60012" },
  { name: "EUCHNER",       country: "Germany",       logo: "/assets/brands/real/euchner.svg", color: "#E2001A" },
  { name: "Delta",         country: "Taiwan, China", logo: "/assets/brands/real/delta-favicon.ico",     color: "#005BAC" },
  { name: "VEGA",          country: "Germany",       logo: "/assets/brands/real/vega.svg",           color: "#1678c3" },
  { name: "Kinco",         country: "China",         logo: "/assets/brands/real/kinco.svg",     color: "#005BAC" },
  { name: "Allen-Bradley", country: "USA",           logo: "/assets/brands/real/allen-bradley.svg", color: "#CC0000" }
];

/* ---- 10 Product categories — used on home page
   `img` is a representative product photo, used as a thumbnail for the category card. */
const CATEGORIES_HOME = [
  { id: "drives",   no: "01", title: "Drives & Motion Control", items: "VFDs · Servo Drives · Inverters · Soft Starters · Controllers",
    desc: "Complete drive lineup from 0.2kW to 22kW+, including vector and servo control.", img: "/assets/products/CIMR-AB4A0011FBA.jpg" },
  { id: "plc",      no: "02", title: "PLC & Automation",       items: "PLCs · I/O Modules · Industrial PCs",
    desc: "Modular PLCs, remote I/O and backplanes for machine and process control.", img: "/assets/products/6ES7212-1AE40-0XB0.jpg" },
  { id: "hmi",      no: "03", title: "HMI & Display",           items: "HMIs · Touch Panels · Industrial Monitors",
    desc: "Touchscreen panels from 4\" to 15\" with multi-protocol support.", img: "/assets/products/PFXGP4301TADW.jpg" },
  { id: "sensors",  no: "04", title: "Sensors & Instrumentation", items: "Proximity · Photoelectric · Pressure · Flow · Level",
    desc: "Inductive, photoelectric, radar level, pressure and encoder sensors.", img: "/assets/products/PS6X.2SWYDBXATKMKHAXXXXXXX.jpg" },
  { id: "motors",   no: "05", title: "Motors & Drives",          items: "AC Motors · Servo Motors · Gear Motors · Steppers",
    desc: "Servo, gear and stepper motors matched to drives for turnkey systems.", img: "/assets/products/R88M-KE75030H.jpg" },
  { id: "elec",     no: "06", title: "Electrical Components",    items: "MCBs · MCCBs · Contactors · Relays · Terminal Blocks",
    desc: "DIN-rail components, protection and switching for control cabinets.", img: "/assets/products/3RM1002-1AA04.jpg" },
  { id: "power",    no: "07", title: "Power Supply & Conversion", items: "Power Supplies · UPS · Converters · Transformers",
    desc: "Industrial-grade power supplies, DC-UPS and voltage conversion.", img: "/assets/products/3AFE68257913.jpg" },
  { id: "comm",     no: "08", title: "Industrial Communication",  items: "Industrial Gateways · Switches · Cabling · IoT · IIoT",
    desc: "Protocol gateways, managed switches and fieldbus cabling.", img: "/assets/products/SKH-F48.jpg" },
  { id: "pneu",     no: "09", title: "Pneumatics & Hydraulics",   items: "Valves · Cylinders · FRLs · Fittings · Solenoid Valves",
    desc: "Pneumatic and hydraulic components for actuators and motion.", img: "/assets/products/5GN-20-K.jpg" },
  { id: "gear",     no: "10", title: "Gear & Transmission Equipment", items: "Gearboxes · Gear Motors · Couplings · Reducers",
    desc: "Speed reducers, gear motors and couplings for torque transfer.", img: "/assets/products/5GN-20-K.jpg" }
];

const CATEGORIES = {
  controllers: "PLC & Controllers",
  hmi: "HMI & Panel PCs",
  servo: "Servo Systems",
  drives: "Drives & Starters",
  sensors: "Sensors & Instruments",
  spares: "Spare Parts & Components"
};

/* Brands stocked here that are disclosed compatible/non-OEM parts, not authentic branded
 * product (e.g. PWERUN's FX3U-instruction-set-compatible board, sold under `brand: "PWERUN"`
 * rather than "Mitsubishi" precisely so this distinction holds; "Generic" for parts with no
 * single identifiable manufacturer). buildMetaDescription() in js/main.js and
 * scripts/build-product-pages.js both read this to skip the "Genuine ..." claim — that word is
 * a factual OEM-authenticity assertion and would be false for these. Add a brand here whenever
 * a SKU is added under a brand name that itself signals "compatible/not OEM" rather than the
 * real manufacturer's name. */
const NON_GENUINE_BRANDS = new Set(["Generic"]);

const STATUS_LABEL = {
  instock: { label: "In Stock", cls: "instock" },
  legacy: { label: "Legacy Line", cls: "legacy" },
  discont: { label: "Replaced", cls: "discont" },
  quote: { label: "Availability on Request", cls: "quote" }
};
