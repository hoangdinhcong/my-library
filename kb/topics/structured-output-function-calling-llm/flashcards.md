---
topic: "structured-output-function-calling-llm"
domain: "ai-engineering"
created: "2026-04-09"
total_cards: 18
---

### Card 1
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is the fundamental difference between JSON mode and structured outputs?
A: JSON mode only guarantees syntactically valid JSON (no parsing errors), but provides zero schema enforcement -- you may get random keys and wrong types. Structured outputs enforce a specific JSON schema via constrained decoding, guaranteeing the output matches your exact field names, types, and required properties. Always prefer structured outputs in production.

### Card 2
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: When should you use structured outputs (response_format) vs function calling (tool_use)?
A: Use **structured outputs** when the LLM's response IS the structured data (extraction, classification, report generation). Use **function calling** when the LLM needs to interact with external systems -- it selects which tool to invoke and generates the parameters, but your code executes the function. Use both together when you need structured responses AND tool invocations.

### Card 3
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: How does constrained decoding guarantee 100% schema compliance?
A: Before generation, the JSON schema is compiled into a state machine (FSM or CFG). At each token generation step, the engine checks which tokens are valid given the current state and masks out invalid tokens by setting their probability to negative infinity. The model can only sample from tokens that maintain schema validity, making it mathematically impossible to produce non-conforming output.

### Card 4
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is the key difference between FSM-based and CFG-based constrained decoding engines?
A: FSM-based engines (like Outlines) handle flat/non-recursive schemas efficiently with O(1) valid token lookup, but cannot handle recursive or deeply nested structures. CFG-based engines (XGrammar, llama.cpp grammar mode, llguidance) support recursive schemas and complex nesting, making them more flexible for production use cases.

### Card 5
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: In OpenAI's API, what are the key schema restrictions for structured outputs?
A: (1) `additionalProperties: false` required at every object level. (2) All fields must be in `required` -- use nullable types for optional fields. (3) No `$ref` to external schemas (inline everything). (4) Max nesting depth of 5 levels. (5) Max 100 properties per object. (6) Supported types: string, number, boolean, integer, object, array, enum, anyOf.

### Card 6
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: How does Anthropic's structured output API differ from OpenAI's?
A: Anthropic uses `output_config.format` with `type: "json_schema"` (moved from the beta `output_format` parameter). The SDK provides `.parse()` for Pydantic/Zod integration. For tool use, `strict: true` enables constrained decoding on tool parameters. Previously, Anthropic used a "tool abuse" pattern (defining a fake tool to force structured output), but native JSON schema support now makes this unnecessary.

### Card 7
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What problem does the Instructor library solve, and how does it work?
A: Instructor wraps any LLM client (OpenAI, Anthropic, Gemini, etc.) to add structured output with automatic validation and retries. When a response fails Pydantic validation, Instructor automatically retries by sending the validation error back to the model, giving it a chance to self-correct. This handles semantic errors that schema enforcement alone cannot catch (e.g., age = -5 is valid JSON integer but invalid business logic).

### Card 8
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is the "quality vs. constraint tension" in structured outputs, and how do you mitigate it?
A: When constrained decoding forces the model away from its preferred tokens (all top-N tokens are schema-invalid), it must choose from lower-probability alternatives, producing technically valid but semantically awkward output. Mitigations: (1) keep schemas simple and aligned with natural language, (2) add `description` fields to schema properties, (3) fine-tune on your output format for high-volume pipelines, (4) A/B test constrained vs unconstrained to measure impact.

### Card 9
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: Scenario: You are building a data extraction pipeline that processes 10,000 documents/day. You need to extract 15 fields per document. Should you use native structured outputs, Instructor with retries, or prompt engineering with regex parsing?
A: Use **native structured outputs** (response_format with json_schema) as the primary mechanism -- 100% schema compliance with no retry overhead at scale. Add **Pydantic validators** (not full Instructor retry loops) for business logic validation. Avoid regex parsing entirely. At 10K docs/day, the retry latency from Instructor's re-ask pattern would add significant cost and time. Use Instructor only if you need cross-provider abstraction or complex semantic validation that cannot be expressed in the schema.

### Card 10
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What does `strict: true` do on a tool definition in both OpenAI and Anthropic APIs?
A: `strict: true` enables constrained decoding for the tool's input parameters, guaranteeing that the arguments the model generates will always match the tool's input schema exactly. Without strict mode, tool parameters are "best effort" -- the model usually follows the schema but may occasionally produce invalid arguments, requiring your code to handle validation errors.

