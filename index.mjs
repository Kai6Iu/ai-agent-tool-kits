/**
 * Kai6Iu AI Agent Tool Kits (Zero Dependencies, Node 18+)
 * Drop-in tool definitions + unified executor for:
 *  - OpenAI Function Calling / Responses API / Agents SDK
 *  - Anthropic Claude Tool Use
 *  - Vercel AI SDK / LangChain DynamicStructuredTool
 *
 * Subscribe free or PRO ($2.99-$4.99/mo): https://kai6iu.github.io/
 */

export const TOOL_REGISTRY = [
  {
    "name": "calculate_landed_cost",
    "description": "Calculate 2026-2027 cross-border customs duty, VAT/GST, Section 301 & DDP margin (Kai6Iu RapidAPI $4.99/mo)",
    "host": "global-landed-cost-hs-tariff-api.p.rapidapi.com",
    "path": "/v1/calculate",
    "rapidapiUrl": "https://rapidapi.com/JackyLiu-boRo32sc0/api/global-landed-cost-hs-tariff-api",
    "parameters": {
      "type": "object",
      "properties": {
        "hsCode": {
          "type": "string",
          "description": "Example: 8518.21"
        },
        "origin": {
          "type": "string",
          "description": "Example: CN"
        },
        "destination": {
          "type": "string",
          "description": "Example: US"
        },
        "quantity": {
          "type": "string",
          "description": "Example: 100"
        },
        "fobUnitUsd": {
          "type": "string",
          "description": "Example: 14.5"
        },
        "retailUnitUsd": {
          "type": "string",
          "description": "Example: 39"
        }
      },
      "required": [
        "hsCode",
        "origin",
        "destination",
        "quantity",
        "fobUnitUsd",
        "retailUnitUsd"
      ]
    }
  },
  {
    "name": "check_vendor_status",
    "description": "Live status & incidents for 21 AI/Cloud vendors (OpenAI, Anthropic, Stripe, GitHub, Cloudflare) (Kai6Iu RapidAPI $4.99/mo)",
    "host": "ai-cloud-vendor-live-status-sla-pulse.p.rapidapi.com",
    "path": "/v1/status",
    "rapidapiUrl": "https://rapidapi.com/JackyLiu-boRo32sc0/api/ai-cloud-vendor-live-status-sla-pulse",
    "parameters": {
      "type": "object",
      "properties": {
        "vendors": {
          "type": "string",
          "description": "Example: openai,anthropic,github,cloudflare"
        },
        "sla": {
          "type": "string",
          "description": "Example: false"
        }
      },
      "required": [
        "vendors",
        "sla"
      ]
    }
  },
  {
    "name": "verify_email",
    "description": "Validate syntax, detect 120+ disposable domains & check live MX/SPF/DMARC DNS records (Kai6Iu RapidAPI $3.99/mo)",
    "host": "email-validator-disposable-live-mx-spf-dmarc.p.rapidapi.com",
    "path": "/v1/verify",
    "rapidapiUrl": "https://rapidapi.com/JackyLiu-boRo32sc0/api/email-validator-disposable-live-mx-spf-dmarc",
    "parameters": {
      "type": "object",
      "properties": {
        "email": {
          "type": "string",
          "description": "Example: hello@github.com"
        }
      },
      "required": [
        "email"
      ]
    }
  },
  {
    "name": "extract_website_metadata",
    "description": "Extract OpenGraph, JSON-LD, tech stack, social profiles & llms.txt (Kai6Iu RapidAPI $3.99/mo)",
    "host": "website-metadata-opengraph-tech-stack-llms-txt.p.rapidapi.com",
    "path": "/v1/extract",
    "rapidapiUrl": "https://rapidapi.com/JackyLiu-boRo32sc0/api/website-metadata-opengraph-tech-stack-llms-txt",
    "parameters": {
      "type": "object",
      "properties": {
        "url": {
          "type": "string",
          "description": "Example: https://github.com"
        }
      },
      "required": [
        "url"
      ]
    }
  },
  {
    "name": "convert_ecb_currency",
    "description": "Live & historical European Central Bank FX conversion (Kai6Iu RapidAPI $3.99/mo)",
    "host": "live-ecb-currency-converter-iban-tax-id-validator.p.rapidapi.com",
    "path": "/v1/convert",
    "rapidapiUrl": "https://rapidapi.com/JackyLiu-boRo32sc0/api/live-ecb-currency-converter-iban-tax-id-validator",
    "parameters": {
      "type": "object",
      "properties": {
        "from": {
          "type": "string",
          "description": "Example: USD"
        },
        "to": {
          "type": "string",
          "description": "Example: JPY"
        },
        "amount": {
          "type": "string",
          "description": "Example: 100"
        }
      },
      "required": [
        "from",
        "to",
        "amount"
      ]
    }
  },
  {
    "name": "validate_iban",
    "description": "Validate ISO 13616 IBAN MOD-97 checksum across 70+ countries (Kai6Iu RapidAPI $3.99/mo)",
    "host": "live-ecb-currency-converter-iban-tax-id-validator.p.rapidapi.com",
    "path": "/v1/iban",
    "rapidapiUrl": "https://rapidapi.com/JackyLiu-boRo32sc0/api/live-ecb-currency-converter-iban-tax-id-validator",
    "parameters": {
      "type": "object",
      "properties": {
        "iban": {
          "type": "string",
          "description": "Example: DE89370400440532013000"
        }
      },
      "required": [
        "iban"
      ]
    }
  },
  {
    "name": "validate_tax_id",
    "description": "Validate EU VAT, UK, JP T-Number & US tax IDs (Kai6Iu RapidAPI $3.99/mo)",
    "host": "live-ecb-currency-converter-iban-tax-id-validator.p.rapidapi.com",
    "path": "/v1/tax-id",
    "rapidapiUrl": "https://rapidapi.com/JackyLiu-boRo32sc0/api/live-ecb-currency-converter-iban-tax-id-validator",
    "parameters": {
      "type": "object",
      "properties": {
        "id": {
          "type": "string",
          "description": "Example: T1234567890123"
        },
        "type": {
          "type": "string",
          "description": "Example: JP_INVOICE"
        }
      },
      "required": [
        "id",
        "type"
      ]
    }
  },
  {
    "name": "url_to_markdown",
    "description": "Convert any web page into clean token-counted Markdown for LLM RAG (Kai6Iu RapidAPI $2.99/mo)",
    "host": "url-to-clean-markdown-ai-article-extractor-api.p.rapidapi.com",
    "path": "/v1/extract",
    "rapidapiUrl": "https://rapidapi.com/JackyLiu-boRo32sc0/api/url-to-clean-markdown-ai-article-extractor-api",
    "parameters": {
      "type": "object",
      "properties": {
        "url": {
          "type": "string",
          "description": "Example: https://example.com"
        },
        "maxChars": {
          "type": "string",
          "description": "Example: 20000"
        }
      },
      "required": [
        "url",
        "maxChars"
      ]
    }
  },
  {
    "name": "lookup_domain_rdap",
    "description": "Live IANA RDAP WHOIS, registrar, domain age, expiry & DNS security grade (Kai6Iu RapidAPI $2.99/mo)",
    "host": "domain-whois-rdap-live-dns-email-security-audit.p.rapidapi.com",
    "path": "/v1/lookup",
    "rapidapiUrl": "https://rapidapi.com/JackyLiu-boRo32sc0/api/domain-whois-rdap-live-dns-email-security-audit",
    "parameters": {
      "type": "object",
      "properties": {
        "domain": {
          "type": "string",
          "description": "Example: github.com"
        }
      },
      "required": [
        "domain"
      ]
    }
  },
  {
    "name": "get_public_holidays",
    "description": "Official national public holidays for 115+ countries (Kai6Iu RapidAPI $2.99/mo)",
    "host": "global-public-holidays-business-days-calculator.p.rapidapi.com",
    "path": "/v1/holidays",
    "rapidapiUrl": "https://rapidapi.com/JackyLiu-boRo32sc0/api/global-public-holidays-business-days-calculator",
    "parameters": {
      "type": "object",
      "properties": {
        "country": {
          "type": "string",
          "description": "Example: US"
        },
        "year": {
          "type": "string",
          "description": "Example: 2026"
        }
      },
      "required": [
        "country",
        "year"
      ]
    }
  },
  {
    "name": "add_business_days",
    "description": "Add N business days skipping weekends and official national holidays (Kai6Iu RapidAPI $2.99/mo)",
    "host": "global-public-holidays-business-days-calculator.p.rapidapi.com",
    "path": "/v1/add-business-days",
    "rapidapiUrl": "https://rapidapi.com/JackyLiu-boRo32sc0/api/global-public-holidays-business-days-calculator",
    "parameters": {
      "type": "object",
      "properties": {
        "country": {
          "type": "string",
          "description": "Example: US"
        },
        "start": {
          "type": "string",
          "description": "Example: 2026-12-23"
        },
        "days": {
          "type": "string",
          "description": "Example: 5"
        }
      },
      "required": [
        "country",
        "start",
        "days"
      ]
    }
  },
  {
    "name": "audit_onpage_seo",
    "description": "0-100 on-page SEO audit, headers, sitemap & GPTBot/ClaudeBot policy check (Kai6Iu RapidAPI $3.99/mo)",
    "host": "on-page-seo-audit-sitemap-xml-parser-ai-bot-checker.p.rapidapi.com",
    "path": "/v1/audit",
    "rapidapiUrl": "https://rapidapi.com/JackyLiu-boRo32sc0/api/on-page-seo-audit-sitemap-xml-parser-ai-bot-checker",
    "parameters": {
      "type": "object",
      "properties": {
        "url": {
          "type": "string",
          "description": "Example: https://example.com"
        }
      },
      "required": [
        "url"
      ]
    }
  },
  {
    "name": "audit_package_cve",
    "description": "Google OSV CVE vulnerability & SPDX license audit for npm/PyPI/Cargo/Go/Maven (Kai6Iu RapidAPI $3.99/mo)",
    "host": "open-source-package-cve-vulnerability-license-eol.p.rapidapi.com",
    "path": "/v1/audit",
    "rapidapiUrl": "https://rapidapi.com/JackyLiu-boRo32sc0/api/open-source-package-cve-vulnerability-license-eol",
    "parameters": {
      "type": "object",
      "properties": {
        "ecosystem": {
          "type": "string",
          "description": "Example: npm"
        },
        "name": {
          "type": "string",
          "description": "Example: lodash"
        },
        "version": {
          "type": "string",
          "description": "Example: 4.17.20"
        }
      },
      "required": [
        "ecosystem",
        "name",
        "version"
      ]
    }
  },
  {
    "name": "lookup_ip_asn",
    "description": "RIPE NCC IP geolocation, ASN, cloud/datacenter flag & abuse contacts (Kai6Iu RapidAPI $2.99/mo)",
    "host": "live-ip-geolocation-asn-abuse-ai-bot-user-agent.p.rapidapi.com",
    "path": "/v1/ip",
    "rapidapiUrl": "https://rapidapi.com/JackyLiu-boRo32sc0/api/live-ip-geolocation-asn-abuse-ai-bot-user-agent",
    "parameters": {
      "type": "object",
      "properties": {
        "ip": {
          "type": "string",
          "description": "Example: 1.1.1.1"
        }
      },
      "required": [
        "ip"
      ]
    }
  },
  {
    "name": "get_sec_financials",
    "description": "Official US SEC EDGAR XBRL Revenue, Net Income, EPS, Assets & Cash (Kai6Iu RapidAPI $4.99/mo)",
    "host": "us-sec-edgar-company-filings-cik-xbrl-financials.p.rapidapi.com",
    "path": "/v1/financials",
    "rapidapiUrl": "https://rapidapi.com/JackyLiu-boRo32sc0/api/us-sec-edgar-company-filings-cik-xbrl-financials",
    "parameters": {
      "type": "object",
      "properties": {
        "ticker": {
          "type": "string",
          "description": "Example: AAPL"
        }
      },
      "required": [
        "ticker"
      ]
    }
  },
  {
    "name": "get_sec_filings",
    "description": "Recent SEC EDGAR 10-K, 10-Q & 8-K filings by ticker (Kai6Iu RapidAPI $4.99/mo)",
    "host": "us-sec-edgar-company-filings-cik-xbrl-financials.p.rapidapi.com",
    "path": "/v1/company",
    "rapidapiUrl": "https://rapidapi.com/JackyLiu-boRo32sc0/api/us-sec-edgar-company-filings-cik-xbrl-financials",
    "parameters": {
      "type": "object",
      "properties": {
        "ticker": {
          "type": "string",
          "description": "Example: NVDA"
        },
        "forms": {
          "type": "string",
          "description": "Example: 10-K,10-Q,8-K"
        },
        "limit": {
          "type": "string",
          "description": "Example: 10"
        }
      },
      "required": [
        "ticker",
        "forms",
        "limit"
      ]
    }
  },
  {
    "name": "get_crypto_arbitrage",
    "description": "Multi-exchange spot prices (Kraken/Coinbase/Bitstamp) & gross arbitrage spread (Kai6Iu RapidAPI $3.99/mo)",
    "host": "real-time-crypto-ticker-arbitrage-spread-ohlc.p.rapidapi.com",
    "path": "/v1/ticker",
    "rapidapiUrl": "https://rapidapi.com/JackyLiu-boRo32sc0/api/real-time-crypto-ticker-arbitrage-spread-ohlc",
    "parameters": {
      "type": "object",
      "properties": {
        "symbol": {
          "type": "string",
          "description": "Example: BTC"
        },
        "quote": {
          "type": "string",
          "description": "Example: USD"
        }
      },
      "required": [
        "symbol",
        "quote"
      ]
    }
  },
  {
    "name": "search_remote_jobs",
    "description": "Live deduplicated remote engineering/AI/DevOps jobs from Remotive & Jobicy (Kai6Iu RapidAPI $3.99/mo)",
    "host": "global-remote-tech-jobs-aggregator-search-api.p.rapidapi.com",
    "path": "/v1/search",
    "rapidapiUrl": "https://rapidapi.com/JackyLiu-boRo32sc0/api/global-remote-tech-jobs-aggregator-search-api",
    "parameters": {
      "type": "object",
      "properties": {
        "q": {
          "type": "string",
          "description": "Example: engineer"
        },
        "limit": {
          "type": "string",
          "description": "Example: 10"
        }
      },
      "required": [
        "q",
        "limit"
      ]
    }
  },
  {
    "name": "get_weather_aqi",
    "description": "14-day city weather forecast, US/EU AQI, PM2.5 & UV index (Kai6Iu RapidAPI $2.99/mo)",
    "host": "global-weather-forecast-air-quality-aqi-uv-index.p.rapidapi.com",
    "path": "/v1/forecast",
    "rapidapiUrl": "https://rapidapi.com/JackyLiu-boRo32sc0/api/global-weather-forecast-air-quality-aqi-uv-index",
    "parameters": {
      "type": "object",
      "properties": {
        "city": {
          "type": "string",
          "description": "Example: Tokyo"
        },
        "days": {
          "type": "string",
          "description": "Example: 5"
        }
      },
      "required": [
        "city",
        "days"
      ]
    }
  },
  {
    "name": "get_usgs_earthquakes",
    "description": "Live USGS global earthquake feed filtered by magnitude (Kai6Iu RapidAPI $2.99/mo)",
    "host": "global-weather-forecast-air-quality-aqi-uv-index.p.rapidapi.com",
    "path": "/v1/earthquakes",
    "rapidapiUrl": "https://rapidapi.com/JackyLiu-boRo32sc0/api/global-weather-forecast-air-quality-aqi-uv-index",
    "parameters": {
      "type": "object",
      "properties": {
        "minMagnitude": {
          "type": "string",
          "description": "Example: 4.5"
        },
        "limit": {
          "type": "string",
          "description": "Example: 15"
        }
      },
      "required": [
        "minMagnitude",
        "limit"
      ]
    }
  },
  {
    "name": "get_nasa_hazards",
    "description": "Live NASA EONET natural hazards (wildfires, storms, volcanoes) (Kai6Iu RapidAPI $2.99/mo)",
    "host": "global-weather-forecast-air-quality-aqi-uv-index.p.rapidapi.com",
    "path": "/v1/hazards",
    "rapidapiUrl": "https://rapidapi.com/JackyLiu-boRo32sc0/api/global-weather-forecast-air-quality-aqi-uv-index",
    "parameters": {
      "type": "object",
      "properties": {
        "limit": {
          "type": "string",
          "description": "Example: 10"
        }
      },
      "required": [
        "limit"
      ]
    }
  },
  {
    "name": "parse_rss_feed",
    "description": "Parse RSS 2.0, Atom & Podcast XML into clean JSON (Kai6Iu RapidAPI $2.99/mo)",
    "host": "universal-rss-atom-podcast-feed-to-clean-json-api.p.rapidapi.com",
    "path": "/v1/parse",
    "rapidapiUrl": "https://rapidapi.com/JackyLiu-boRo32sc0/api/universal-rss-atom-podcast-feed-to-clean-json-api",
    "parameters": {
      "type": "object",
      "properties": {
        "url": {
          "type": "string",
          "description": "Example: https://hnrss.org/frontpage"
        },
        "limit": {
          "type": "string",
          "description": "Example: 10"
        }
      },
      "required": [
        "url",
        "limit"
      ]
    }
  },
  {
    "name": "lookup_postal_code",
    "description": "Lookup city, state & coordinates across 60+ countries by postal/ZIP code (Kai6Iu RapidAPI $2.99/mo)",
    "host": "global-postal-zip-code-city-geocoding-distance-api.p.rapidapi.com",
    "path": "/v1/postal",
    "rapidapiUrl": "https://rapidapi.com/JackyLiu-boRo32sc0/api/global-postal-zip-code-city-geocoding-distance-api",
    "parameters": {
      "type": "object",
      "properties": {
        "country": {
          "type": "string",
          "description": "Example: US"
        },
        "code": {
          "type": "string",
          "description": "Example: 10001"
        }
      },
      "required": [
        "country",
        "code"
      ]
    }
  },
  {
    "name": "lookup_barcode",
    "description": "Validate EAN/UPC barcode & lookup product nutrition, allergens & Nutri-Score (Kai6Iu RapidAPI $3.99/mo)",
    "host": "global-barcode-upc-ean-product-nutrition-lookup-api.p.rapidapi.com",
    "path": "/v1/lookup",
    "rapidapiUrl": "https://rapidapi.com/JackyLiu-boRo32sc0/api/global-barcode-upc-ean-product-nutrition-lookup-api",
    "parameters": {
      "type": "object",
      "properties": {
        "code": {
          "type": "string",
          "description": "Example: 3017620422003"
        }
      },
      "required": [
        "code"
      ]
    }
  },
  {
    "name": "search_fda_recalls",
    "description": "Live US OpenFDA food & drug safety recalls (Kai6Iu RapidAPI $3.99/mo)",
    "host": "global-barcode-upc-ean-product-nutrition-lookup-api.p.rapidapi.com",
    "path": "/v1/fda-recalls",
    "rapidapiUrl": "https://rapidapi.com/JackyLiu-boRo32sc0/api/global-barcode-upc-ean-product-nutrition-lookup-api",
    "parameters": {
      "type": "object",
      "properties": {
        "type": {
          "type": "string",
          "description": "Example: food"
        },
        "limit": {
          "type": "string",
          "description": "Example: 10"
        }
      },
      "required": [
        "type",
        "limit"
      ]
    }
  },
  {
    "name": "lookup_doi",
    "description": "CrossRef DOI scholarly metadata, citations & APA formatting (Kai6Iu RapidAPI $2.99/mo)",
    "host": "academic-papers-doi-citations-arxiv-search-api.p.rapidapi.com",
    "path": "/v1/doi",
    "rapidapiUrl": "https://rapidapi.com/JackyLiu-boRo32sc0/api/academic-papers-doi-citations-arxiv-search-api",
    "parameters": {
      "type": "object",
      "properties": {
        "doi": {
          "type": "string",
          "description": "Example: 10.1038/nature12373"
        }
      },
      "required": [
        "doi"
      ]
    }
  },
  {
    "name": "lookup_isbn",
    "description": "Open Library ISBN book metadata, authors & cover lookup (Kai6Iu RapidAPI $2.99/mo)",
    "host": "academic-papers-doi-citations-arxiv-search-api.p.rapidapi.com",
    "path": "/v1/isbn",
    "rapidapiUrl": "https://rapidapi.com/JackyLiu-boRo32sc0/api/academic-papers-doi-citations-arxiv-search-api",
    "parameters": {
      "type": "object",
      "properties": {
        "isbn": {
          "type": "string",
          "description": "Example: 9780140328721"
        }
      },
      "required": [
        "isbn"
      ]
    }
  },
  {
    "name": "redact_pii_secrets",
    "description": "Redact emails, phones, SSNs, credit cards & API secrets before LLM prompts (Kai6Iu RapidAPI $2.99/mo)",
    "host": "llm-pii-redactor-secret-scanner-nlp-readability-api.p.rapidapi.com",
    "path": "/v1/redact",
    "rapidapiUrl": "https://rapidapi.com/JackyLiu-boRo32sc0/api/llm-pii-redactor-secret-scanner-nlp-readability-api",
    "parameters": {
      "type": "object",
      "properties": {
        "text": {
          "type": "string",
          "description": "Example: Contact alice@acme.com with key sk-test1234567890abcdef"
        }
      },
      "required": [
        "text"
      ]
    }
  },
  {
    "name": "validate_phone_e164",
    "description": "Parse & validate E.164 international phone numbers across 49 countries (Kai6Iu RapidAPI $2.99/mo)",
    "host": "llm-pii-redactor-secret-scanner-nlp-readability-api.p.rapidapi.com",
    "path": "/v1/phone",
    "rapidapiUrl": "https://rapidapi.com/JackyLiu-boRo32sc0/api/llm-pii-redactor-secret-scanner-nlp-readability-api",
    "parameters": {
      "type": "object",
      "properties": {
        "number": {
          "type": "string",
          "description": "Example: +442079460958"
        }
      },
      "required": [
        "number"
      ]
    }
  },
  {
    "name": "calculate_global_vat",
    "description": "Calculate 2026-2027 standard & reduced VAT/GST rates by ISO country code (Kai6Iu RapidAPI $2.99/mo)",
    "host": "llm-pii-redactor-secret-scanner-nlp-readability-api.p.rapidapi.com",
    "path": "/v1/vat",
    "rapidapiUrl": "https://rapidapi.com/JackyLiu-boRo32sc0/api/llm-pii-redactor-secret-scanner-nlp-readability-api",
    "parameters": {
      "type": "object",
      "properties": {
        "country": {
          "type": "string",
          "description": "Example: DE"
        },
        "amount": {
          "type": "string",
          "description": "Example: 100"
        }
      },
      "required": [
        "country",
        "amount"
      ]
    }
  }
];

