0:000 secondsFor large language models to be truly useful, they often need to interact with external data sources and services and tools.
0:077 secondsAnd until recently, that was typically done with application programming interfaces or APIs.
0:1414 secondsNow, in late 2024, Anthropic introduced a new open standard protocol, that's model context protocol or MCP.
0:2727 secondsAnd it has already made quite the splash and it standardizes how applications provide context to LLMs.
0:3535 secondsSo let's define these two terms MCP and API and take a look at their similarities and differences.
Chapter 2: Understanding MCP structure
0:4444 secondsNow a good metaphor for MCP is that it's kind of like a USB-C port for your AI applications and that's because it standardize its connections between AI applications, LLM's
0:5454 secondsand external data sources. So, if you think about Just your standard laptop that you might be using.
1:031 minute, 3 secondsWell, that probably has a set of USB-C ports attached to it. That's a really old one.
1:111 minute, 11 secondsAnd in those ports, well, you can plug in all sorts of cables and they will use the USB-c standard to interface with all sorts peripherals.
1:221 minute, 22 secondsSo perhaps you've plugged one of these things into a monitor.
1:261 minute, 26 secondsAnother one is connected to an external disk drive and perhaps you've also added in a power supply for the third one.
1:341 minute, 34 secondsIt really doesn't matter who makes the peripherals, they all work together using this common standard.
1:411 minute, 41 secondsWell, MCP is kind of like that.
1:441 minute, 44 secondsSo if we take a look at really what's in it, there is an MCP host and that also runs a number of MCP clients.
1:561 minute, 56 secondsNow, each client opens a JSON RPC 2.0 session using
2:012 minutes, 1 secondthe protocol that comes with MCP, so the MCP protocol, and that connects to external MCP servers.
2:132 minutes, 13 secondsSo we have a client-server relationship here. Now, servers, those expose capabilities.
2:202 minutes, 20 secondsSo perhaps we've got a server for access to a database, maybe we've got another one which gives us access to a code repository.
2:292 minutes, 29 secondsAnd then maybe we have another server that gives us to an email server.
2:362 minutes, 36 secondsSo if we go back to the USB-C analogy, we can think of the laptop as being kind of like the MCP host.
2:442 minutes, 44 secondsThe MCB protocol, this is really what's signified by the USB C connection.
2:512 minutes, 51 secondsAnd then the drive and the monitor and the power supply. We can think of those really as MCP servers.
2:592 minutes, 59 secondsOkay, so that's the architecture, but what are the capabilities of MCP? Well, it addresses two main needs of LLM applications.
Chapter 3: Capabilities and primitives
3:083 minutes, 8 secondsAnd when I say LLMs applications, I particularly mean AI agents.
3:153 minutes, 15 secondsAnd those two needs, one is to provide context in the form of contextual data And the other is to enable tools and the usage of tools by these AI agents.
3:303 minutes, 30 secondsSo it provides a standard way for an AI agent to retrieve external context, which means things like documents and knowledge base entries and database records that sort of thing,
3:403 minutes, 40 secondsand it can also execute actions or tools like maybe run a web search or call an external service or perform some calculations.
3:493 minutes, 49 secondsNow that's all done through this MPC server that I mentioned and that advertises a bunch of primitives.
4:014 minutes, 1 secondSo let's take a look at three of them. Now one of the primitives is called tools and tools are discrete actions or functions the AI can call.
4:134 minutes, 13 secondsSo a weather service that might expose a get weather tool or a calendar service that may expose a create event tool.
4:214 minutes, 21 secondsNow the server name advertises each tools name, It's description, the input and output schema in its capabilities listing as well.
4:294 minutes, 29 secondsNow when an LLM uses an MCP client to invoke a tool, the MCP server executes the underlying function.
4:374 minutes, 37 secondsSo that's tools. Now another primitive is resources. And resources are read only data items or documents the server can provide.
4:494 minutes, 49 secondsWhich the client can then retrieve on demand, so text files, database schema, file contents, that sort of thing.
4:554 minutes, 55 secondsAnd then we also have as an additional primitive prompt templates, and those are predefined templates providing suggested prompts.
5:065 minutes, 6 secondsNow, not every MCP server will use all three primitives.
5:115 minutes, 11 secondsIn fact, many just focus on tools currently, but the important thing to understand here,
5:175 minutes, 17 secondsis an AI agent can query an MCP server at runtime to discover what primitives are available and then invoke those capabilities in a uniform way.
5:285 minutes, 28 secondsBecause every MCP's server publishes a machine readable catalog, so tools/list and resources/list and prompts/list,
5:375 minutes, 37 secondsagents can discover and then use new functionality without redeploying code. OK, so that's MCPs.
Chapter 4: API overview
5:455 minutes, 45 secondsWhat about APIs? Well APIs are another way of letting one system access another system's functionality or data.
5:525 minutes, 52 secondsAn application programming interface is to find a set of rules or protocols describing how to request information or services.
5:595 minutes, 59 secondsAnd by using APIs, developers can integrate capabilities from external systems instead of building everything from scratch.
6:066 minutes, 6 secondsSo an e-commerce site can use a payment API to process credit card payments, for example. Now the API acts as an abstraction layer.
6:146 minutes, 14 secondsSo we have the requesting application, the client, well that doesn't need to know the internal details of the service that it wants to invoke, the server.
6:276 minutes, 27 secondsIt's all kind of abstracted away from it, because the server processes the request and the only thing we need to know is how to format the requests and understand the responses using the API.
6:406 minutes, 40 secondsThat's really all there is to it. Now there are a lot of different API styles but One of the most ubiquitous is the RESTful API style.
6:526 minutes, 52 secondsYou can kind of think of that as really the, essentially the web default API. And a RESTFUL API communicates over HTTP.
7:017 minutes, 1 secondSo this call here is an HTTP call with RESTfUL API where clients interact using standard HTTP methods.
7:107 minutes, 10 secondsSo they might use GET, for example, to retrieve data. They might use.
7:157 minutes, 15 secondsPost to create data, put to update data, and delete to remove data.
7:247 minutes, 24 secondsSo for example, a REST API for a library system might have an endpoint that looks something like get, and then we say /books,
7:337 minutes, 33 seconds/123 if we want to fetch book number one, two, threes, details.
7:407 minutes, 40 secondsOr we might use a post and say post slash loans. If we want to borrow a book.
7:477 minutes, 47 secondsEach such endpoint returns data, often in a JSON format, representing the result.
7:547 minutes, 54 secondsAnd in fact, many commercial large language models are offered over REST. Send a JSON prompt, get a JSON completion back.
8:058 minutes, 5 secondsAI agents might also use REST APIs to perform a web search or interact with a company's internal REST services.
8:128 minutes, 12 secondsSo, MCP and APIs, they share... Many similarities, not least that they are both considered client-server model architectures.
Chapter 5: Similarities of MCP and APIs
8:258 minutes, 25 secondsSo in a REST API, a client sends an HTTP request like those gets or posts I just mentioned to a server, and then the server returns a response in MCP.
8:358 minutes, 35 secondsThe MCP client sends the request like tools slash call to an MCP server and receives a response.
8:418 minutes, 41 secondsSo they really both offer layer of abstraction so that one system doesn't need to know the low level details of another's internals.
8:538 minutes, 53 secondsThe implementation details there, they're hidden. The client just follows the interface.
8:588 minutes, 58 secondsSo both MCP and APIs, they really help to simplify things, specifically simplifying integration, letting developers wire systems together instead of reinventing wheels.
9:129 minutes, 12 secondsBut MCP and APIs have some fundamental differences too.
Chapter 6: Key differences
9:199 minutes, 19 secondsAnd let's start with purpose built, which we can really consider as MCP's kind of area,
9:289 minutes, 28 secondsversus general purpose, which we could really think of as being more of API's domain.
9:359 minutes, 35 secondsSo the model context protocol, it was explicitly designed to integrate LLM applications with external data and tools.
9:439 minutes, 43 secondsIt standardizes patterns like providing context data and invoking tools in ways that align with how AI agents operate.
9:529 minutes, 52 secondsBut APIs on the other hand, they weren't created specifically with AI or LLMs in mind and that means that MCP bakes in certain assumptions that are useful for AI.
10:0310 minutes, 3 secondsNow that includes one of MCP's strongest advantages and that is the fact that it supports dynamic discovery.
10:1310 minutes, 13 secondsSo what do I mean by that? Well, an MCP client can just simply ask an MCPserver, hey, what can you do?
10:2010 minutes, 20 secondsAnd it will get back a description of all available functions and data that server offers.
10:2710 minutes, 27 secondsNow the client or the LLM application using it can then adapt to whatever happens to be available.
10:3410 minutes, 34 secondsTraditional REST APIs, they don't typically expose an equivalent runtime discovery mechanism and if the API changes, new endpoints are added the client needs to be updated by a developer.
10:4410 minutes, 44 secondsMCP is kind of flipping this model because the AI agents can retrieve the latest capabilities list from a server each time it connects and then it can pick up new features automatically.
10:5510 minutes, 55 secondsNow another big difference relates to standardization as well, specifically standardization of interface,
11:0311 minutes, 3 secondsand the difference here is that every MCP server regardless of what service or what data it connects to
11:1111 minutes, 11 secondsspeaks the same protocol and follows the same patterns, whereas each API is unique.
11:1711 minutes, 17 secondsThe specific endpoints and the parameter formats and the authentication schemes, they vary between services.
11:2411 minutes, 24 secondsSo if an AI agent wants to use five different REST APIs, it might need five different adapters, whereas five MCP servers respond to the exact same calls.
11:3411 minutes, 34 secondsBuild once, integrate many.
11:3711 minutes, 37 secondsOkay, so similar, but different, but here's the kicker.
Chapter 7: Integrating MCP and APIs
11:4211 minutes, 42 secondsWhen it comes to MCP, many MCP servers, when we actually look at their implementation, they actually use traditional APIs to do their work.
11:5511 minutes, 55 secondsIn many cases, an MCP server is essentially a wrapper around an existing API,
12:0312 minutes, 3 secondstranslating between the MCP format and then the underlying services native interface by using that API,
12:1312 minutes, 13 secondslike the mcp github server, which exposes high level tools such as repository/list as mcb primitives,
12:2212 minutes, 22 secondsbut then it internally translates each tool call into the corresponding githubs rest api request.
12:2812 minutes, 28 secondsSo MCP and apis are not adversaries they're layers, they're layers in an AI stack.
12:3512 minutes, 35 secondsMCP might use APIs under the hood while providing a more AI friendly interface on top.
12:4212 minutes, 42 secondsAnd today you can find MCP service for file systems, Google Maps, Docker, Spotify, and a growing list of enterprise data sources.
12:5112 minutes, 51 secondsAnd thanks to MCP, those services can now be better integrated into AI agents in a standardized way.

Sync to video time