### Card 11
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: How do you handle optional fields in structured output schemas given that OpenAI requires all properties to be in the `required` array?
A: Use nullable types instead of omitting from `required`. Define the property as `{"type": ["string", "null"]}` (or `{"anyOf": [{"type": "string"}, {"type": "null"}]}`). In Pydantic, use `Optional[str]` which translates to a nullable type. The field will always be present in the output but may be `null`. This maintains the `additionalProperties: false` + all-required constraint while allowing the model to indicate "no value."

### Card 12
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is a common mistake when using function calling in agent loops, and how do you prevent it?
A: A common mistake is not handling the case where the model returns a tool_use response but with semantically incorrect parameters (e.g., calling `delete_user` when the user asked to `update_user`). Schema enforcement validates structure, not intent. Prevention: (1) use clear, unambiguous tool descriptions, (2) implement confirmation steps for destructive actions, (3) validate tool choice against user intent in your orchestration layer, (4) use `tool_choice` to constrain which tools are available per turn.

### Card 13
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: Compare the Pydantic integration approach between OpenAI and Anthropic SDKs.
A: Both support Pydantic models via a `.parse()` method. **OpenAI**: `client.beta.chat.completions.parse(response_format=MyModel)` returns `completion.choices[0].message.parsed`. **Anthropic**: `client.messages.parse(output_format=MyModel)` returns `response.parsed_output`. Both convert Pydantic models to JSON schema internally, handle parsing, and return typed objects. The Anthropic SDK internally maps `output_format` to `output_config.format`.

### Card 14
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: Scenario: Your structured output extraction works perfectly for English documents but produces low-quality results for Japanese documents, even though the schema is the same. What might be happening?
A: Constrained decoding interacts with tokenization. Japanese text uses different token distributions, and when the schema forces specific field structures, the model's preferred tokens for Japanese content may conflict more frequently with schema constraints, leading to the quality-vs-constraint tension. Mitigations: (1) add explicit language instructions in the system prompt, (2) include example outputs in Japanese, (3) consider using `description` fields in the schema written in both languages, (4) test if a multilingual-optimized model performs better.

### Card 15
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is OpenAI's first-schema compilation latency, and how does it affect production systems?
A: The first time you send a new JSON schema to OpenAI, it compiles the schema into a constrained decoding state machine, which can take up to ~10 seconds. Subsequent requests with the same schema reuse the compiled version and have no extra latency. For production: (1) warm up schemas with a dummy request at startup, (2) avoid generating schemas dynamically per request, (3) cache and reuse schema definitions, (4) this is less of an issue with Anthropic and Gemini which have minimal compilation latency.

### Card 16
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: How does Instructor's retry mechanism differ from simple "retry on JSON parse error"?
A: Instructor does not just retry blindly. When validation fails (either Pydantic schema or custom validator), it sends the validation error message back to the model as context in the next attempt. For example: "Validation error: age must be between 0 and 150, got -5." The model sees exactly what went wrong and can self-correct. This is much more effective than blind retries because the model gets targeted feedback. Configurable via `max_retries` parameter.

### Card 17
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is the "tool abuse" pattern that was commonly used before native structured outputs, and why is it obsolete?
A: Before native structured output support, developers would define a fake "tool" with the desired output schema and force the model to "call" it using `tool_choice: {"type": "tool", "name": "fake_tool"}`. The model would produce structured arguments matching the schema, which were then used as the actual output (the tool was never executed). This is now obsolete because both OpenAI and Anthropic offer native `response_format` / `output_config.format` with JSON schema enforcement, which is cleaner, more performant, and purpose-built for this use case.

### Card 18
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: You need to build a provider-agnostic extraction service that works with OpenAI, Anthropic, and Gemini. What is the most pragmatic architecture?
A: Use the **Instructor library** as the abstraction layer. Define Pydantic models for your output schemas, then use `instructor.from_openai()`, `instructor.from_anthropic()`, or `instructor.from_gemini()` to create provider-specific clients. Your business logic works with Pydantic models only -- provider switching is a one-line change. Add a provider config (env var or feature flag) and implement fallback logic: if the primary provider fails after max_retries, fall back to an alternative provider. This gives you portability, automatic retries, and validation in a single pattern.
