#### Efficient LLM Inference and Speculative Decoding
*Aug. 2026 - Present*
- Reproduced EAGLE-3 using Llama-3.1-8B-Instruct on vLLM (v0.27.1), evaluating system throughput, latency, and
token acceptance statistics across diverse workload settings.
- Developed an offline replay framework (vllm-eagle3-bench) to log step-by-step acceptance metrics from
single-concurrency k=3 runs and replay multiple k-scheduling policies offline, enabling direct controller comparisons
without re-running LLM serving engines.
- Conducting preliminary experiments on first-draft-token acceptance, analyzing early-position acceptance rates and
their direct impact on achievable tree verification depth.

#### Knowledge-Grounded Dual-Mode Agent & GraphRAG Platform
*Mar. 2026 - Aug. 2026*
- Engineered an integrated stateful agent platform combining LangGraph dual-mode cognitive reasoning (Reactive
vs. Deliberative CoT) with a hybrid retrieval engine, forming a closed loop from retrieval to tool execution.
- Built a dual-channel recall pipeline (BM25 sparse + dense vector) featuring Docling layout parsing and parent-child
chunking, integrating GraphRAG for multi-granularity (Local/Global) context QA.
- Integrated FastMCP server protocols for standardized tool execution (SQL querying, web search, APIs); applied
dynamic schema injection and context boundary verification to eliminate hallucination.
- Implemented MD5-hashed knowledge base versioning and constructed automated regression testing pipelines to
benchmark retrieval recall and end-to-end system latency.