/** Returns tool array formatted for OpenAI Chat Completions & Agents SDK */
export function getOpenAITools(filterNames = null) {
  const list = filterNames ? TOOL_REGISTRY.filter(t => filterNames.includes(t.name)) : TOOL_REGISTRY;
  return list.map(t => ({
    type: "function",
    function: {
      name: t.name,
      description: t.description,
      parameters: t.parameters
    }
  }));
}

/** Returns tool array formatted for Anthropic Claude Messages API (tools[]) */
export function getAnthropicTools(filterNames = null) {
  const list = filterNames ? TOOL_REGISTRY.filter(t => filterNames.includes(t.name)) : TOOL_REGISTRY;
  return list.map(t => ({
    name: t.name,
    description: t.description,
    input_schema: t.parameters
  }));
}

/** Executes any Kai6Iu tool call returned by OpenAI, Anthropic, LangChain, or custom agents */
export async function executeToolCall(toolName, args = {}, rapidApiKey = process.env.RAPIDAPI_KEY || "") {
  const tool = TOOL_REGISTRY.find(t => t.name === toolName);
  if (!tool) throw new Error(`Unknown Kai6Iu tool: ${toolName}`);
  if (!rapidApiKey) {
    throw new Error(`Missing RAPIDAPI_KEY. Subscribe free or PRO at ${tool.rapidapiUrl}`);
  }
  const qs = new URLSearchParams();
  for (const [k, v] of Object.entries(args || {})) {
    if (v !== undefined && v !== null) qs.set(k, String(v));
  }
  const url = `https://${tool.host}${tool.path}${qs.toString() ? "?" + qs.toString() : ""}`;
  const res = await fetch(url, {
    headers: {
      "x-rapidapi-host": tool.host,
      "x-rapidapi-key": rapidApiKey
    }
  });
  if (!res.ok) throw new Error(`RapidAPI HTTP ${res.status} on ${toolName}: ${await res.text()}`);
  return res.json();
}
