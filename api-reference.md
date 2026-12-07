# Reference

> Source: [AmazonGameliftClient](src/client.ts)

## AmazonGamelift

> Source: [AmazonGamelift](src/resources/amazon-gamelift.ts)

<details>
<summary><code>acceptMatch(request: AmazonGamelift.AcceptMatchRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.AcceptMatchError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Anywhere, Container Registers a player's acceptance or rejection of a proposed FlexMatch match. A matchmaking configuration may require player acceptance; if so, then matches built with that configuration cannot be completed unless all players accept the proposed match within a specified time limit. When FlexMatch builds a match, all the matchmaking tickets involved in the proposed match are placed into status REQUIRES_ACCEPTANCE. This is a trigger for your game to get acceptance from all players in each ticket. Calls to this action are only valid for tickets that are in this status; calls for tickets not in this status result in an error. To register acceptance, specify the ticket ID, one or more players, and an acceptance response. When all players have accepted, Amazon GameLift Servers advances the matchmaking tickets to status PLACING, and attempts to create a new game session for the match. If any player rejects the match, or if acceptances are not received before a specified timeout, the proposed match is dropped. Each matchmaking ticket in the failed match is handled as follows: If the ticket has one or more players who rej

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.acceptMatch({ xAmzTarget: XAmzTarget.GameLiftAcceptMatch });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.AcceptMatchError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .acceptMatch({ xAmzTarget: XAmzTarget.GameLiftAcceptMatch })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTarget](src/models/xamz-target.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.acceptMatch(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.AcceptMatchError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.acceptMatch(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.AcceptMatchError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>claimGameServer(request: AmazonGamelift.ClaimGameServerRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.ClaimGameServerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2 (FleetIQ) Locates an available game server and temporarily reserves it to host gameplay and players. This operation is called from a game client or client service (such as a matchmaker) to request hosting resources for a new game session. In response, Amazon GameLift Servers FleetIQ locates an available game server, places it in CLAIMED status for 60 seconds, and returns connection information that players can use to connect to the game server. To claim a game server, identify a game server group. You can also specify a game server ID, although this approach bypasses Amazon GameLift Servers FleetIQ placement optimization. Optionally, include game data to pass to the game server at the start of a game session, such as a game map or player information. Add filter options to further restrict how a game server is chosen, such as only allowing game servers on ACTIVE instances to be claimed. When a game server is successfully claimed, connection information is returned. A claimed game server's utilization status remains AVAILABLE while the claim status is set to CLAIMED for up to 60 seconds. This time period gives the game server time to

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.claimGameServer({
    xAmzTarget: XAmzTargetClaimGameServer.GameLiftClaimGameServer,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.ClaimGameServerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .claimGameServer({ xAmzTarget: XAmzTargetClaimGameServer.GameLiftClaimGameServer })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetClaimGameServer](src/models/xamz-target-claim-game-server.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.claimGameServer(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.ClaimGameServerError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.claimGameServer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.ClaimGameServerError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createAlias(request: AmazonGamelift.CreateAliasRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.CreateAliasError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Anywhere, Container Creates an alias for a fleet. In most situations, you can use an alias ID in place of a fleet ID. An alias provides a level of abstraction for a fleet that is useful when redirecting player traffic from one fleet to another, such as when updating your game build. Amazon GameLift Servers supports two types of routing strategies for aliases: simple and terminal. A simple alias points to an active fleet. A terminal alias is used to display messaging or link to a URL instead of routing players to an active fleet. For example, you might use a terminal alias when a game version is no longer supported and you want to direct players to an upgrade site. To create a fleet alias, specify an alias name, routing strategy, and optional description. Each simple alias can point to only one fleet, but a fleet can have multiple aliases. If successful, a new alias record is returned, including an alias ID and an ARN. You can reassign an alias to another fleet by calling UpdateAlias. Related actions All APIs by task

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.createAlias({ xAmzTarget: XAmzTargetCreateAlias.GameLiftCreateAlias });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.CreateAliasError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .createAlias({ xAmzTarget: XAmzTargetCreateAlias.GameLiftCreateAlias })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateAlias](src/models/xamz-target-create-alias.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.createAlias(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.CreateAliasError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.createAlias(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.CreateAliasError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createBuild(request: AmazonGamelift.CreateBuildRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.CreateBuildError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Anywhere Creates a new Amazon GameLift Servers build resource for your game server binary files. Combine game server binaries into a zip file for use with Amazon GameLift Servers. When setting up a new game build for Amazon GameLift Servers, we recommend using the CLI command upload-build . This helper command combines two tasks: (1) it uploads your build files from a file directory to an Amazon GameLift Servers Amazon S3 location, and (2) it creates a new build resource. You can use the CreateBuild operation in the following scenarios: Create a new game build with build files that are in an Amazon S3 location under an Amazon Web Services account that you control. To use this option, you give Amazon GameLift Servers access to the Amazon S3 bucket. With permissions in place, specify a build name, operating system, and the Amazon S3 storage location of your game build. Upload your build files to a Amazon GameLift Servers Amazon S3 location. To use this option, specify a build name and operating system. This operation creates a new build resource and also returns an Amazon S3 location with temporary access credentials. Use the creden

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.createBuild({ xAmzTarget: XAmzTargetCreateBuild.GameLiftCreateBuild });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.CreateBuildError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .createBuild({ xAmzTarget: XAmzTargetCreateBuild.GameLiftCreateBuild })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateBuild](src/models/xamz-target-create-build.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.createBuild(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.CreateBuildError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.createBuild(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.CreateBuildError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createFleet(request: AmazonGamelift.CreateFleetRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.CreateFleetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Anywhere, Container Creates a fleet of compute resources to host your game servers. Use this operation to set up a fleet for the following compute types: Managed EC2 fleet An EC2 fleet is a set of Amazon Elastic Compute Cloud (Amazon EC2) instances. Your game server build is deployed to each fleet instance. Amazon GameLift Servers manages the fleet's instances and controls the lifecycle of game server processes, which host game sessions for players. EC2 fleets can have instances in multiple locations. Each instance in the fleet is designated a Compute. To create an EC2 fleet, provide these required parameters: Either BuildId or ScriptId ComputeType set to EC2 (the default value) EC2InboundPermissions EC2InstanceType FleetType Name RuntimeConfiguration with at least one ServerProcesses configuration If successful, this operation creates a new fleet resource and places it in NEW status while Amazon GameLift Servers initiates the fleet creation workflow. To debug your fleet, fetch logs, view performance metrics or other actions on the fleet, create a development fleet with port 22/3389 open. As a best practice, we recommend opening p

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.createFleet({ xAmzTarget: XAmzTargetCreateFleet.GameLiftCreateFleet });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.CreateFleetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .createFleet({ xAmzTarget: XAmzTargetCreateFleet.GameLiftCreateFleet })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateFleet](src/models/xamz-target-create-fleet.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.createFleet(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.CreateFleetError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.createFleet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.CreateFleetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createFleetLocations(request: AmazonGamelift.CreateFleetLocationsRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.CreateFleetLocationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Anywhere, Container Adds remote locations to an EC2 fleet and begins populating the new locations with instances. The new instances conform to the fleet's instance type, auto-scaling, and other configuration settings. You can't add remote locations to a fleet that resides in an Amazon Web Services Region that doesn't support multiple locations. Fleets created prior to March 2021 can't support multiple locations. To add fleet locations, specify the fleet to be updated and provide a list of one or more locations. If successful, this operation returns the list of added locations with their status set to NEW. Amazon GameLift Servers initiates the process of starting an instance in each added location. You can track the status of each new location by monitoring location creation events using DescribeFleetEvents. Learn more Setting up fleets Update fleet locations Amazon GameLift Servers service locations for managed hosting.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.createFleetLocations({
    xAmzTarget: XAmzTargetCreateFleetLocations.GameLiftCreateFleetLocations,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.CreateFleetLocationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .createFleetLocations({ xAmzTarget: XAmzTargetCreateFleetLocations.GameLiftCreateFleetLocations })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateFleetLocations](src/models/xamz-target-create-fleet-locations.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.createFleetLocations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.CreateFleetLocationsError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.createFleetLocations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.CreateFleetLocationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createGameServerGroup(request: AmazonGamelift.CreateGameServerGroupRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.CreateGameServerGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2 (FleetIQ) Creates a Amazon GameLift Servers FleetIQ game server group for managing game hosting on a collection of Amazon Elastic Compute Cloud instances for game hosting. This operation creates the game server group, creates an Auto Scaling group in your Amazon Web Services account, and establishes a link between the two groups. You can view the status of your game server groups in the Amazon GameLift Servers console. Game server group metrics and events are emitted to Amazon CloudWatch. Before creating a new game server group, you must have the following: An Amazon Elastic Compute Cloud launch template that specifies how to launch Amazon Elastic Compute Cloud instances with your game server build. For more information, see Launching an Instance from a Launch Template in the Amazon Elastic Compute Cloud User Guide. An IAM role that extends limited access to your Amazon Web Services account to allow Amazon GameLift Servers FleetIQ to create and interact with the Auto Scaling group. For more information, see Create IAM roles for cross-service interaction in the Amazon GameLift Servers FleetIQ Developer Guide. To create a new game se

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.createGameServerGroup({
    xAmzTarget: XAmzTargetCreateGameServerGroup.GameLiftCreateGameServerGroup,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.CreateGameServerGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .createGameServerGroup({ xAmzTarget: XAmzTargetCreateGameServerGroup.GameLiftCreateGameServerGroup })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateGameServerGroup](src/models/xamz-target-create-game-server-group.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.createGameServerGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.CreateGameServerGroupError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.createGameServerGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.CreateGameServerGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createGameSession(request: AmazonGamelift.CreateGameSessionRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.CreateGameSessionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Anywhere, Container Creates a multiplayer game session for players in a specific fleet location. This operation prompts an available server process to start a game session and retrieves connection information for the new game session. As an alternative, consider using the Amazon GameLift Servers game session placement feature with StartGameSessionPlacement, which uses the FleetIQ algorithm and queues to optimize the placement process. When creating a game session, you specify exactly where you want to place it and provide a set of game session configuration settings. The target fleet must be in ACTIVE status. You can use this operation in the following ways: To create a game session on an instance in a fleet's home Region, provide a fleet or alias ID along with your game session configuration. To create a game session on an instance in a fleet's remote location, provide a fleet or alias ID and a location name, along with your game session configuration. To create a game session on an instance in an Anywhere fleet, specify the fleet's custom location. If successful, Amazon GameLift Servers initiates a workflow to start a new game s

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.createGameSession({
    xAmzTarget: XAmzTargetCreateGameSession.GameLiftCreateGameSession,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.CreateGameSessionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .createGameSession({ xAmzTarget: XAmzTargetCreateGameSession.GameLiftCreateGameSession })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateGameSession](src/models/xamz-target-create-game-session.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.createGameSession(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.CreateGameSessionError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.createGameSession(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.CreateGameSessionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createGameSessionQueue(request: AmazonGamelift.CreateGameSessionQueueRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.CreateGameSessionQueueError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Anywhere, Container Creates a placement queue that processes requests for new game sessions. A queue finds the best available game server, then prompts it to start a new game session. A game session queue is configured with a set of destinations (Amazon GameLift Servers fleets or aliases) that determine where the queue can place new game sessions. These destinations can span multiple Amazon Web Services Regions, can use different instance types, and can include both Spot and On-Demand fleets. If the queue includes multi-location fleets, the queue can place game sessions in any of a fleet's remote locations. You can configure a queue to determine how it selects the best available placement for a new game session. Queues can prioritize placement decisions based on a combination of location, hosting cost, and player latency. You can set up the queue to use the default prioritization or provide alternate instructions using PriorityConfiguration. Request options Use this operation to make these common types of requests. Create a queue with the minimum required parameters. Name Destinations (This parameter isn't required, but a queue ca

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.createGameSessionQueue({
    xAmzTarget: XAmzTargetCreateGameSessionQueue.GameLiftCreateGameSessionQueue,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.CreateGameSessionQueueError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .createGameSessionQueue({ xAmzTarget: XAmzTargetCreateGameSessionQueue.GameLiftCreateGameSessionQueue })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateGameSessionQueue](src/models/xamz-target-create-game-session-queue.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.createGameSessionQueue(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.CreateGameSessionQueueError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.createGameSessionQueue(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.CreateGameSessionQueueError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createLocation(request: AmazonGamelift.CreateLocationRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.CreateLocationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: Anywhere Creates a custom location for use in an Anywhere fleet.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.createLocation({ xAmzTarget: XAmzTargetCreateLocation.GameLiftCreateLocation });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.CreateLocationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .createLocation({ xAmzTarget: XAmzTargetCreateLocation.GameLiftCreateLocation })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateLocation](src/models/xamz-target-create-location.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.createLocation(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.CreateLocationError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.createLocation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.CreateLocationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createMatchmakingConfiguration(request: AmazonGamelift.CreateMatchmakingConfigurationRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.CreateMatchmakingConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Anywhere, Container Defines a new matchmaking configuration for use with FlexMatch. Whether you are using FlexMatch with Amazon GameLift Servers hosting or as a standalone matchmaking service, the matchmaking configuration sets out rules for matching players and forming teams. If you're also using Amazon GameLift Servers hosting, it defines how to start game sessions for each match. Your matchmaking system can use multiple configurations to handle different game scenarios. All matchmaking requests identify the matchmaking configuration to use and provide player attributes consistent with that configuration. To create a matchmaking configuration, you must provide the following: configuration name and FlexMatch mode (with or without Amazon GameLift Servers hosting); a rule set that specifies how to evaluate players and find acceptable matches; whether player acceptance is required; and the maximum time allowed for a matchmaking attempt. When using FlexMatch with Amazon GameLift Servers hosting, you also need to identify the game session queue to use when starting a game session for the match. In addition, you must set up an Amazon S

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.createMatchmakingConfiguration({
    xAmzTarget: XAmzTargetCreateMatchmakingConfiguration.GameLiftCreateMatchmakingConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.CreateMatchmakingConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .createMatchmakingConfiguration({
    xAmzTarget: XAmzTargetCreateMatchmakingConfiguration.GameLiftCreateMatchmakingConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateMatchmakingConfiguration](src/models/xamz-target-create-matchmaking-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.createMatchmakingConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.CreateMatchmakingConfigurationError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.createMatchmakingConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.CreateMatchmakingConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createMatchmakingRuleSet(request: AmazonGamelift.CreateMatchmakingRuleSetRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.CreateMatchmakingRuleSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Anywhere, Container Creates a new rule set for FlexMatch matchmaking. A rule set describes the type of match to create, such as the number and size of teams. It also sets the parameters for acceptable player matches, such as minimum skill level or character type. To create a matchmaking rule set, provide unique rule set name and the rule set body in JSON format. Rule sets must be defined in the same Region as the matchmaking configuration they are used with. Since matchmaking rule sets cannot be edited, it is a good idea to check the rule set syntax using ValidateMatchmakingRuleSet before creating a new rule set. Learn more Build a rule set Design a matchmaker Matchmaking with FlexMatch

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.createMatchmakingRuleSet({
    xAmzTarget: XAmzTargetCreateMatchmakingRuleSet.GameLiftCreateMatchmakingRuleSet,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.CreateMatchmakingRuleSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .createMatchmakingRuleSet({
    xAmzTarget: XAmzTargetCreateMatchmakingRuleSet.GameLiftCreateMatchmakingRuleSet,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateMatchmakingRuleSet](src/models/xamz-target-create-matchmaking-rule-set.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.createMatchmakingRuleSet(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.CreateMatchmakingRuleSetError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.createMatchmakingRuleSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.CreateMatchmakingRuleSetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createPlayerSession(request: AmazonGamelift.CreatePlayerSessionRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.CreatePlayerSessionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Anywhere, Container Reserves an open player slot in a game session for a player. New player sessions can be created in any game session with an open slot that is in ACTIVE status and has a player creation policy of ACCEPT_ALL. You can add a group of players to a game session with CreatePlayerSessions . To create a player session, specify a game session ID, player ID, and optionally a set of player data. If successful, a slot is reserved in the game session for the player and a new PlayerSessions object is returned with a player session ID. The player references the player session ID when sending a connection request to the game session, and the game server can use it to validate the player reservation with the Amazon GameLift Servers service. Player sessions cannot be updated. The maximum number of players per game session is 200. It is not adjustable. Related actions All APIs by task

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.createPlayerSession({
    xAmzTarget: XAmzTargetCreatePlayerSession.GameLiftCreatePlayerSession,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.CreatePlayerSessionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .createPlayerSession({ xAmzTarget: XAmzTargetCreatePlayerSession.GameLiftCreatePlayerSession })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreatePlayerSession](src/models/xamz-target-create-player-session.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.createPlayerSession(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.CreatePlayerSessionError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.createPlayerSession(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.CreatePlayerSessionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createPlayerSessions(request: AmazonGamelift.CreatePlayerSessionsRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.CreatePlayerSessionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Anywhere, Container Reserves open slots in a game session for a group of players. New player sessions can be created in any game session with an open slot that is in ACTIVE status and has a player creation policy of ACCEPT_ALL. To add a single player to a game session, use CreatePlayerSession To create player sessions, specify a game session ID and a list of player IDs. Optionally, provide a set of player data for each player ID. If successful, a slot is reserved in the game session for each player, and new PlayerSession objects are returned with player session IDs. Each player references their player session ID when sending a connection request to the game session, and the game server can use it to validate the player reservation with the Amazon GameLift Servers service. Player sessions cannot be updated. The maximum number of players per game session is 200. It is not adjustable. Related actions All APIs by task

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.createPlayerSessions({
    xAmzTarget: XAmzTargetCreatePlayerSessions.GameLiftCreatePlayerSessions,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.CreatePlayerSessionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .createPlayerSessions({ xAmzTarget: XAmzTargetCreatePlayerSessions.GameLiftCreatePlayerSessions })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreatePlayerSessions](src/models/xamz-target-create-player-sessions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.createPlayerSessions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.CreatePlayerSessionsError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.createPlayerSessions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.CreatePlayerSessionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createScript(request: AmazonGamelift.CreateScriptRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.CreateScriptError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Anywhere Creates a new script record for your Amazon GameLift Servers Realtime script. Realtime scripts are JavaScript that provide configuration settings and optional custom game logic for your game. The script is deployed when you create a Amazon GameLift Servers Realtime fleet to host your game sessions. Script logic is executed during an active game session. To create a new script record, specify a script name and provide the script file(s). The script files and all dependencies must be zipped into a single file. You can pull the zip file from either of these locations: A locally available directory. Use the ZipFile parameter for this option. An Amazon Simple Storage Service (Amazon S3) bucket under your Amazon Web Services account. Use the StorageLocation parameter for this option. You'll need to have an Identity Access Management (IAM) role that allows the Amazon GameLift Servers service to access your S3 bucket. If the call is successful, a new script record is created with a unique script ID. If the script file is provided as a local file, the file is uploaded to an Amazon GameLift Servers-owned S3 bucket and the script re

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.createScript({ xAmzTarget: XAmzTargetCreateScript.GameLiftCreateScript });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.CreateScriptError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .createScript({ xAmzTarget: XAmzTargetCreateScript.GameLiftCreateScript })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateScript](src/models/xamz-target-create-script.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.createScript(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.CreateScriptError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.createScript(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.CreateScriptError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createVpcPeeringAuthorization(request: AmazonGamelift.CreateVpcPeeringAuthorizationRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.CreateVpcPeeringAuthorizationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2 Requests authorization to create or delete a peer connection between the VPC for your Amazon GameLift Servers fleet and a virtual private cloud (VPC) in your Amazon Web Services account. VPC peering enables the game servers on your fleet to communicate directly with other Amazon Web Services resources. After you've received authorization, use CreateVpcPeeringConnection to establish the peering connection. For more information, see VPC Peering with Amazon GameLift Servers Fleets. You can peer with VPCs that are owned by any Amazon Web Services account you have access to, including the account that you use to manage your Amazon GameLift Servers fleets. You cannot peer with VPCs that are in different Regions. To request authorization to create a connection, call this operation from the Amazon Web Services account with the VPC that you want to peer to your Amazon GameLift Servers fleet. For example, to enable your game servers to retrieve data from a DynamoDB table, use the account that manages that DynamoDB resource. Identify the following values: (1) The ID of the VPC that you want to peer with, and (2) the ID of the Amazon Web Servi

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.createVpcPeeringAuthorization({
    xAmzTarget: XAmzTargetCreateVpcPeeringAuthorization.GameLiftCreateVpcPeeringAuthorization,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.CreateVpcPeeringAuthorizationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .createVpcPeeringAuthorization({
    xAmzTarget: XAmzTargetCreateVpcPeeringAuthorization.GameLiftCreateVpcPeeringAuthorization,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateVpcPeeringAuthorization](src/models/xamz-target-create-vpc-peering-authorization.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.createVpcPeeringAuthorization(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.CreateVpcPeeringAuthorizationError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.createVpcPeeringAuthorization(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.CreateVpcPeeringAuthorizationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createVpcPeeringConnection(request: AmazonGamelift.CreateVpcPeeringConnectionRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.CreateVpcPeeringConnectionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2 Establishes a VPC peering connection between a virtual private cloud (VPC) in an Amazon Web Services account with the VPC for your Amazon GameLift Servers fleet. VPC peering enables the game servers on your fleet to communicate directly with other Amazon Web Services resources. You can peer with VPCs in any Amazon Web Services account that you have access to, including the account that you use to manage your Amazon GameLift Servers fleets. You cannot peer with VPCs that are in different Regions. For more information, see VPC Peering with Amazon GameLift Servers Fleets. Before calling this operation to establish the peering connection, you first need to use CreateVpcPeeringAuthorization and identify the VPC you want to peer with. Once the authorization for the specified VPC is issued, you have 24 hours to establish the connection. These two operations handle all tasks necessary to peer the two VPCs, including acceptance, updating routing tables, etc. To establish the connection, call this operation from the Amazon Web Services account that is used to manage the Amazon GameLift Servers fleets. Identify the following values: (1) The I

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.createVpcPeeringConnection({
    xAmzTarget: XAmzTargetCreateVpcPeeringConnection.GameLiftCreateVpcPeeringConnection,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.CreateVpcPeeringConnectionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .createVpcPeeringConnection({
    xAmzTarget: XAmzTargetCreateVpcPeeringConnection.GameLiftCreateVpcPeeringConnection,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateVpcPeeringConnection](src/models/xamz-target-create-vpc-peering-connection.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.createVpcPeeringConnection(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.CreateVpcPeeringConnectionError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.createVpcPeeringConnection(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.CreateVpcPeeringConnectionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAlias(request: AmazonGamelift.DeleteAliasRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.DeleteAliasError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Anywhere, Container Deletes an alias. This operation removes all record of the alias. Game clients attempting to access a server process using the deleted alias receive an error. To delete an alias, specify the alias ID to be deleted. Related actions All APIs by task

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.deleteAlias({ xAmzTarget: XAmzTargetDeleteAlias.GameLiftDeleteAlias });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.DeleteAliasError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .deleteAlias({ xAmzTarget: XAmzTargetDeleteAlias.GameLiftDeleteAlias })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteAlias](src/models/xamz-target-delete-alias.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.deleteAlias(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.DeleteAliasError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.deleteAlias(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.DeleteAliasError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteBuild(request: AmazonGamelift.DeleteBuildRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.DeleteBuildError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2 Deletes a build. This operation permanently deletes the build resource and any uploaded build files. Deleting a build does not affect the status of any active fleets using the build, but you can no longer create new fleets with the deleted build. To delete a build, specify the build ID. Learn more Upload a Custom Server Build All APIs by task

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.deleteBuild({ xAmzTarget: XAmzTargetDeleteBuild.GameLiftDeleteBuild });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.DeleteBuildError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .deleteBuild({ xAmzTarget: XAmzTargetDeleteBuild.GameLiftDeleteBuild })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteBuild](src/models/xamz-target-delete-build.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.deleteBuild(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.DeleteBuildError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.deleteBuild(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.DeleteBuildError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteFleet(request: AmazonGamelift.DeleteFleetRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.DeleteFleetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Anywhere Deletes all resources and information related to a fleet and shuts down any currently running fleet instances, including those in remote locations. If the fleet being deleted has a VPC peering connection, you first need to get a valid authorization (good for 24 hours) by calling CreateVpcPeeringAuthorization. You don't need to explicitly delete the VPC peering connection. To delete a fleet, specify the fleet ID to be terminated. During the deletion process, the fleet status is changed to DELETING. When completed, the status switches to TERMINATED and the fleet event FLEET_DELETED is emitted. Learn more Setting up Amazon GameLift Servers Fleets

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.deleteFleet({ xAmzTarget: XAmzTargetDeleteFleet.GameLiftDeleteFleet });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.DeleteFleetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .deleteFleet({ xAmzTarget: XAmzTargetDeleteFleet.GameLiftDeleteFleet })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteFleet](src/models/xamz-target-delete-fleet.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.deleteFleet(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.DeleteFleetError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.deleteFleet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.DeleteFleetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteFleetLocations(request: AmazonGamelift.DeleteFleetLocationsRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.DeleteFleetLocationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Anywhere, Container Removes locations from a multi-location fleet. When deleting a location, all game server processes and all instances that are still active in the location are shut down. To delete fleet locations, identify the fleet ID and provide a list of the locations to be deleted. If successful, GameLift sets the location status to DELETING, and begins to shut down existing server processes and terminate instances in each location being deleted. When completed, the location status changes to TERMINATED. Learn more Setting up Amazon GameLift Servers fleets

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.deleteFleetLocations({
    xAmzTarget: XAmzTargetDeleteFleetLocations.GameLiftDeleteFleetLocations,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.DeleteFleetLocationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .deleteFleetLocations({ xAmzTarget: XAmzTargetDeleteFleetLocations.GameLiftDeleteFleetLocations })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteFleetLocations](src/models/xamz-target-delete-fleet-locations.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.deleteFleetLocations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.DeleteFleetLocationsError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.deleteFleetLocations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.DeleteFleetLocationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteGameServerGroup(request: AmazonGamelift.DeleteGameServerGroupRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.DeleteGameServerGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2 (FleetIQ) Terminates a game server group and permanently deletes the game server group record. You have several options for how these resources are impacted when deleting the game server group. Depending on the type of delete operation selected, this operation might affect these resources: The game server group The corresponding Auto Scaling group All game servers that are currently running in the group To delete a game server group, identify the game server group to delete and specify the type of delete operation to initiate. Game server groups can only be deleted if they are in ACTIVE or ERROR status. If the delete request is successful, a series of operations are kicked off. The game server group status is changed to DELETE_SCHEDULED, which prevents new game servers from being registered and stops automatic scaling activity. Once all game servers in the game server group are deregistered, Amazon GameLift Servers FleetIQ can begin deleting resources. If any of the delete operations fail, the game server group is placed in ERROR status. Amazon GameLift Servers FleetIQ emits delete events to Amazon CloudWatch. Learn more Amazon Gam

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.deleteGameServerGroup({
    xAmzTarget: XAmzTargetDeleteGameServerGroup.GameLiftDeleteGameServerGroup,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.DeleteGameServerGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .deleteGameServerGroup({ xAmzTarget: XAmzTargetDeleteGameServerGroup.GameLiftDeleteGameServerGroup })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteGameServerGroup](src/models/xamz-target-delete-game-server-group.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.deleteGameServerGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.DeleteGameServerGroupError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.deleteGameServerGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.DeleteGameServerGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteGameSessionQueue(request: AmazonGamelift.DeleteGameSessionQueueRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.DeleteGameSessionQueueError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Anywhere, Container Deletes a game session queue. Once a queue is successfully deleted, unfulfilled StartGameSessionPlacement requests that reference the queue will fail. To delete a queue, specify the queue name.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.deleteGameSessionQueue({
    xAmzTarget: XAmzTargetDeleteGameSessionQueue.GameLiftDeleteGameSessionQueue,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.DeleteGameSessionQueueError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .deleteGameSessionQueue({ xAmzTarget: XAmzTargetDeleteGameSessionQueue.GameLiftDeleteGameSessionQueue })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteGameSessionQueue](src/models/xamz-target-delete-game-session-queue.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.deleteGameSessionQueue(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.DeleteGameSessionQueueError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.deleteGameSessionQueue(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.DeleteGameSessionQueueError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteLocation(request: AmazonGamelift.DeleteLocationRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.DeleteLocationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: Anywhere Deletes a custom location. Before deleting a custom location, review any fleets currently using the custom location and deregister the location if it is in use. For more information, see DeregisterCompute.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.deleteLocation({ xAmzTarget: XAmzTargetDeleteLocation.GameLiftDeleteLocation });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.DeleteLocationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .deleteLocation({ xAmzTarget: XAmzTargetDeleteLocation.GameLiftDeleteLocation })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteLocation](src/models/xamz-target-delete-location.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.deleteLocation(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.DeleteLocationError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.deleteLocation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.DeleteLocationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteMatchmakingConfiguration(request: AmazonGamelift.DeleteMatchmakingConfigurationRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.DeleteMatchmakingConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Anywhere, Container Permanently removes a FlexMatch matchmaking configuration. To delete, specify the configuration name. A matchmaking configuration cannot be deleted if it is being used in any active matchmaking tickets.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.deleteMatchmakingConfiguration({
    xAmzTarget: XAmzTargetDeleteMatchmakingConfiguration.GameLiftDeleteMatchmakingConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.DeleteMatchmakingConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .deleteMatchmakingConfiguration({
    xAmzTarget: XAmzTargetDeleteMatchmakingConfiguration.GameLiftDeleteMatchmakingConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteMatchmakingConfiguration](src/models/xamz-target-delete-matchmaking-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.deleteMatchmakingConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.DeleteMatchmakingConfigurationError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.deleteMatchmakingConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.DeleteMatchmakingConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteMatchmakingRuleSet(request: AmazonGamelift.DeleteMatchmakingRuleSetRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.DeleteMatchmakingRuleSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Anywhere, Container Deletes an existing matchmaking rule set. To delete the rule set, provide the rule set name. Rule sets cannot be deleted if they are currently being used by a matchmaking configuration. Learn more Build a rule set

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.deleteMatchmakingRuleSet({
    xAmzTarget: XAmzTargetDeleteMatchmakingRuleSet.GameLiftDeleteMatchmakingRuleSet,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.DeleteMatchmakingRuleSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .deleteMatchmakingRuleSet({
    xAmzTarget: XAmzTargetDeleteMatchmakingRuleSet.GameLiftDeleteMatchmakingRuleSet,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteMatchmakingRuleSet](src/models/xamz-target-delete-matchmaking-rule-set.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.deleteMatchmakingRuleSet(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.DeleteMatchmakingRuleSetError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.deleteMatchmakingRuleSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.DeleteMatchmakingRuleSetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteScalingPolicy(request: AmazonGamelift.DeleteScalingPolicyRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.DeleteScalingPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Container Deletes a fleet scaling policy. Once deleted, the policy is no longer in force and Amazon GameLift Servers removes all record of it. To delete a scaling policy, specify both the scaling policy name and the fleet ID it is associated with. To temporarily suspend scaling policies, use StopFleetActions. This operation suspends all policies for the fleet.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.deleteScalingPolicy({
    xAmzTarget: XAmzTargetDeleteScalingPolicy.GameLiftDeleteScalingPolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.DeleteScalingPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .deleteScalingPolicy({ xAmzTarget: XAmzTargetDeleteScalingPolicy.GameLiftDeleteScalingPolicy })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteScalingPolicy](src/models/xamz-target-delete-scaling-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.deleteScalingPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.DeleteScalingPolicyError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.deleteScalingPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.DeleteScalingPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteScript(request: AmazonGamelift.DeleteScriptRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.DeleteScriptError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2 Deletes a Realtime script. This operation permanently deletes the script record. If script files were uploaded, they are also deleted (files stored in an S3 bucket are not deleted). To delete a script, specify the script ID. Before deleting a script, be sure to terminate all fleets that are deployed with the script being deleted. Fleet instances periodically check for script updates, and if the script record no longer exists, the instance will go into an error state and be unable to host game sessions. Learn more Amazon GameLift Servers Amazon GameLift Servers Realtime Related actions All APIs by task

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.deleteScript({ xAmzTarget: XAmzTargetDeleteScript.GameLiftDeleteScript });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.DeleteScriptError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .deleteScript({ xAmzTarget: XAmzTargetDeleteScript.GameLiftDeleteScript })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteScript](src/models/xamz-target-delete-script.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.deleteScript(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.DeleteScriptError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.deleteScript(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.DeleteScriptError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteVpcPeeringAuthorization(request: AmazonGamelift.DeleteVpcPeeringAuthorizationRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.DeleteVpcPeeringAuthorizationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2 Cancels a pending VPC peering authorization for the specified VPC. If you need to delete an existing VPC peering connection, use DeleteVpcPeeringConnection. Related actions All APIs by task

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.deleteVpcPeeringAuthorization({
    xAmzTarget: XAmzTargetDeleteVpcPeeringAuthorization.GameLiftDeleteVpcPeeringAuthorization,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.DeleteVpcPeeringAuthorizationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .deleteVpcPeeringAuthorization({
    xAmzTarget: XAmzTargetDeleteVpcPeeringAuthorization.GameLiftDeleteVpcPeeringAuthorization,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteVpcPeeringAuthorization](src/models/xamz-target-delete-vpc-peering-authorization.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.deleteVpcPeeringAuthorization(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.DeleteVpcPeeringAuthorizationError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.deleteVpcPeeringAuthorization(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.DeleteVpcPeeringAuthorizationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteVpcPeeringConnection(request: AmazonGamelift.DeleteVpcPeeringConnectionRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.DeleteVpcPeeringConnectionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2 Removes a VPC peering connection. To delete the connection, you must have a valid authorization for the VPC peering connection that you want to delete. Once a valid authorization exists, call this operation from the Amazon Web Services account that is used to manage the Amazon GameLift Servers fleets. Identify the connection to delete by the connection ID and fleet ID. If successful, the connection is removed. Related actions All APIs by task

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.deleteVpcPeeringConnection({
    xAmzTarget: XAmzTargetDeleteVpcPeeringConnection.GameLiftDeleteVpcPeeringConnection,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.DeleteVpcPeeringConnectionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .deleteVpcPeeringConnection({
    xAmzTarget: XAmzTargetDeleteVpcPeeringConnection.GameLiftDeleteVpcPeeringConnection,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteVpcPeeringConnection](src/models/xamz-target-delete-vpc-peering-connection.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.deleteVpcPeeringConnection(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.DeleteVpcPeeringConnectionError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.deleteVpcPeeringConnection(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.DeleteVpcPeeringConnectionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deregisterCompute(request: AmazonGamelift.DeregisterComputeRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.DeregisterComputeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: Anywhere Removes a compute resource from an Anywhere fleet. Deregistered computes can no longer host game sessions through Amazon GameLift Servers. Use this operation with an Anywhere fleet that doesn't use the Amazon GameLift Servers Agent. For Anywhere fleets with the Agent, the Agent handles all compute registry tasks for you. To deregister a compute, call this operation from the compute that's being deregistered and specify the compute name and the fleet ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.deregisterCompute({
    xAmzTarget: XAmzTargetDeregisterCompute.GameLiftDeregisterCompute,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.DeregisterComputeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .deregisterCompute({ xAmzTarget: XAmzTargetDeregisterCompute.GameLiftDeregisterCompute })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeregisterCompute](src/models/xamz-target-deregister-compute.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.deregisterCompute(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.DeregisterComputeError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.deregisterCompute(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.DeregisterComputeError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deregisterGameServer(request: AmazonGamelift.DeregisterGameServerRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.DeregisterGameServerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2 (FleetIQ) Removes the game server from a game server group. As a result of this operation, the deregistered game server can no longer be claimed and will not be returned in a list of active game servers. To deregister a game server, specify the game server group and game server ID. If successful, this operation emits a CloudWatch event with termination timestamp and reason. Learn more Amazon GameLift Servers FleetIQ Guide

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.deregisterGameServer({
    xAmzTarget: XAmzTargetDeregisterGameServer.GameLiftDeregisterGameServer,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.DeregisterGameServerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .deregisterGameServer({ xAmzTarget: XAmzTargetDeregisterGameServer.GameLiftDeregisterGameServer })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeregisterGameServer](src/models/xamz-target-deregister-game-server.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.deregisterGameServer(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.DeregisterGameServerError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.deregisterGameServer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.DeregisterGameServerError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeAlias(request: AmazonGamelift.DescribeAliasRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.DescribeAliasError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Anywhere, Container Retrieves properties for an alias. This operation returns all alias metadata and settings. To get an alias's target fleet ID only, use ResolveAlias. To get alias properties, specify the alias ID. If successful, the requested alias record is returned. Related actions All APIs by task

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.describeAlias({ xAmzTarget: XAmzTargetDescribeAlias.GameLiftDescribeAlias });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.DescribeAliasError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .describeAlias({ xAmzTarget: XAmzTargetDescribeAlias.GameLiftDescribeAlias })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeAlias](src/models/xamz-target-describe-alias.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.describeAlias(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.DescribeAliasError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.describeAlias(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.DescribeAliasError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeBuild(request: AmazonGamelift.DescribeBuildRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.DescribeBuildError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2 Retrieves properties for a custom game build. To request a build resource, specify a build ID. If successful, an object containing the build properties is returned. Learn more Upload a Custom Server Build All APIs by task

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.describeBuild({ xAmzTarget: XAmzTargetDescribeBuild.GameLiftDescribeBuild });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.DescribeBuildError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .describeBuild({ xAmzTarget: XAmzTargetDescribeBuild.GameLiftDescribeBuild })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeBuild](src/models/xamz-target-describe-build.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.describeBuild(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.DescribeBuildError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.describeBuild(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.DescribeBuildError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeCompute(request: AmazonGamelift.DescribeComputeRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.DescribeComputeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Anywhere, Container Retrieves properties for a specific compute resource in an Amazon GameLift Servers fleet. You can list all computes in a fleet by calling ListCompute. Request options Provide the fleet ID and compute name. The compute name varies depending on the type of fleet. For a compute in a managed EC2 fleet, provide an instance ID. Each instance in the fleet is a compute. For a compute in a managed container fleet, provide a compute name. In a container fleet, each game server container group on a fleet instance is assigned a compute name. For a compute in an Anywhere fleet, provide a registered compute name. Anywhere fleet computes are created when you register a hosting resource with the fleet. Results If successful, this operation returns details for the requested compute resource. Depending on the fleet's compute type, the result includes the following information: For a managed EC2 fleet, this operation returns information about the EC2 instance. For an Anywhere fleet, this operation returns information about the registered compute.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.describeCompute({
    xAmzTarget: XAmzTargetDescribeCompute.GameLiftDescribeCompute,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.DescribeComputeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .describeCompute({ xAmzTarget: XAmzTargetDescribeCompute.GameLiftDescribeCompute })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeCompute](src/models/xamz-target-describe-compute.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.describeCompute(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.DescribeComputeError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.describeCompute(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.DescribeComputeError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeEc2InstanceLimits(request: AmazonGamelift.DescribeEc2InstanceLimitsRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.DescribeEc2InstanceLimitsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2 Retrieves the instance limits and current utilization for an Amazon Web Services Region or location. Instance limits control the number of instances, per instance type, per location, that your Amazon Web Services account can use. Learn more at Amazon EC2 Instance Types. The information returned includes the maximum number of instances allowed and your account's current usage across all fleets. This information can affect your ability to scale your Amazon GameLift Servers fleets. You can request a limit increase for your account by using the Service limits page in the Amazon GameLift Servers console. Instance limits differ based on whether the instances are deployed in a fleet's home Region or in a remote location. For remote locations, limits also differ based on the combination of home Region and remote location. All requests must specify an Amazon Web Services Region (either explicitly or as your default settings). To get the limit for a remote location, you must also specify the location. To learn more about how Amazon GameLift Servers handles locations, see Amazon GameLift Servers service locations. For example, the following r

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.describeEc2InstanceLimits({
    xAmzTarget: XAmzTargetDescribeEc2InstanceLimits.GameLiftDescribeEc2InstanceLimits,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.DescribeEc2InstanceLimitsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .describeEc2InstanceLimits({
    xAmzTarget: XAmzTargetDescribeEc2InstanceLimits.GameLiftDescribeEc2InstanceLimits,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeEc2InstanceLimits](src/models/xamz-target-describe-ec2-instance-limits.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.describeEc2InstanceLimits(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.DescribeEc2InstanceLimitsError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.describeEc2InstanceLimits(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.DescribeEc2InstanceLimitsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeFleetAttributes(request: AmazonGamelift.DescribeFleetAttributesRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.DescribeFleetAttributesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Anywhere Retrieves core fleet-wide properties for fleets in an Amazon Web Services Region. Properties include the computing hardware and deployment configuration for instances in the fleet. You can use this operation in the following ways: To get attributes for specific fleets, provide a list of fleet IDs or fleet ARNs. To get attributes for all fleets, do not provide a fleet identifier. When requesting attributes for multiple fleets, use the pagination parameters to retrieve results as a set of sequential pages. If successful, a FleetAttributes object is returned for each fleet requested, unless the fleet identifier is not found. Some API operations limit the number of fleet IDs that are allowed in one request. If a request exceeds this limit, the request fails and the error message contains the maximum allowed number. Learn more Setting up Amazon GameLift Servers fleets

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.describeFleetAttributes({
    xAmzTarget: XAmzTargetDescribeFleetAttributes.GameLiftDescribeFleetAttributes,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.DescribeFleetAttributesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .describeFleetAttributes({ xAmzTarget: XAmzTargetDescribeFleetAttributes.GameLiftDescribeFleetAttributes })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeFleetAttributes](src/models/xamz-target-describe-fleet-attributes.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.describeFleetAttributes(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.DescribeFleetAttributesError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.describeFleetAttributes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.DescribeFleetAttributesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeFleetCapacity(request: AmazonGamelift.DescribeFleetCapacityRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.DescribeFleetCapacityError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Container Retrieves the resource capacity settings for one or more fleets. For a container fleet, this operation also returns counts for game server container groups. With multi-location fleets, this operation retrieves data for the fleet's home Region only. To retrieve capacity for remote locations, see https://docs.aws.amazon.com/gamelift/latest/apireference/API_DescribeFleetLocationCapacity.html. This operation can be used in the following ways: To get capacity data for one or more specific fleets, provide a list of fleet IDs or fleet ARNs. To get capacity data for all fleets, do not provide a fleet identifier. When requesting multiple fleets, use the pagination parameters to retrieve results as a set of sequential pages. If successful, a FleetCapacity object is returned for each requested fleet ID. Each FleetCapacity object includes a Location property, which is set to the fleet's home Region. Capacity values are returned only for fleets that currently exist. Some API operations may limit the number of fleet IDs that are allowed in one request. If a request exceeds this limit, the request fails and the error message includes t

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.describeFleetCapacity({
    xAmzTarget: XAmzTargetDescribeFleetCapacity.GameLiftDescribeFleetCapacity,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.DescribeFleetCapacityError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .describeFleetCapacity({ xAmzTarget: XAmzTargetDescribeFleetCapacity.GameLiftDescribeFleetCapacity })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeFleetCapacity](src/models/xamz-target-describe-fleet-capacity.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.describeFleetCapacity(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.DescribeFleetCapacityError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.describeFleetCapacity(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.DescribeFleetCapacityError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeFleetEvents(request: AmazonGamelift.DescribeFleetEventsRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.DescribeFleetEventsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Anywhere, Container Retrieves entries from a fleet's event log. Fleet events are initiated by changes in status, such as during fleet creation and termination, changes in capacity, etc. If a fleet has multiple locations, events are also initiated by changes to status and capacity in remote locations. You can specify a time range to limit the result set. Use the pagination parameters to retrieve results as a set of sequential pages. If successful, a collection of event log entries matching the request are returned. Learn more Setting up Amazon GameLift Servers fleets

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.describeFleetEvents({
    xAmzTarget: XAmzTargetDescribeFleetEvents.GameLiftDescribeFleetEvents,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.DescribeFleetEventsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .describeFleetEvents({ xAmzTarget: XAmzTargetDescribeFleetEvents.GameLiftDescribeFleetEvents })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeFleetEvents](src/models/xamz-target-describe-fleet-events.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.describeFleetEvents(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.DescribeFleetEventsError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.describeFleetEvents(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.DescribeFleetEventsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeFleetLocationAttributes(request: AmazonGamelift.DescribeFleetLocationAttributesRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.DescribeFleetLocationAttributesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Anywhere, Container Retrieves information on a fleet's remote locations, including life-cycle status and any suspended fleet activity. This operation can be used in the following ways: To get data for specific locations, provide a fleet identifier and a list of locations. Location data is returned in the order that it is requested. To get data for all locations, provide a fleet identifier only. Location data is returned in no particular order. When requesting attributes for multiple locations, use the pagination parameters to retrieve results as a set of sequential pages. If successful, a LocationAttributes object is returned for each requested location. If the fleet does not have a requested location, no information is returned. Learn more Setting up Amazon GameLift Servers fleets Amazon GameLift Servers service locations for managed hosting

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.describeFleetLocationAttributes({
    xAmzTarget: XAmzTargetDescribeFleetLocationAttributes.GameLiftDescribeFleetLocationAttributes,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.DescribeFleetLocationAttributesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .describeFleetLocationAttributes({
    xAmzTarget: XAmzTargetDescribeFleetLocationAttributes.GameLiftDescribeFleetLocationAttributes,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeFleetLocationAttributes](src/models/xamz-target-describe-fleet-location-attributes.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.describeFleetLocationAttributes(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.DescribeFleetLocationAttributesError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.describeFleetLocationAttributes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.DescribeFleetLocationAttributesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeFleetLocationCapacity(request: AmazonGamelift.DescribeFleetLocationCapacityRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.DescribeFleetLocationCapacityError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Anywhere, Container Retrieves the resource capacity settings for a fleet location. The data returned includes the current capacity (number of EC2 instances) and some scaling settings for the requested fleet location. For a managed container fleet, this operation also returns counts for game server container groups. Use this operation to retrieve capacity information for a fleet's remote location or home Region (you can also retrieve home Region capacity by calling DescribeFleetCapacity). To retrieve capacity data, identify a fleet and location. If successful, a FleetCapacity object is returned for the requested fleet location. Learn more Setting up Amazon GameLift Servers fleets Amazon GameLift Servers service locations for managed hosting GameLift metrics for fleets

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.describeFleetLocationCapacity({
    xAmzTarget: XAmzTargetDescribeFleetLocationCapacity.GameLiftDescribeFleetLocationCapacity,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.DescribeFleetLocationCapacityError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .describeFleetLocationCapacity({
    xAmzTarget: XAmzTargetDescribeFleetLocationCapacity.GameLiftDescribeFleetLocationCapacity,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeFleetLocationCapacity](src/models/xamz-target-describe-fleet-location-capacity.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.describeFleetLocationCapacity(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.DescribeFleetLocationCapacityError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.describeFleetLocationCapacity(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.DescribeFleetLocationCapacityError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeFleetLocationUtilization(request: AmazonGamelift.DescribeFleetLocationUtilizationRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.DescribeFleetLocationUtilizationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Anywhere Retrieves current usage data for a fleet location. Utilization data provides a snapshot of current game hosting activity at the requested location. Use this operation to retrieve utilization information for a fleet's remote location or home Region (you can also retrieve home Region utilization by calling DescribeFleetUtilization). To retrieve utilization data, identify a fleet and location. If successful, a FleetUtilization object is returned for the requested fleet location. Learn more Setting up Amazon GameLift Servers fleets Amazon GameLift Servers service locations for managed hosting GameLift metrics for fleets

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.describeFleetLocationUtilization({
    xAmzTarget: XAmzTargetDescribeFleetLocationUtilization.GameLiftDescribeFleetLocationUtilization,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.DescribeFleetLocationUtilizationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .describeFleetLocationUtilization({
    xAmzTarget: XAmzTargetDescribeFleetLocationUtilization.GameLiftDescribeFleetLocationUtilization,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeFleetLocationUtilization](src/models/xamz-target-describe-fleet-location-utilization.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.describeFleetLocationUtilization(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.DescribeFleetLocationUtilizationError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.describeFleetLocationUtilization(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.DescribeFleetLocationUtilizationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeFleetPortSettings(request: AmazonGamelift.DescribeFleetPortSettingsRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.DescribeFleetPortSettingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2 Retrieves a fleet's inbound connection permissions. Connection permissions specify IP addresses and port settings that incoming traffic can use to access server processes in the fleet. Game server processes that are running in the fleet must use a port that falls within this range. Use this operation in the following ways: To retrieve the port settings for a fleet, identify the fleet's unique identifier. To check the status of recent updates to a fleet remote location, specify the fleet ID and a location. Port setting updates can take time to propagate across all locations. If successful, a set of IpPermission objects is returned for the requested fleet ID. When specifying a location, this operation returns a pending status. If the requested fleet has been deleted, the result set is empty. Learn more Setting up Amazon GameLift Servers fleets

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.describeFleetPortSettings({
    xAmzTarget: XAmzTargetDescribeFleetPortSettings.GameLiftDescribeFleetPortSettings,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.DescribeFleetPortSettingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .describeFleetPortSettings({
    xAmzTarget: XAmzTargetDescribeFleetPortSettings.GameLiftDescribeFleetPortSettings,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeFleetPortSettings](src/models/xamz-target-describe-fleet-port-settings.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.describeFleetPortSettings(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.DescribeFleetPortSettingsError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.describeFleetPortSettings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.DescribeFleetPortSettingsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeFleetUtilization(request: AmazonGamelift.DescribeFleetUtilizationRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.DescribeFleetUtilizationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2 Retrieves utilization statistics for one or more fleets. Utilization data provides a snapshot of how the fleet's hosting resources are currently being used. For fleets with remote locations, this operation retrieves data for the fleet's home Region only. See DescribeFleetLocationUtilization to get utilization statistics for a fleet's remote locations. This operation can be used in the following ways: To get utilization data for one or more specific fleets, provide a list of fleet IDs or fleet ARNs. To get utilization data for all fleets, do not provide a fleet identifier. When requesting multiple fleets, use the pagination parameters to retrieve results as a set of sequential pages. If successful, a FleetUtilization object is returned for each requested fleet ID, unless the fleet identifier is not found. Each fleet utilization object includes a Location property, which is set to the fleet's home Region. Some API operations may limit the number of fleet IDs allowed in one request. If a request exceeds this limit, the request fails and the error message includes the maximum allowed. Learn more Setting up Amazon GameLift Servers Fleet

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.describeFleetUtilization({
    xAmzTarget: XAmzTargetDescribeFleetUtilization.GameLiftDescribeFleetUtilization,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.DescribeFleetUtilizationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .describeFleetUtilization({
    xAmzTarget: XAmzTargetDescribeFleetUtilization.GameLiftDescribeFleetUtilization,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeFleetUtilization](src/models/xamz-target-describe-fleet-utilization.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.describeFleetUtilization(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.DescribeFleetUtilizationError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.describeFleetUtilization(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.DescribeFleetUtilizationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeGameServer(request: AmazonGamelift.DescribeGameServerRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.DescribeGameServerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2 (FleetIQ) Retrieves information for a registered game server. Information includes game server status, health check info, and the instance that the game server is running on. To retrieve game server information, specify the game server ID. If successful, the requested game server object is returned. Learn more Amazon GameLift Servers FleetIQ Guide

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.describeGameServer({
    xAmzTarget: XAmzTargetDescribeGameServer.GameLiftDescribeGameServer,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.DescribeGameServerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .describeGameServer({ xAmzTarget: XAmzTargetDescribeGameServer.GameLiftDescribeGameServer })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeGameServer](src/models/xamz-target-describe-game-server.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.describeGameServer(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.DescribeGameServerError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.describeGameServer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.DescribeGameServerError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeGameServerGroup(request: AmazonGamelift.DescribeGameServerGroupRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.DescribeGameServerGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2 (FleetIQ) Retrieves information on a game server group. This operation returns only properties related to Amazon GameLift Servers FleetIQ. To view or update properties for the corresponding Auto Scaling group, such as launch template, auto scaling policies, and maximum/minimum group size, access the Auto Scaling group directly. To get attributes for a game server group, provide a group name or ARN value. If successful, a GameServerGroup object is returned. Learn more Amazon GameLift Servers FleetIQ Guide

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.describeGameServerGroup({
    xAmzTarget: XAmzTargetDescribeGameServerGroup.GameLiftDescribeGameServerGroup,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.DescribeGameServerGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .describeGameServerGroup({ xAmzTarget: XAmzTargetDescribeGameServerGroup.GameLiftDescribeGameServerGroup })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeGameServerGroup](src/models/xamz-target-describe-game-server-group.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.describeGameServerGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.DescribeGameServerGroupError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.describeGameServerGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.DescribeGameServerGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeGameServerInstances(request: AmazonGamelift.DescribeGameServerInstancesRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.DescribeGameServerInstancesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2 (FleetIQ) Retrieves status information about the Amazon EC2 instances associated with a Amazon GameLift Servers FleetIQ game server group. Use this operation to detect when instances are active or not available to host new game servers. To request status for all instances in the game server group, provide a game server group ID only. To request status for specific instances, provide the game server group ID and one or more instance IDs. Use the pagination parameters to retrieve results in sequential segments. If successful, a collection of GameServerInstance objects is returned. This operation is not designed to be called with every game server claim request; this practice can cause you to exceed your API limit, which results in errors. Instead, as a best practice, cache the results and refresh your cache no more than once every 10 seconds. Learn more Amazon GameLift Servers FleetIQ Guide

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.describeGameServerInstances({
    xAmzTarget: XAmzTargetDescribeGameServerInstances.GameLiftDescribeGameServerInstances,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.DescribeGameServerInstancesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .describeGameServerInstances({
    xAmzTarget: XAmzTargetDescribeGameServerInstances.GameLiftDescribeGameServerInstances,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeGameServerInstances](src/models/xamz-target-describe-game-server-instances.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.describeGameServerInstances(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.DescribeGameServerInstancesError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.describeGameServerInstances(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.DescribeGameServerInstancesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeGameSessionDetails(request: AmazonGamelift.DescribeGameSessionDetailsRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.DescribeGameSessionDetailsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Anywhere, Container Retrieves additional game session properties, including the game session protection policy in force, for a set of one or more game sessions in a specific fleet location. You can optionally filter the results by current game session status. This operation can be used in the following ways: To retrieve details for all game sessions that are currently running on all locations in a fleet, provide a fleet or alias ID, with an optional status filter. This approach returns details from the fleet's home Region and all remote locations. To retrieve details for all game sessions that are currently running on a specific fleet location, provide a fleet or alias ID and a location name, with optional status filter. The location can be the fleet's home Region or any remote location. To retrieve details for a specific game session, provide the game session ID. This approach looks for the game session ID in all fleets that reside in the Amazon Web Services Region defined in the request. Use the pagination parameters to retrieve results as a set of sequential pages. If successful, a GameSessionDetail object is returned for each 

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.describeGameSessionDetails({
    xAmzTarget: XAmzTargetDescribeGameSessionDetails.GameLiftDescribeGameSessionDetails,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.DescribeGameSessionDetailsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .describeGameSessionDetails({
    xAmzTarget: XAmzTargetDescribeGameSessionDetails.GameLiftDescribeGameSessionDetails,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeGameSessionDetails](src/models/xamz-target-describe-game-session-details.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.describeGameSessionDetails(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.DescribeGameSessionDetailsError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.describeGameSessionDetails(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.DescribeGameSessionDetailsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeGameSessionPlacement(request: AmazonGamelift.DescribeGameSessionPlacementRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.DescribeGameSessionPlacementError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Anywhere, Container Retrieves information, including current status, about a game session placement request. To get game session placement details, specify the placement ID. This operation is not designed to be continually called to track game session status. This practice can cause you to exceed your API limit, which results in errors. Instead, you must configure an Amazon Simple Notification Service (SNS) topic to receive notifications from FlexMatch or queues. Continuously polling with DescribeGameSessionPlacement should only be used for games in development with low game session usage. For a reference implementation of event-based game session placement tracking, see Event-based game session placement guidance in the Amazon GameLift Toolkit.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.describeGameSessionPlacement({
    xAmzTarget: XAmzTargetDescribeGameSessionPlacement.GameLiftDescribeGameSessionPlacement,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.DescribeGameSessionPlacementError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .describeGameSessionPlacement({
    xAmzTarget: XAmzTargetDescribeGameSessionPlacement.GameLiftDescribeGameSessionPlacement,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeGameSessionPlacement](src/models/xamz-target-describe-game-session-placement.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.describeGameSessionPlacement(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.DescribeGameSessionPlacementError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.describeGameSessionPlacement(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.DescribeGameSessionPlacementError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeGameSessionQueues(request: AmazonGamelift.DescribeGameSessionQueuesRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.DescribeGameSessionQueuesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Anywhere, Container Retrieves the properties for one or more game session queues. When requesting multiple queues, use the pagination parameters to retrieve results as a set of sequential pages. When specifying a list of queues, objects are returned only for queues that currently exist in the Region. Learn more View Your Queues

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.describeGameSessionQueues({
    xAmzTarget: XAmzTargetDescribeGameSessionQueues.GameLiftDescribeGameSessionQueues,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.DescribeGameSessionQueuesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .describeGameSessionQueues({
    xAmzTarget: XAmzTargetDescribeGameSessionQueues.GameLiftDescribeGameSessionQueues,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeGameSessionQueues](src/models/xamz-target-describe-game-session-queues.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.describeGameSessionQueues(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.DescribeGameSessionQueuesError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.describeGameSessionQueues(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.DescribeGameSessionQueuesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeGameSessions(request: AmazonGamelift.DescribeGameSessionsRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.DescribeGameSessionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Anywhere, Container Retrieves a set of one or more game sessions in a specific fleet location. You can optionally filter the results by current game session status. This operation can be used in the following ways: To retrieve all game sessions that are currently running on all locations in a fleet, provide a fleet or alias ID, with an optional status filter. This approach returns all game sessions in the fleet's home Region and all remote locations. To retrieve all game sessions that are currently running on a specific fleet location, provide a fleet or alias ID and a location name, with optional status filter. The location can be the fleet's home Region or any remote location. To retrieve a specific game session, provide the game session ID. This approach looks for the game session ID in all fleets that reside in the Amazon Web Services Region defined in the request. Use the pagination parameters to retrieve results as a set of sequential pages. If successful, a GameSession object is returned for each game session that matches the request. This operation is not designed to be continually called to track game session status. This

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.describeGameSessions({
    xAmzTarget: XAmzTargetDescribeGameSessions.GameLiftDescribeGameSessions,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.DescribeGameSessionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .describeGameSessions({ xAmzTarget: XAmzTargetDescribeGameSessions.GameLiftDescribeGameSessions })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeGameSessions](src/models/xamz-target-describe-game-sessions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.describeGameSessions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.DescribeGameSessionsError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.describeGameSessions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.DescribeGameSessionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeInstances(request: AmazonGamelift.DescribeInstancesRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.DescribeInstancesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Container Retrieves information about the EC2 instances in an Amazon GameLift Servers managed fleet, including instance ID, connection data, and status. You can use this operation with a multi-location fleet to get location-specific instance information. As an alternative, use the operations https://docs.aws.amazon.com/gamelift/latest/apireference/API_ListCompute and https://docs.aws.amazon.com/gamelift/latest/apireference/API_DescribeCompute to retrieve information for compute resources, including EC2 and Anywhere fleets. You can call this operation in the following ways: To get information on all instances in a fleet's home Region, specify the fleet ID. To get information on all instances in a fleet's remote location, specify the fleet ID and location name. To get information on a specific instance in a fleet, specify the fleet ID and instance ID. Use the pagination parameters to retrieve results as a set of sequential pages. If successful, this operation returns Instance objects for each requested instance, listed in no particular order. If you call this operation for an Anywhere fleet, you receive an InvalidRequestException. L

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.describeInstances({
    xAmzTarget: XAmzTargetDescribeInstances.GameLiftDescribeInstances,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.DescribeInstancesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .describeInstances({ xAmzTarget: XAmzTargetDescribeInstances.GameLiftDescribeInstances })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeInstances](src/models/xamz-target-describe-instances.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.describeInstances(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.DescribeInstancesError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.describeInstances(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.DescribeInstancesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeMatchmaking(request: AmazonGamelift.DescribeMatchmakingRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.DescribeMatchmakingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Anywhere, Container Retrieves one or more matchmaking tickets. Use this operation to retrieve ticket information, including--after a successful match is made--connection information for the resulting new game session. To request matchmaking tickets, provide a list of up to 10 ticket IDs. If the request is successful, a ticket object is returned for each requested ID that currently exists. This operation is not designed to be continually called to track matchmaking ticket status. This practice can cause you to exceed your API limit, which results in errors. Instead, as a best practice, set up an Amazon Simple Notification Service to receive notifications, and provide the topic ARN in the matchmaking configuration. Learn more Add FlexMatch to a game client Set Up FlexMatch event notification

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.describeMatchmaking({
    xAmzTarget: XAmzTargetDescribeMatchmaking.GameLiftDescribeMatchmaking,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.DescribeMatchmakingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .describeMatchmaking({ xAmzTarget: XAmzTargetDescribeMatchmaking.GameLiftDescribeMatchmaking })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeMatchmaking](src/models/xamz-target-describe-matchmaking.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.describeMatchmaking(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.DescribeMatchmakingError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.describeMatchmaking(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.DescribeMatchmakingError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeMatchmakingConfigurations(request: AmazonGamelift.DescribeMatchmakingConfigurationsRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.DescribeMatchmakingConfigurationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Anywhere, Container Retrieves the details of FlexMatch matchmaking configurations. This operation offers the following options: (1) retrieve all matchmaking configurations, (2) retrieve configurations for a specified list, or (3) retrieve all configurations that use a specified rule set name. When requesting multiple items, use the pagination parameters to retrieve results as a set of sequential pages. If successful, a configuration is returned for each requested name. When specifying a list of names, only configurations that currently exist are returned. Learn more Setting up FlexMatch matchmakers

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.describeMatchmakingConfigurations({
    xAmzTarget: XAmzTargetDescribeMatchmakingConfigurations.GameLiftDescribeMatchmakingConfigurations,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.DescribeMatchmakingConfigurationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .describeMatchmakingConfigurations({
    xAmzTarget: XAmzTargetDescribeMatchmakingConfigurations.GameLiftDescribeMatchmakingConfigurations,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeMatchmakingConfigurations](src/models/xamz-target-describe-matchmaking-configurations.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.describeMatchmakingConfigurations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.DescribeMatchmakingConfigurationsError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.describeMatchmakingConfigurations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.DescribeMatchmakingConfigurationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeMatchmakingRuleSets(request: AmazonGamelift.DescribeMatchmakingRuleSetsRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.DescribeMatchmakingRuleSetsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Anywhere, Container Retrieves the details for FlexMatch matchmaking rule sets. You can request all existing rule sets for the Region, or provide a list of one or more rule set names. When requesting multiple items, use the pagination parameters to retrieve results as a set of sequential pages. If successful, a rule set is returned for each requested name. Learn more Build a rule set

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.describeMatchmakingRuleSets({
    xAmzTarget: XAmzTargetDescribeMatchmakingRuleSets.GameLiftDescribeMatchmakingRuleSets,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.DescribeMatchmakingRuleSetsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .describeMatchmakingRuleSets({
    xAmzTarget: XAmzTargetDescribeMatchmakingRuleSets.GameLiftDescribeMatchmakingRuleSets,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeMatchmakingRuleSets](src/models/xamz-target-describe-matchmaking-rule-sets.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.describeMatchmakingRuleSets(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.DescribeMatchmakingRuleSetsError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.describeMatchmakingRuleSets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.DescribeMatchmakingRuleSetsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describePlayerSessions(request: AmazonGamelift.DescribePlayerSessionsRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.DescribePlayerSessionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Anywhere, Container Retrieves properties for one or more player sessions. This action can be used in the following ways: To retrieve a specific player session, provide the player session ID only. To retrieve all player sessions in a game session, provide the game session ID only. To retrieve all player sessions for a specific player, provide a player ID only. To request player sessions, specify either a player session ID, game session ID, or player ID. You can filter this request by player session status. If you provide a specific PlayerSessionId or PlayerId, Amazon GameLift Servers ignores the filter criteria. Use the pagination parameters to retrieve results as a set of sequential pages. If successful, a PlayerSession object is returned for each session that matches the request. Related actions All APIs by task

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.describePlayerSessions({
    xAmzTarget: XAmzTargetDescribePlayerSessions.GameLiftDescribePlayerSessions,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.DescribePlayerSessionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .describePlayerSessions({ xAmzTarget: XAmzTargetDescribePlayerSessions.GameLiftDescribePlayerSessions })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribePlayerSessions](src/models/xamz-target-describe-player-sessions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.describePlayerSessions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.DescribePlayerSessionsError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.describePlayerSessions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.DescribePlayerSessionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeRuntimeConfiguration(request: AmazonGamelift.DescribeRuntimeConfigurationRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.DescribeRuntimeConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2 Retrieves a fleet's runtime configuration settings. The runtime configuration determines which server processes run, and how, on computes in the fleet. For managed EC2 fleets, the runtime configuration describes server processes that run on each fleet instance. You can update a fleet's runtime configuration at any time using UpdateRuntimeConfiguration. To get the current runtime configuration for a fleet, provide the fleet ID. If successful, a RuntimeConfiguration object is returned for the requested fleet. If the requested fleet has been deleted, the result set is empty. Learn more Setting up Amazon GameLift Servers fleets Running multiple processes on a fleet

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.describeRuntimeConfiguration({
    xAmzTarget: XAmzTargetDescribeRuntimeConfiguration.GameLiftDescribeRuntimeConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.DescribeRuntimeConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .describeRuntimeConfiguration({
    xAmzTarget: XAmzTargetDescribeRuntimeConfiguration.GameLiftDescribeRuntimeConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeRuntimeConfiguration](src/models/xamz-target-describe-runtime-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.describeRuntimeConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.DescribeRuntimeConfigurationError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.describeRuntimeConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.DescribeRuntimeConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeScalingPolicies(request: AmazonGamelift.DescribeScalingPoliciesRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.DescribeScalingPoliciesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Container Retrieves all scaling policies applied to a fleet. To get a fleet's scaling policies, specify the fleet ID. You can filter this request by policy status, such as to retrieve only active scaling policies. Use the pagination parameters to retrieve results as a set of sequential pages. If successful, set of ScalingPolicy objects is returned for the fleet. A fleet may have all of its scaling policies suspended. This operation does not affect the status of the scaling policies, which remains ACTIVE.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.describeScalingPolicies({
    xAmzTarget: XAmzTargetDescribeScalingPolicies.GameLiftDescribeScalingPolicies,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.DescribeScalingPoliciesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .describeScalingPolicies({ xAmzTarget: XAmzTargetDescribeScalingPolicies.GameLiftDescribeScalingPolicies })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeScalingPolicies](src/models/xamz-target-describe-scaling-policies.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.describeScalingPolicies(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.DescribeScalingPoliciesError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.describeScalingPolicies(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.DescribeScalingPoliciesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeScript(request: AmazonGamelift.DescribeScriptRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.DescribeScriptError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2 Retrieves properties for a Realtime script. To request a script record, specify the script ID. If successful, an object containing the script properties is returned. Learn more Amazon GameLift Servers Amazon GameLift Servers Realtime Related actions All APIs by task

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.describeScript({ xAmzTarget: XAmzTargetDescribeScript.GameLiftDescribeScript });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.DescribeScriptError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .describeScript({ xAmzTarget: XAmzTargetDescribeScript.GameLiftDescribeScript })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeScript](src/models/xamz-target-describe-script.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.describeScript(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.DescribeScriptError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.describeScript(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.DescribeScriptError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeVpcPeeringAuthorizations(request: AmazonGamelift.DescribeVpcPeeringAuthorizationsRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.DescribeVpcPeeringAuthorizationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2 Retrieves valid VPC peering authorizations that are pending for the Amazon Web Services account. This operation returns all VPC peering authorizations and requests for peering. This includes those initiated and received by this account. Related actions All APIs by task

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.describeVpcPeeringAuthorizations({
    xAmzTarget: XAmzTargetDescribeVpcPeeringAuthorizations.GameLiftDescribeVpcPeeringAuthorizations,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.DescribeVpcPeeringAuthorizationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .describeVpcPeeringAuthorizations({
    xAmzTarget: XAmzTargetDescribeVpcPeeringAuthorizations.GameLiftDescribeVpcPeeringAuthorizations,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeVpcPeeringAuthorizations](src/models/xamz-target-describe-vpc-peering-authorizations.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.describeVpcPeeringAuthorizations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.DescribeVpcPeeringAuthorizationsError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.describeVpcPeeringAuthorizations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.DescribeVpcPeeringAuthorizationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeVpcPeeringConnections(request: AmazonGamelift.DescribeVpcPeeringConnectionsRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.DescribeVpcPeeringConnectionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2 Retrieves information on VPC peering connections. Use this operation to get peering information for all fleets or for one specific fleet ID. To retrieve connection information, call this operation from the Amazon Web Services account that is used to manage the Amazon GameLift Servers fleets. Specify a fleet ID or leave the parameter empty to retrieve all connection records. If successful, the retrieved information includes both active and pending connections. Active connections identify the IpV4 CIDR block that the VPC uses to connect. Related actions All APIs by task

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.describeVpcPeeringConnections({
    xAmzTarget: XAmzTargetDescribeVpcPeeringConnections.GameLiftDescribeVpcPeeringConnections,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.DescribeVpcPeeringConnectionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .describeVpcPeeringConnections({
    xAmzTarget: XAmzTargetDescribeVpcPeeringConnections.GameLiftDescribeVpcPeeringConnections,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeVpcPeeringConnections](src/models/xamz-target-describe-vpc-peering-connections.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.describeVpcPeeringConnections(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.DescribeVpcPeeringConnectionsError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.describeVpcPeeringConnections(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.DescribeVpcPeeringConnectionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getComputeAccess(request: AmazonGamelift.GetComputeAccessRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.GetComputeAccessError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Container Requests authorization to remotely connect to a hosting resource in a Amazon GameLift Servers managed fleet. This operation is not used with Amazon GameLift Servers Anywhere fleets. Request options Provide the fleet ID and compute name. The compute name varies depending on the type of fleet. For a compute in a managed EC2 fleet, provide an instance ID. Each instance in the fleet is a compute. For a compute in a managed container fleet, provide a compute name. In a container fleet, each game server container group on a fleet instance is assigned a compute name. Results If successful, this operation returns a set of temporary Amazon Web Services credentials, including a two-part access key and a session token. With a managed EC2 fleet (where compute type is EC2), use these credentials with Amazon EC2 Systems Manager (SSM) to start a session with the compute. For more details, see Starting a session (CLI) in the Amazon EC2 Systems Manager User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.getComputeAccess({
    xAmzTarget: XAmzTargetGetComputeAccess.GameLiftGetComputeAccess,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.GetComputeAccessError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .getComputeAccess({ xAmzTarget: XAmzTargetGetComputeAccess.GameLiftGetComputeAccess })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetComputeAccess](src/models/xamz-target-get-compute-access.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.getComputeAccess(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.GetComputeAccessError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.getComputeAccess(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.GetComputeAccessError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getComputeAuthToken(request: AmazonGamelift.GetComputeAuthTokenRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.GetComputeAuthTokenError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Anywhere, Container Requests an authentication token from Amazon GameLift Servers for a compute resource in an Amazon GameLift Servers fleet. Game servers that are running on the compute use this token to communicate with the Amazon GameLift Servers service, such as when calling the Amazon GameLift Servers server SDK action InitSDK(). Authentication tokens are valid for a limited time span, so you need to request a fresh token before the current token expires. Request options For managed EC2 fleets (compute type EC2), auth token retrieval and refresh is handled automatically. All game servers that are running on all fleet instances have access to a valid auth token. For Anywhere fleets (compute type ANYWHERE), if you're using the Amazon GameLift Servers Agent, auth token retrieval and refresh is handled automatically for any compute where the Agent is running. If you're not using the Agent, create a mechanism to retrieve and refresh auth tokens for computes that are running game server processes. Learn more Create an Anywhere fleet Test your integration Server SDK reference guides (for version 5.x)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.getComputeAuthToken({
    xAmzTarget: XAmzTargetGetComputeAuthToken.GameLiftGetComputeAuthToken,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.GetComputeAuthTokenError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .getComputeAuthToken({ xAmzTarget: XAmzTargetGetComputeAuthToken.GameLiftGetComputeAuthToken })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetComputeAuthToken](src/models/xamz-target-get-compute-auth-token.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.getComputeAuthToken(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.GetComputeAuthTokenError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.getComputeAuthToken(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.GetComputeAuthTokenError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getGameSessionLogUrl(request: AmazonGamelift.GetGameSessionLogUrlRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.GetGameSessionLogUrlError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2 Retrieves the location of stored game session logs for a specified game session on Amazon GameLift Servers managed fleets. When a game session is terminated, Amazon GameLift Servers automatically stores the logs in Amazon S3 and retains them for 14 days. Use this URL to download the logs. See the Amazon Web Services Service Limits page for maximum log file sizes. Log files that exceed this limit are not saved. All APIs by task

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.getGameSessionLogUrl({
    xAmzTarget: XAmzTargetGetGameSessionLogUrl.GameLiftGetGameSessionLogUrl,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.GetGameSessionLogUrlError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .getGameSessionLogUrl({ xAmzTarget: XAmzTargetGetGameSessionLogUrl.GameLiftGetGameSessionLogUrl })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetGameSessionLogUrl](src/models/xamz-target-get-game-session-log-url.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.getGameSessionLogUrl(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.GetGameSessionLogUrlError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.getGameSessionLogUrl(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.GetGameSessionLogUrlError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getInstanceAccess(request: AmazonGamelift.GetInstanceAccessRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.GetInstanceAccessError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2 Requests authorization to remotely connect to an instance in an Amazon GameLift Servers managed fleet. Use this operation to connect to instances with game servers that use Amazon GameLift Servers server SDK 4.x or earlier. To connect to instances with game servers that use server SDK 5.x or later, call https://docs.aws.amazon.com/gamelift/latest/apireference/API_GetComputeAccess. To request access to an instance, specify IDs for the instance and the fleet it belongs to. You can retrieve instance IDs for a fleet by calling DescribeInstances with the fleet ID. If successful, this operation returns an IP address and credentials. The returned credentials match the operating system of the instance, as follows: For a Windows instance: returns a user name and secret (password) for use with a Windows Remote Desktop client. For a Linux instance: returns a user name and secret (RSA private key) for use with an SSH client. You must save the secret to a .pem file. If you're using the CLI, see the example Get credentials for a Linux instance for tips on automatically saving the secret to a .pem file. Learn more Remotely connect to fleet instan

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.getInstanceAccess({
    xAmzTarget: XAmzTargetGetInstanceAccess.GameLiftGetInstanceAccess,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.GetInstanceAccessError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .getInstanceAccess({ xAmzTarget: XAmzTargetGetInstanceAccess.GameLiftGetInstanceAccess })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetInstanceAccess](src/models/xamz-target-get-instance-access.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.getInstanceAccess(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.GetInstanceAccessError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.getInstanceAccess(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.GetInstanceAccessError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAliases(request: AmazonGamelift.ListAliasesRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.ListAliasesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Anywhere, Container Retrieves all aliases for this Amazon Web Services account. You can filter the result set by alias name and/or routing strategy type. Use the pagination parameters to retrieve results in sequential pages. Returned aliases are not listed in any particular order. Related actions All APIs by task

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.listAliases({ xAmzTarget: XAmzTargetListAliases.GameLiftListAliases });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.ListAliasesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .listAliases({ xAmzTarget: XAmzTargetListAliases.GameLiftListAliases })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListAliases](src/models/xamz-target-list-aliases.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.listAliases(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.ListAliasesError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.listAliases(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.ListAliasesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listBuilds(request: AmazonGamelift.ListBuildsRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.ListBuildsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2 Retrieves build resources for all builds associated with the Amazon Web Services account in use. You can limit results to builds that are in a specific status by using the Status parameter. Use the pagination parameters to retrieve results in Build resources are not listed in any particular order. Learn more Upload a Custom Server Build All APIs by task

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.listBuilds({ xAmzTarget: XAmzTargetListBuilds.GameLiftListBuilds });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.ListBuildsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .listBuilds({ xAmzTarget: XAmzTargetListBuilds.GameLiftListBuilds })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListBuilds](src/models/xamz-target-list-builds.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.listBuilds(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.ListBuildsError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.listBuilds(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.ListBuildsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listCompute(request: AmazonGamelift.ListComputeRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.ListComputeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Anywhere, Container Retrieves information on the compute resources in an Amazon GameLift Servers fleet. Use the pagination parameters to retrieve results in a set of sequential pages. Request options Retrieve a list of all computes in a fleet. Specify a fleet ID. Retrieve a list of all computes in a specific fleet location. Specify a fleet ID and location. Results If successful, this operation returns information on a set of computes. Depending on the type of fleet, the result includes the following information: For a managed EC2 fleet (compute type EC2), this operation returns information about the EC2 instance. Compute names are EC2 instance IDs. For an Anywhere fleet (compute type ANYWHERE), this operation returns compute names and details from when the compute was registered with RegisterCompute. This includes GameLiftServiceSdkEndpoint or GameLiftAgentEndpoint.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.listCompute({ xAmzTarget: XAmzTargetListCompute.GameLiftListCompute });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.ListComputeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .listCompute({ xAmzTarget: XAmzTargetListCompute.GameLiftListCompute })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListCompute](src/models/xamz-target-list-compute.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.listCompute(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.ListComputeError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.listCompute(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.ListComputeError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listFleets(request: AmazonGamelift.ListFleetsRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.ListFleetsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Anywhere, Container Retrieves a collection of fleet resources in an Amazon Web Services Region. You can filter the result set to find only those fleets that are deployed with a specific build or script. For fleets that have multiple locations, this operation retrieves fleets based on their home Region only. You can use this operation in the following ways: To get a list of all fleets in a Region, don't provide a build or script identifier. To get a list of all fleets where a specific game build is deployed, provide the build ID. To get a list of all Amazon GameLift Servers Realtime fleets with a specific configuration script, provide the script ID. Use the pagination parameters to retrieve results as a set of sequential pages. If successful, this operation returns a list of fleet IDs that match the request parameters. A NextToken value is also returned if there are more result pages to retrieve. Fleet IDs are returned in no particular order.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.listFleets({ xAmzTarget: XAmzTargetListFleets.GameLiftListFleets });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.ListFleetsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .listFleets({ xAmzTarget: XAmzTargetListFleets.GameLiftListFleets })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListFleets](src/models/xamz-target-list-fleets.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.listFleets(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.ListFleetsError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.listFleets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.ListFleetsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listGameServerGroups(request: AmazonGamelift.ListGameServerGroupsRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.ListGameServerGroupsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2 (FleetIQ) Lists game server groups.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.listGameServerGroups({
    xAmzTarget: XAmzTargetListGameServerGroups.GameLiftListGameServerGroups,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.ListGameServerGroupsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .listGameServerGroups({ xAmzTarget: XAmzTargetListGameServerGroups.GameLiftListGameServerGroups })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListGameServerGroups](src/models/xamz-target-list-game-server-groups.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.listGameServerGroups(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.ListGameServerGroupsError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.listGameServerGroups(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.ListGameServerGroupsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listGameServers(request: AmazonGamelift.ListGameServersRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.ListGameServersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2 (FleetIQ) Retrieves information on all game servers that are currently active in a specified game server group. You can opt to sort the list by game server age. Use the pagination parameters to retrieve results in a set of sequential segments. Learn more Amazon GameLift Servers FleetIQ Guide

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.listGameServers({
    xAmzTarget: XAmzTargetListGameServers.GameLiftListGameServers,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.ListGameServersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .listGameServers({ xAmzTarget: XAmzTargetListGameServers.GameLiftListGameServers })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListGameServers](src/models/xamz-target-list-game-servers.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.listGameServers(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.ListGameServersError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.listGameServers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.ListGameServersError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listLocations(request: AmazonGamelift.ListLocationsRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.ListLocationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Anywhere, Container Lists all custom and Amazon Web Services locations where Amazon GameLift Servers can host game servers. This operation also returns UDP ping beacon information for locations, which you can use to measure network latency between player devices and potential hosting locations. Learn more Service locations

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.listLocations({ xAmzTarget: XAmzTargetListLocations.GameLiftListLocations });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.ListLocationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .listLocations({ xAmzTarget: XAmzTargetListLocations.GameLiftListLocations })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListLocations](src/models/xamz-target-list-locations.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.listLocations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.ListLocationsError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.listLocations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.ListLocationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listScripts(request: AmazonGamelift.ListScriptsRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.ListScriptsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2 Retrieves script records for all Realtime scripts that are associated with the Amazon Web Services account in use. Learn more Amazon GameLift Servers Amazon GameLift Servers Realtime Related actions All APIs by task

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.listScripts({ xAmzTarget: XAmzTargetListScripts.GameLiftListScripts });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.ListScriptsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .listScripts({ xAmzTarget: XAmzTargetListScripts.GameLiftListScripts })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListScripts](src/models/xamz-target-list-scripts.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.listScripts(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.ListScriptsError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.listScripts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.ListScriptsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTagsForResource(request: AmazonGamelift.ListTagsForResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Anywhere, Container Retrieves all tags assigned to a Amazon GameLift Servers resource. Use resource tags to organize Amazon Web Services resources for a range of purposes. This operation handles the permissions necessary to manage tags for Amazon GameLift Servers resources that support tagging. To list tags for a resource, specify the unique ARN value for the resource. Learn more Tagging Amazon Web Services Resources in the Amazon Web Services General Reference Amazon Web Services Tagging Strategies Related actions All APIs by task

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.listTagsForResource({
    xAmzTarget: XAmzTargetListTagsForResource.GameLiftListTagsForResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .listTagsForResource({ xAmzTarget: XAmzTargetListTagsForResource.GameLiftListTagsForResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListTagsForResource](src/models/xamz-target-list-tags-for-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.listTagsForResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.ListTagsForResourceError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTagsForResource2(request: AmazonGamelift.ListTagsForResource2Request, options?: RequestOptions): ApiPromise&lt;GameliftstreamsListTagsForResourceResponse, AmazonGamelift.ListTagsForResource2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves all tags assigned to a Amazon GameLift Streams resource. To list tags for a resource, specify the ARN value for the resource. Learn more Tagging Amazon Web Services Resources in the Amazon Web Services General Reference Amazon Web Services Tagging Strategies

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.amazonGamelift.listTagsForResource2({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type GameliftstreamsListTagsForResourceResponse
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.ListTagsForResource2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .listTagsForResource2({ resourceArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GameliftstreamsListTagsForResourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) that you want to retrieve tags for. To get an Amazon GameLift Streams resource ARN, call a List or Get operation for the resource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.listTagsForResource2(request)`

- **OnSuccess**: <code>[GameliftstreamsListTagsForResourceResponse](src/models/gameliftstreams-list-tags-for-resource-response.ts)</code>
- **OnError**: throws <code>[AmazonGamelift.ListTagsForResource2Error](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.listTagsForResource2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GameliftstreamsListTagsForResourceResponse, AmazonGamelift.ListTagsForResource2Error&gt;</code>, with `result.value` of type <code>[GameliftstreamsListTagsForResourceResponse](src/models/gameliftstreams-list-tags-for-resource-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putScalingPolicy(request: AmazonGamelift.PutScalingPolicyRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.PutScalingPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Container Creates or updates a scaling policy for a fleet. Scaling policies are used to automatically scale a fleet's hosting capacity to meet player demand. An active scaling policy instructs Amazon GameLift Servers to track a fleet metric and automatically change the fleet's capacity when a certain threshold is reached. There are two types of scaling policies: target-based and rule-based. Use a target-based policy to quickly and efficiently manage fleet scaling; this option is the most commonly used. Use rule-based policies when you need to exert fine-grained control over auto-scaling. Fleets can have multiple scaling policies of each type in force at the same time; you can have one target-based policy, one or multiple rule-based scaling policies, or both. We recommend caution, however, because multiple auto-scaling policies can have unintended consequences. Learn more about how to work with auto-scaling in Set Up Fleet Automatic Scaling. Target-based policy A target-based policy tracks a single metric: PercentAvailableGameSessions. This metric tells us how much of a fleet's hosting capacity is ready to host game sessions but is

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.putScalingPolicy({
    xAmzTarget: XAmzTargetPutScalingPolicy.GameLiftPutScalingPolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.PutScalingPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .putScalingPolicy({ xAmzTarget: XAmzTargetPutScalingPolicy.GameLiftPutScalingPolicy })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutScalingPolicy](src/models/xamz-target-put-scaling-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.putScalingPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.PutScalingPolicyError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.putScalingPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.PutScalingPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>registerCompute(request: AmazonGamelift.RegisterComputeRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.RegisterComputeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: Anywhere Registers a compute resource in an Amazon GameLift Servers Anywhere fleet. For an Anywhere fleet that's running the Amazon GameLift Servers Agent, the Agent handles all compute registry tasks for you. For an Anywhere fleet that doesn't use the Agent, call this operation to register fleet computes. To register a compute, give the compute a name (must be unique within the fleet) and specify the compute resource's DNS name or IP address. Provide a fleet ID and a fleet location to associate with the compute being registered. You can optionally include the path to a TLS certificate on the compute resource. If successful, this operation returns compute details, including an Amazon GameLift Servers SDK endpoint or Agent endpoint. Game server processes running on the compute can use this endpoint to communicate with the Amazon GameLift Servers service. Each server process includes the SDK endpoint in its call to the Amazon GameLift Servers server SDK action InitSDK(). To view compute details, call DescribeCompute with the compute name. Learn more Create an Anywhere fleet Test your integration Server SDK reference guides (for version 5

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.registerCompute({
    xAmzTarget: XAmzTargetRegisterCompute.GameLiftRegisterCompute,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.RegisterComputeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .registerCompute({ xAmzTarget: XAmzTargetRegisterCompute.GameLiftRegisterCompute })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRegisterCompute](src/models/xamz-target-register-compute.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.registerCompute(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.RegisterComputeError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.registerCompute(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.RegisterComputeError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>registerGameServer(request: AmazonGamelift.RegisterGameServerRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.RegisterGameServerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2 (FleetIQ) Creates a new game server resource and notifies Amazon GameLift Servers FleetIQ that the game server is ready to host gameplay and players. This operation is called by a game server process that is running on an instance in a game server group. Registering game servers enables Amazon GameLift Servers FleetIQ to track available game servers and enables game clients and services to claim a game server for a new game session. To register a game server, identify the game server group and instance where the game server is running, and provide a unique identifier for the game server. You can also include connection and game server data. Once a game server is successfully registered, it is put in status AVAILABLE. A request to register a game server may fail if the instance it is running on is in the process of shutting down as part of instance balancing or scale-down activity. Learn more Amazon GameLift Servers FleetIQ Guide

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.registerGameServer({
    xAmzTarget: XAmzTargetRegisterGameServer.GameLiftRegisterGameServer,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.RegisterGameServerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .registerGameServer({ xAmzTarget: XAmzTargetRegisterGameServer.GameLiftRegisterGameServer })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRegisterGameServer](src/models/xamz-target-register-game-server.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.registerGameServer(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.RegisterGameServerError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.registerGameServer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.RegisterGameServerError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>requestUploadCredentials(request: AmazonGamelift.RequestUploadCredentialsRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.RequestUploadCredentialsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2 Retrieves a fresh set of credentials for use when uploading a new set of game build files to Amazon GameLift Servers's Amazon S3. This is done as part of the build creation process; see CreateBuild. To request new credentials, specify the build ID as returned with an initial CreateBuild request. If successful, a new set of credentials are returned, along with the S3 storage location associated with the build ID. Learn more Create a Build with Files in S3 All APIs by task

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.requestUploadCredentials({
    xAmzTarget: XAmzTargetRequestUploadCredentials.GameLiftRequestUploadCredentials,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.RequestUploadCredentialsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .requestUploadCredentials({
    xAmzTarget: XAmzTargetRequestUploadCredentials.GameLiftRequestUploadCredentials,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRequestUploadCredentials](src/models/xamz-target-request-upload-credentials.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.requestUploadCredentials(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.RequestUploadCredentialsError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.requestUploadCredentials(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.RequestUploadCredentialsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>resolveAlias(request: AmazonGamelift.ResolveAliasRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.ResolveAliasError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Anywhere, Container Attempts to retrieve a fleet ID that is associated with an alias. Specify a unique alias identifier. If the alias has a SIMPLE routing strategy, Amazon GameLift Servers returns a fleet ID. If the alias has a TERMINAL routing strategy, the result is a TerminalRoutingStrategyException. Related actions All APIs by task

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.resolveAlias({ xAmzTarget: XAmzTargetResolveAlias.GameLiftResolveAlias });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.ResolveAliasError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .resolveAlias({ xAmzTarget: XAmzTargetResolveAlias.GameLiftResolveAlias })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetResolveAlias](src/models/xamz-target-resolve-alias.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.resolveAlias(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.ResolveAliasError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.resolveAlias(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.ResolveAliasError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>resumeGameServerGroup(request: AmazonGamelift.ResumeGameServerGroupRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.ResumeGameServerGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2 (FleetIQ) Reinstates activity on a game server group after it has been suspended. A game server group might be suspended by the SuspendGameServerGroup operation, or it might be suspended involuntarily due to a configuration problem. In the second case, you can manually resume activity on the group once the configuration problem has been resolved. Refer to the game server group status and status reason for more information on why group activity is suspended. To resume activity, specify a game server group ARN and the type of activity to be resumed. If successful, a GameServerGroup object is returned showing that the resumed activity is no longer listed in SuspendedActions. Learn more Amazon GameLift Servers FleetIQ Guide

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.resumeGameServerGroup({
    xAmzTarget: XAmzTargetResumeGameServerGroup.GameLiftResumeGameServerGroup,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.ResumeGameServerGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .resumeGameServerGroup({ xAmzTarget: XAmzTargetResumeGameServerGroup.GameLiftResumeGameServerGroup })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetResumeGameServerGroup](src/models/xamz-target-resume-game-server-group.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.resumeGameServerGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.ResumeGameServerGroupError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.resumeGameServerGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.ResumeGameServerGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>searchGameSessions(request: AmazonGamelift.SearchGameSessionsRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.SearchGameSessionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Anywhere, Container Retrieves all active game sessions that match a set of search criteria and sorts them into a specified order. This operation is not designed to continually track game session status because that practice can cause you to exceed your API limit and generate errors. Instead, configure an Amazon Simple Notification Service (Amazon SNS) topic to receive notifications from a matchmaker or a game session placement queue. When searching for game sessions, you specify exactly where you want to search and provide a search filter expression, a sort expression, or both. A search request can search only one fleet, but it can search all of a fleet's locations. This operation can be used in the following ways: To search all game sessions that are currently running on all locations in a fleet, provide a fleet or alias ID. This approach returns game sessions in the fleet's home Region and all remote locations that fit the search criteria. To search all game sessions that are currently running on a specific fleet location, provide a fleet or alias ID and a location name. For location, you can specify a fleet's home Region or any

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.searchGameSessions({
    xAmzTarget: XAmzTargetSearchGameSessions.GameLiftSearchGameSessions,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.SearchGameSessionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .searchGameSessions({ xAmzTarget: XAmzTargetSearchGameSessions.GameLiftSearchGameSessions })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetSearchGameSessions](src/models/xamz-target-search-game-sessions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.searchGameSessions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.SearchGameSessionsError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.searchGameSessions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.SearchGameSessionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startFleetActions(request: AmazonGamelift.StartFleetActionsRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.StartFleetActionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Container Resumes certain types of activity on fleet instances that were suspended with StopFleetActions. For multi-location fleets, fleet actions are managed separately for each location. Currently, this operation is used to restart a fleet's auto-scaling activity. This operation can be used in the following ways: To restart actions on instances in the fleet's home Region, provide a fleet ID and the type of actions to resume. To restart actions on instances in one of the fleet's remote locations, provide a fleet ID, a location name, and the type of actions to resume. If successful, Amazon GameLift Servers once again initiates scaling events as triggered by the fleet's scaling policies. If actions on the fleet location were never stopped, this operation will have no effect. Learn more Setting up Amazon GameLift Servers fleets

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.startFleetActions({
    xAmzTarget: XAmzTargetStartFleetActions.GameLiftStartFleetActions,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.StartFleetActionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .startFleetActions({ xAmzTarget: XAmzTargetStartFleetActions.GameLiftStartFleetActions })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartFleetActions](src/models/xamz-target-start-fleet-actions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.startFleetActions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.StartFleetActionsError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.startFleetActions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.StartFleetActionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startGameSessionPlacement(request: AmazonGamelift.StartGameSessionPlacementRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.StartGameSessionPlacementError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Anywhere, Container Makes a request to start a new game session using a game session queue. When processing a placement request, Amazon GameLift Servers looks for the best possible available resource to host the game session, based on how the queue is configured to prioritize factors such as resource cost, latency, and location. After selecting an available resource, Amazon GameLift Servers prompts the resource to start a game session. A placement request can include a list of players to create a set of player sessions. The request can also include information to pass to the new game session, such as to specify a game map or other options. Request options Use this operation to make the following types of requests. Request a placement using the queue's default prioritization process (see the default prioritization described in PriorityConfiguration). Include these required parameters: GameSessionQueueName MaximumPlayerSessionCount PlacementID Request a placement and prioritize based on latency. Include these parameters: Required parameters GameSessionQueueName, MaximumPlayerSessionCount, PlacementID. PlayerLatencies. Include a set 

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.startGameSessionPlacement({
    xAmzTarget: XAmzTargetStartGameSessionPlacement.GameLiftStartGameSessionPlacement,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.StartGameSessionPlacementError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .startGameSessionPlacement({
    xAmzTarget: XAmzTargetStartGameSessionPlacement.GameLiftStartGameSessionPlacement,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartGameSessionPlacement](src/models/xamz-target-start-game-session-placement.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.startGameSessionPlacement(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.StartGameSessionPlacementError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.startGameSessionPlacement(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.StartGameSessionPlacementError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startMatchBackfill(request: AmazonGamelift.StartMatchBackfillRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.StartMatchBackfillError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Anywhere, Container Finds new players to fill open slots in currently running game sessions. The backfill match process is essentially identical to the process of forming new matches. Backfill requests use the same matchmaker that was used to make the original match, and they provide matchmaking data for all players currently in the game session. FlexMatch uses this information to select new players so that the backfilled match continues to meet the original match requirements. When using FlexMatch with Amazon GameLift Servers managed hosting, you can request a backfill match from a client service by calling this operation with a GameSessions ID. You also have the option of making backfill requests directly from your game server. In response to a request, FlexMatch creates player sessions for the new players, updates the GameSession resource, and sends updated matchmaking data to the game server. You can request a backfill match at any point after a game session is started. Each game session can have only one active backfill request at a time; a subsequent request automatically replaces the earlier request. When using FlexMatch as

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.startMatchBackfill({
    xAmzTarget: XAmzTargetStartMatchBackfill.GameLiftStartMatchBackfill,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.StartMatchBackfillError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .startMatchBackfill({ xAmzTarget: XAmzTargetStartMatchBackfill.GameLiftStartMatchBackfill })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartMatchBackfill](src/models/xamz-target-start-match-backfill.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.startMatchBackfill(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.StartMatchBackfillError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.startMatchBackfill(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.StartMatchBackfillError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startMatchmaking(request: AmazonGamelift.StartMatchmakingRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.StartMatchmakingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Anywhere, Container Uses FlexMatch to create a game match for a group of players based on custom matchmaking rules. With games that use Amazon GameLift Servers managed hosting, this operation also triggers Amazon GameLift Servers to find hosting resources and start a new game session for the new match. Each matchmaking request includes information on one or more players and specifies the FlexMatch matchmaker to use. When a request is for multiple players, FlexMatch attempts to build a match that includes all players in the request, placing them in the same team and finding additional players as needed to fill the match. To start matchmaking, provide a unique ticket ID, specify a matchmaking configuration, and include the players to be matched. You must also include any player attributes that are required by the matchmaking configuration's rule set. If successful, a matchmaking ticket is returned with status set to QUEUED. Track matchmaking events to respond as needed and acquire game session connection information for successfully completed matches. Ticket status updates are tracked using event notification through Amazon Simple N

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.startMatchmaking({
    xAmzTarget: XAmzTargetStartMatchmaking.GameLiftStartMatchmaking,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.StartMatchmakingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .startMatchmaking({ xAmzTarget: XAmzTargetStartMatchmaking.GameLiftStartMatchmaking })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartMatchmaking](src/models/xamz-target-start-matchmaking.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.startMatchmaking(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.StartMatchmakingError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.startMatchmaking(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.StartMatchmakingError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopFleetActions(request: AmazonGamelift.StopFleetActionsRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.StopFleetActionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Container Suspends certain types of activity in a fleet location. Currently, this operation is used to stop auto-scaling activity. For multi-location fleets, fleet actions are managed separately for each location. Stopping fleet actions has several potential purposes. It allows you to temporarily stop auto-scaling activity but retain your scaling policies for use in the future. For multi-location fleets, you can set up fleet-wide auto-scaling, and then opt out of it for certain locations. This operation can be used in the following ways: To stop actions on instances in the fleet's home Region, provide a fleet ID and the type of actions to suspend. To stop actions on instances in one of the fleet's remote locations, provide a fleet ID, a location name, and the type of actions to suspend. If successful, Amazon GameLift Servers no longer initiates scaling events except in response to manual changes using UpdateFleetCapacity. To restart fleet actions again, call StartFleetActions. Learn more Setting up Amazon GameLift Servers Fleets

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.stopFleetActions({
    xAmzTarget: XAmzTargetStopFleetActions.GameLiftStopFleetActions,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.StopFleetActionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .stopFleetActions({ xAmzTarget: XAmzTargetStopFleetActions.GameLiftStopFleetActions })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStopFleetActions](src/models/xamz-target-stop-fleet-actions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.stopFleetActions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.StopFleetActionsError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.stopFleetActions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.StopFleetActionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopGameSessionPlacement(request: AmazonGamelift.StopGameSessionPlacementRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.StopGameSessionPlacementError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Anywhere, Container Cancels a game session placement that's in PENDING status. To stop a placement, provide the placement ID value. Results If successful, this operation removes the placement request from the queue and moves the GameSessionPlacement to CANCELLED status. This operation results in an InvalidRequestException (400) error if a game session has already been created for this placement. You can clean up an unneeded game session by calling TerminateGameSession.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.stopGameSessionPlacement({
    xAmzTarget: XAmzTargetStopGameSessionPlacement.GameLiftStopGameSessionPlacement,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.StopGameSessionPlacementError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .stopGameSessionPlacement({
    xAmzTarget: XAmzTargetStopGameSessionPlacement.GameLiftStopGameSessionPlacement,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStopGameSessionPlacement](src/models/xamz-target-stop-game-session-placement.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.stopGameSessionPlacement(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.StopGameSessionPlacementError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.stopGameSessionPlacement(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.StopGameSessionPlacementError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopMatchmaking(request: AmazonGamelift.StopMatchmakingRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.StopMatchmakingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Anywhere, Container Cancels a matchmaking ticket or match backfill ticket that is currently being processed. To stop the matchmaking operation, specify the ticket ID. If successful, work on the ticket is stopped, and the ticket status is changed to CANCELLED. This call is also used to turn off automatic backfill for an individual game session. This is for game sessions that are created with a matchmaking configuration that has automatic backfill enabled. The ticket ID is included in the MatchmakerData of an updated game session object, which is provided to the game server. If the operation is successful, the service sends back an empty JSON struct with the HTTP 200 response (not an empty HTTP body). Learn more Add FlexMatch to a game client

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.stopMatchmaking({
    xAmzTarget: XAmzTargetStopMatchmaking.GameLiftStopMatchmaking,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.StopMatchmakingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .stopMatchmaking({ xAmzTarget: XAmzTargetStopMatchmaking.GameLiftStopMatchmaking })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStopMatchmaking](src/models/xamz-target-stop-matchmaking.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.stopMatchmaking(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.StopMatchmakingError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.stopMatchmaking(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.StopMatchmakingError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>suspendGameServerGroup(request: AmazonGamelift.SuspendGameServerGroupRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.SuspendGameServerGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2 (FleetIQ) Temporarily stops activity on a game server group without terminating instances or the game server group. You can restart activity by calling ResumeGameServerGroup. You can suspend the following activity: Instance type replacement - This activity evaluates the current game hosting viability of all Spot instance types that are defined for the game server group. It updates the Auto Scaling group to remove nonviable Spot Instance types, which have a higher chance of game server interruptions. It then balances capacity across the remaining viable Spot Instance types. When this activity is suspended, the Auto Scaling group continues with its current balance, regardless of viability. Instance protection, utilization metrics, and capacity scaling activities continue to be active. To suspend activity, specify a game server group ARN and the type of activity to be suspended. If successful, a GameServerGroup object is returned showing that the activity is listed in SuspendedActions. Learn more Amazon GameLift Servers FleetIQ Guide

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.suspendGameServerGroup({
    xAmzTarget: XAmzTargetSuspendGameServerGroup.GameLiftSuspendGameServerGroup,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.SuspendGameServerGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .suspendGameServerGroup({ xAmzTarget: XAmzTargetSuspendGameServerGroup.GameLiftSuspendGameServerGroup })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetSuspendGameServerGroup](src/models/xamz-target-suspend-game-server-group.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.suspendGameServerGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.SuspendGameServerGroupError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.suspendGameServerGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.SuspendGameServerGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: AmazonGamelift.TagResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Anywhere, Container Assigns a tag to an Amazon GameLift Servers resource. You can use tags to organize resources, create IAM permissions policies to manage access to groups of resources, customize Amazon Web Services cost breakdowns, and more. This operation handles the permissions necessary to manage tags for Amazon GameLift Servers resources that support tagging. To add a tag to a resource, specify the unique ARN value for the resource and provide a tag list containing one or more tags. The operation succeeds even if the list includes tags that are already assigned to the resource. Learn more Tagging Amazon Web Services Resources in the Amazon Web Services General Reference Amazon Web Services Tagging Strategies Related actions All APIs by task

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.tagResource({ xAmzTarget: XAmzTargetTagResource.GameLiftTagResource });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .tagResource({ xAmzTarget: XAmzTargetTagResource.GameLiftTagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetTagResource](src/models/xamz-target-tag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.tagResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.TagResourceError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.TagResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource2(request: AmazonGamelift.TagResource2Request, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, AmazonGamelift.TagResource2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Assigns one or more tags to a Amazon GameLift Streams resource. Use tags to organize Amazon Web Services resources for a range of purposes. You can assign tags to the following Amazon GameLift Streams resource types: Application StreamGroup Learn more Tagging Amazon Web Services Resources in the Amazon Web Services General Reference Amazon Web Services Tagging Strategies

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.amazonGamelift.tagResource2({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.TagResource2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift.tagResource2({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the Amazon GameLift Streams resource that you want to apply tags to. |
| <code>body?</code> | <code>[TagsRequest](src/models/tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.tagResource2(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[AmazonGamelift.TagResource2Error](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.tagResource2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, AmazonGamelift.TagResource2Error&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: AmazonGamelift.UntagResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Anywhere, Container Removes a tag assigned to a Amazon GameLift Servers resource. You can use resource tags to organize Amazon Web Services resources for a range of purposes. This operation handles the permissions necessary to manage tags for Amazon GameLift Servers resources that support tagging. To remove a tag from a resource, specify the unique ARN value for the resource and provide a string list containing one or more tags to remove. This operation succeeds even if the list includes tags that aren't assigned to the resource. Learn more Tagging Amazon Web Services Resources in the Amazon Web Services General Reference Amazon Web Services Tagging Strategies Related actions All APIs by task

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.untagResource({ xAmzTarget: XAmzTargetUntagResource.GameLiftUntagResource });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .untagResource({ xAmzTarget: XAmzTargetUntagResource.GameLiftUntagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUntagResource](src/models/xamz-target-untag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.untagResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.UntagResourceError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.UntagResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource2(request: AmazonGamelift.UntagResource2Request, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, AmazonGamelift.UntagResource2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes one or more tags from a Amazon GameLift Streams resource. To remove tags, specify the Amazon GameLift Streams resource and a list of one or more tags to remove.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.amazonGamelift.untagResource2({
    resourceArn: "some example string",
    tagKeys: ["some example string"],
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.UntagResource2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .untagResource2({ resourceArn: "some example string", tagKeys: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the Amazon GameLift Streams resource that you want to remove tags from. |
| <code>tagKeys</code> | <code>string[]</code> | A list of tag keys to remove from the specified Amazon GameLift Streams resource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.untagResource2(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[AmazonGamelift.UntagResource2Error](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.untagResource2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, AmazonGamelift.UntagResource2Error&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAlias(request: AmazonGamelift.UpdateAliasRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.UpdateAliasError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Anywhere, Container Updates properties for an alias. Specify the unique identifier of the alias to be updated and the new property values. When reassigning an alias to a new fleet, provide an updated routing strategy. If successful, the updated alias record is returned. Related actions All APIs by task

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.updateAlias({ xAmzTarget: XAmzTargetUpdateAlias.GameLiftUpdateAlias });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.UpdateAliasError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .updateAlias({ xAmzTarget: XAmzTargetUpdateAlias.GameLiftUpdateAlias })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateAlias](src/models/xamz-target-update-alias.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.updateAlias(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.UpdateAliasError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.updateAlias(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.UpdateAliasError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateBuild(request: AmazonGamelift.UpdateBuildRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.UpdateBuildError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2 Updates metadata in a build resource, including the build name and version. To update the metadata, specify the build ID to update and provide the new values. If successful, a build object containing the updated metadata is returned. Learn more Upload a Custom Server Build All APIs by task

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.updateBuild({ xAmzTarget: XAmzTargetUpdateBuild.GameLiftUpdateBuild });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.UpdateBuildError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .updateBuild({ xAmzTarget: XAmzTargetUpdateBuild.GameLiftUpdateBuild })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateBuild](src/models/xamz-target-update-build.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.updateBuild(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.UpdateBuildError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.updateBuild(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.UpdateBuildError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateFleetAttributes(request: AmazonGamelift.UpdateFleetAttributesRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.UpdateFleetAttributesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Anywhere Updates a fleet's mutable attributes, such as game session protection and resource creation limits. To update fleet attributes, specify the fleet ID and the property values that you want to change. If successful, Amazon GameLift Servers returns the identifiers for the updated fleet. A managed fleet's runtime environment, which depends on the fleet's Amazon Machine Image (AMI) version, can't be updated. You must create a new fleet. As a best practice, we recommend replacing your managed fleets every 30 days to maintain a secure and up-to-date runtime environment for your hosted game servers. For guidance, see Security best practices for Amazon GameLift Servers. Learn more Setting up Amazon GameLift Servers fleets

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.updateFleetAttributes({
    xAmzTarget: XAmzTargetUpdateFleetAttributes.GameLiftUpdateFleetAttributes,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.UpdateFleetAttributesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .updateFleetAttributes({ xAmzTarget: XAmzTargetUpdateFleetAttributes.GameLiftUpdateFleetAttributes })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateFleetAttributes](src/models/xamz-target-update-fleet-attributes.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.updateFleetAttributes(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.UpdateFleetAttributesError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.updateFleetAttributes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.UpdateFleetAttributesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateFleetCapacity(request: AmazonGamelift.UpdateFleetCapacityRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.UpdateFleetCapacityError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Container Updates capacity settings for a managed EC2 fleet or managed container fleet. For these fleets, you adjust capacity by changing the number of instances in the fleet. Fleet capacity determines the number of game sessions and players that the fleet can host based on its configuration. For fleets with multiple locations, use this operation to manage capacity settings in each location individually. Minimum/maximum size: Set hard limits on the number of Amazon EC2 instances allowed. If Amazon GameLift Servers receives a request--either through manual update or automatic scaling--it won't change the capacity to a value outside of this range. Desired capacity: As an alternative to automatic scaling, manually set the number of Amazon EC2 instances to be maintained. Before changing a fleet's desired capacity, check the maximum capacity of the fleet's Amazon EC2 instance type by calling DescribeEC2InstanceLimits. To update capacity for a fleet's home Region, or if the fleet has no remote locations, omit the Location parameter. The fleet must be in ACTIVE status. To update capacity for a fleet's remote location, set the Location pa

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.updateFleetCapacity({
    xAmzTarget: XAmzTargetUpdateFleetCapacity.GameLiftUpdateFleetCapacity,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.UpdateFleetCapacityError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .updateFleetCapacity({ xAmzTarget: XAmzTargetUpdateFleetCapacity.GameLiftUpdateFleetCapacity })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateFleetCapacity](src/models/xamz-target-update-fleet-capacity.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.updateFleetCapacity(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.UpdateFleetCapacityError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.updateFleetCapacity(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.UpdateFleetCapacityError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateFleetPortSettings(request: AmazonGamelift.UpdateFleetPortSettingsRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.UpdateFleetPortSettingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2 Updates permissions that allow inbound traffic to connect to game sessions in the fleet. To update settings, specify the fleet ID to be updated and specify the changes to be made. List the permissions you want to add in InboundPermissionAuthorizations, and permissions you want to remove in InboundPermissionRevocations. Permissions to be removed must match existing fleet permissions. If successful, the fleet identifiers for the updated fleet are returned. For fleets with remote locations, port setting updates can take time to propagate across all locations. You can check the status of updates in each location by calling DescribeFleetPortSettings with a location name. Learn more Setting up Amazon GameLift Servers fleets

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.updateFleetPortSettings({
    xAmzTarget: XAmzTargetUpdateFleetPortSettings.GameLiftUpdateFleetPortSettings,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.UpdateFleetPortSettingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .updateFleetPortSettings({ xAmzTarget: XAmzTargetUpdateFleetPortSettings.GameLiftUpdateFleetPortSettings })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateFleetPortSettings](src/models/xamz-target-update-fleet-port-settings.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.updateFleetPortSettings(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.UpdateFleetPortSettingsError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.updateFleetPortSettings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.UpdateFleetPortSettingsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateGameServer(request: AmazonGamelift.UpdateGameServerRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.UpdateGameServerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2 (FleetIQ) Updates information about a registered game server to help Amazon GameLift Servers FleetIQ track game server availability. This operation is called by a game server process that is running on an instance in a game server group. Use this operation to update the following types of game server information. You can make all three types of updates in the same request: To update the game server's utilization status from AVAILABLE (when the game server is available to be claimed) to UTILIZED (when the game server is currently hosting games). Identify the game server and game server group and specify the new utilization status. You can't change the status from UTILIZED to AVAILABLE . To report health status, identify the game server and game server group and set health check to HEALTHY. If a game server does not report health status for a certain length of time, the game server is no longer considered healthy. As a result, it will be eventually deregistered from the game server group to avoid affecting utilization metrics. The best practice is to report health every 60 seconds. To change game server metadata, provide updated game

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.updateGameServer({
    xAmzTarget: XAmzTargetUpdateGameServer.GameLiftUpdateGameServer,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.UpdateGameServerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .updateGameServer({ xAmzTarget: XAmzTargetUpdateGameServer.GameLiftUpdateGameServer })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateGameServer](src/models/xamz-target-update-game-server.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.updateGameServer(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.UpdateGameServerError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.updateGameServer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.UpdateGameServerError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateGameServerGroup(request: AmazonGamelift.UpdateGameServerGroupRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.UpdateGameServerGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2 (FleetIQ) Updates Amazon GameLift Servers FleetIQ-specific properties for a game server group. Many Auto Scaling group properties are updated on the Auto Scaling group directly, including the launch template, Auto Scaling policies, and maximum/minimum/desired instance counts. To update the game server group, specify the game server group ID and provide the updated values. Before applying the updates, the new values are validated to ensure that Amazon GameLift Servers FleetIQ can continue to perform instance balancing activity. If successful, a GameServerGroup object is returned. Target tracking Auto Scaling policies on the Auto Scaling group cannot be updated through the Amazon Web Services Management Console. Instead, use the Amazon Elastic Compute Cloud Auto Scaling PutScalingPolicy API action to update these policies. Learn more Amazon GameLift Servers FleetIQ Guide

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.updateGameServerGroup({
    xAmzTarget: XAmzTargetUpdateGameServerGroup.GameLiftUpdateGameServerGroup,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.UpdateGameServerGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .updateGameServerGroup({ xAmzTarget: XAmzTargetUpdateGameServerGroup.GameLiftUpdateGameServerGroup })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateGameServerGroup](src/models/xamz-target-update-game-server-group.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.updateGameServerGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.UpdateGameServerGroupError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.updateGameServerGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.UpdateGameServerGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateGameSession(request: AmazonGamelift.UpdateGameSessionRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.UpdateGameSessionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Anywhere, Container Updates the mutable properties of a game session. To update a game session, specify the game session ID and the values you want to change. If successful, the updated GameSession object is returned. All APIs by task

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.updateGameSession({
    xAmzTarget: XAmzTargetUpdateGameSession.GameLiftUpdateGameSession,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.UpdateGameSessionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .updateGameSession({ xAmzTarget: XAmzTargetUpdateGameSession.GameLiftUpdateGameSession })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateGameSession](src/models/xamz-target-update-game-session.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.updateGameSession(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.UpdateGameSessionError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.updateGameSession(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.UpdateGameSessionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateGameSessionQueue(request: AmazonGamelift.UpdateGameSessionQueueRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.UpdateGameSessionQueueError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Anywhere, Container Updates the configuration of a game session queue, which determines how the queue processes new game session requests. To update settings, specify the queue name to be updated and provide the new settings. When updating destinations, provide a complete list of destinations. Learn more Using Multi-Region Queues

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.updateGameSessionQueue({
    xAmzTarget: XAmzTargetUpdateGameSessionQueue.GameLiftUpdateGameSessionQueue,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.UpdateGameSessionQueueError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .updateGameSessionQueue({ xAmzTarget: XAmzTargetUpdateGameSessionQueue.GameLiftUpdateGameSessionQueue })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateGameSessionQueue](src/models/xamz-target-update-game-session-queue.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.updateGameSessionQueue(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.UpdateGameSessionQueueError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.updateGameSessionQueue(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.UpdateGameSessionQueueError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateMatchmakingConfiguration(request: AmazonGamelift.UpdateMatchmakingConfigurationRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.UpdateMatchmakingConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Anywhere, Container Updates settings for a FlexMatch matchmaking configuration. These changes affect all matches and game sessions that are created after the update. To update settings, specify the configuration name to be updated and provide the new settings. Learn more Design a FlexMatch matchmaker

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.updateMatchmakingConfiguration({
    xAmzTarget: XAmzTargetUpdateMatchmakingConfiguration.GameLiftUpdateMatchmakingConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.UpdateMatchmakingConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .updateMatchmakingConfiguration({
    xAmzTarget: XAmzTargetUpdateMatchmakingConfiguration.GameLiftUpdateMatchmakingConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateMatchmakingConfiguration](src/models/xamz-target-update-matchmaking-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.updateMatchmakingConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.UpdateMatchmakingConfigurationError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.updateMatchmakingConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.UpdateMatchmakingConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateRuntimeConfiguration(request: AmazonGamelift.UpdateRuntimeConfigurationRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.UpdateRuntimeConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2 Updates the runtime configuration for the specified fleet. The runtime configuration tells Amazon GameLift Servers how to launch server processes on computes in managed EC2 and Anywhere fleets. You can update a fleet's runtime configuration at any time after the fleet is created; it does not need to be in ACTIVE status. To update runtime configuration, specify the fleet ID and provide a RuntimeConfiguration with an updated set of server process configurations. If successful, the fleet's runtime configuration settings are updated. Fleet computes that run game server processes regularly check for and receive updated runtime configurations. The computes immediately take action to comply with the new configuration by launching new server processes or by not replacing existing processes when they shut down. Updating a fleet's runtime configuration never affects existing server processes. Learn more Setting up Amazon GameLift Servers fleets

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.updateRuntimeConfiguration({
    xAmzTarget: XAmzTargetUpdateRuntimeConfiguration.GameLiftUpdateRuntimeConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.UpdateRuntimeConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .updateRuntimeConfiguration({
    xAmzTarget: XAmzTargetUpdateRuntimeConfiguration.GameLiftUpdateRuntimeConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateRuntimeConfiguration](src/models/xamz-target-update-runtime-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.updateRuntimeConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.UpdateRuntimeConfigurationError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.updateRuntimeConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.UpdateRuntimeConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateScript(request: AmazonGamelift.UpdateScriptRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.UpdateScriptError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2 Updates Realtime script metadata and content. To update script metadata, specify the script ID and provide updated name and/or version values. To update script content, provide an updated zip file by pointing to either a local file or an Amazon S3 bucket location. You can use either method regardless of how the original script was uploaded. Use the Version parameter to track updates to the script. If the call is successful, the updated metadata is stored in the script record and a revised script is uploaded to the Amazon GameLift Servers service. Once the script is updated and acquired by a fleet instance, the new version is used for all new game sessions. Learn more Amazon GameLift Servers Amazon GameLift Servers Realtime Related actions All APIs by task

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.updateScript({ xAmzTarget: XAmzTargetUpdateScript.GameLiftUpdateScript });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.UpdateScriptError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .updateScript({ xAmzTarget: XAmzTargetUpdateScript.GameLiftUpdateScript })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateScript](src/models/xamz-target-update-script.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.updateScript(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.UpdateScriptError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.updateScript(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.UpdateScriptError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>validateMatchmakingRuleSet(request: AmazonGamelift.ValidateMatchmakingRuleSetRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonGamelift.ValidateMatchmakingRuleSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Anywhere, Container Validates the syntax of a matchmaking rule or rule set. This operation checks that the rule set is using syntactically correct JSON and that it conforms to allowed property expressions. To validate syntax, provide a rule set JSON string. Learn more Build a rule set

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonGamelift.validateMatchmakingRuleSet({
    xAmzTarget: XAmzTargetValidateMatchmakingRuleSet.GameLiftValidateMatchmakingRuleSet,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonGamelift.ValidateMatchmakingRuleSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonGamelift
  .validateMatchmakingRuleSet({
    xAmzTarget: XAmzTargetValidateMatchmakingRuleSet.GameLiftValidateMatchmakingRuleSet,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetValidateMatchmakingRuleSet](src/models/xamz-target-validate-matchmaking-rule-set.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonGamelift.validateMatchmakingRuleSet(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonGamelift.ValidateMatchmakingRuleSetError](src/resources/amazon-gamelift.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonGamelift.validateMatchmakingRuleSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonGamelift.ValidateMatchmakingRuleSetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Applications

> Source: [Applications](src/resources/applications.ts)

<details>
<summary><code>createApplication(request?: Applications.CreateApplicationRequest, options?: RequestOptions): ApiPromise&lt;CreateApplicationOutput, Applications.CreateApplicationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an application resource in Amazon GameLift Streams, which specifies the application content you want to stream, such as a game build or other software, and configures the settings to run it. Before you create an application, upload your application content files to an Amazon Simple Storage Service (Amazon S3) bucket. For more information, see Getting Started in the Amazon GameLift Streams Developer Guide. Make sure that your files in the Amazon S3 bucket are the correct version you want to use. If you change the files at a later time, you will need to create a new Amazon GameLift Streams application. Creating an application is the only time Amazon GameLift Streams accesses your Amazon S3 bucket. After the application reaches READY status, you can delete the original files from your Amazon S3 bucket without affecting the application. If the request is successful, Amazon GameLift Streams begins to create an application and sets the status to INITIALIZED. When an application reaches READY status, you can use the application to set up stream groups and start streams. To track application status, call GetApplication.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.applications.createApplication();
  // TODO: Handle 'response' of type CreateApplicationOutput
} catch (err) {
  // TODO: Handle 'err' of type Applications.CreateApplicationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applications.createApplication().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateApplicationOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ApplicationsRequest](src/models/applications-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applications.createApplication(request)`

- **OnSuccess**: <code>[CreateApplicationOutput](src/models/create-application-output.ts)</code>
- **OnError**: throws <code>[Applications.CreateApplicationError](src/resources/applications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applications.createApplication(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateApplicationOutput, Applications.CreateApplicationError&gt;</code>, with `result.value` of type <code>[CreateApplicationOutput](src/models/create-application-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteApplication(request: Applications.DeleteApplicationRequest, options?: RequestOptions): ApiPromise&lt;string, Applications.DeleteApplicationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Permanently deletes an Amazon GameLift Streams application resource. This also deletes the application content files stored with Amazon GameLift Streams. However, this does not delete the original files that you uploaded to your Amazon S3 bucket; you can delete these any time after Amazon GameLift Streams creates an application, which is the only time Amazon GameLift Streams accesses your Amazon S3 bucket. You can only delete an application that meets the following conditions: The application is in READY or ERROR status. You cannot delete an application that's in PROCESSING or INITIALIZED status. The application is not the default application of any stream groups. You must first delete the stream group by using DeleteStreamGroup. The application is not linked to any stream groups. You must first unlink the stream group by using DisassociateApplications. An application is not streaming in any ongoing stream session. You must wait until the client ends the stream session or call TerminateStreamSession to end the stream. If any active stream groups exist for this application, this request returns a ValidationException.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.applications.deleteApplication({ identifier: "some example string" });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Applications.DeleteApplicationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applications
  .deleteApplication({ identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identifier</code> | <code>string</code> | An Amazon Resource Name (ARN) or ID that uniquely identifies the application resource. Example ARN: arn:aws:gameliftstreams:us-west-2:111122223333:application/a-9ZY8X7Wv6. Example ID: a-9ZY8X7Wv6. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applications.deleteApplication(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Applications.DeleteApplicationError](src/resources/applications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applications.deleteApplication(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Applications.DeleteApplicationError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getApplication(request: Applications.GetApplicationRequest, options?: RequestOptions): ApiPromise&lt;GetApplicationOutput, Applications.GetApplicationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves properties for an Amazon GameLift Streams application resource. Specify the ID of the application that you want to retrieve. If the operation is successful, it returns properties for the requested application.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.applications.getApplication({ identifier: "some example string" });
  // TODO: Handle 'response' of type GetApplicationOutput
} catch (err) {
  // TODO: Handle 'err' of type Applications.GetApplicationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applications.getApplication({ identifier: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetApplicationOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identifier</code> | <code>string</code> | An Amazon Resource Name (ARN) or ID that uniquely identifies the application resource. Example ARN: arn:aws:gameliftstreams:us-west-2:111122223333:application/a-9ZY8X7Wv6. Example ID: a-9ZY8X7Wv6. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applications.getApplication(request)`

- **OnSuccess**: <code>[GetApplicationOutput](src/models/get-application-output.ts)</code>
- **OnError**: throws <code>[Applications.GetApplicationError](src/resources/applications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applications.getApplication(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetApplicationOutput, Applications.GetApplicationError&gt;</code>, with `result.value` of type <code>[GetApplicationOutput](src/models/get-application-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listApplications(request?: Applications.ListApplicationsRequest, options?: RequestOptions): ApiPromise&lt;ListApplicationsOutput, Applications.ListApplicationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of all Amazon GameLift Streams applications that are associated with the Amazon Web Services account in use. This operation returns applications in all statuses, in no particular order. You can paginate the results as needed.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.applications.listApplications();
  // TODO: Handle 'response' of type ListApplicationsOutput
} catch (err) {
  // TODO: Handle 'err' of type Applications.ListApplicationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applications.listApplications().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListApplicationsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | The token that marks the start of the next set of results. Use this token when you retrieve results as sequential pages. To get the first page of results, omit a token value. To get the remaining pages, provide the token returned with the previous result set. |
| <code>maxResults?</code> | <code>number</code> | The number of results to return. Use this parameter with NextToken to return results in sequential pages. Default value is 25. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applications.listApplications(request)`

- **OnSuccess**: <code>[ListApplicationsOutput](src/models/list-applications-output.ts)</code>
- **OnError**: throws <code>[Applications.ListApplicationsError](src/resources/applications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applications.listApplications(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListApplicationsOutput, Applications.ListApplicationsError&gt;</code>, with `result.value` of type <code>[ListApplicationsOutput](src/models/list-applications-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateApplication(request: Applications.UpdateApplicationRequest, options?: RequestOptions): ApiPromise&lt;UpdateApplicationOutput, Applications.UpdateApplicationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the mutable configuration settings for a Amazon GameLift Streams application resource. You can change the Description, ApplicationLogOutputUri, and ApplicationLogPaths. To update application settings, specify the application ID and provide the new values. If the operation is successful, it returns the complete updated set of settings for the application.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.applications.updateApplication({ identifier: "some example string" });
  // TODO: Handle 'response' of type UpdateApplicationOutput
} catch (err) {
  // TODO: Handle 'err' of type Applications.UpdateApplicationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applications
  .updateApplication({ identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateApplicationOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identifier</code> | <code>string</code> | An Amazon Resource Name (ARN) or ID that uniquely identifies the application resource. Example ARN: arn:aws:gameliftstreams:us-west-2:111122223333:application/a-9ZY8X7Wv6. Example ID: a-9ZY8X7Wv6. |
| <code>body?</code> | <code>[ApplicationsRequestUpdateApplication](src/models/applications-request-update-application.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applications.updateApplication(request)`

- **OnSuccess**: <code>[UpdateApplicationOutput](src/models/update-application-output.ts)</code>
- **OnError**: throws <code>[Applications.UpdateApplicationError](src/resources/applications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applications.updateApplication(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateApplicationOutput, Applications.UpdateApplicationError&gt;</code>, with `result.value` of type <code>[UpdateApplicationOutput](src/models/update-application-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ContainerFleetApi

> Source: [ContainerFleetApi](src/resources/container-fleet-api.ts)

<details>
<summary><code>createContainerFleet(request: ContainerFleetApi.CreateContainerFleetRequest, options?: RequestOptions): ApiPromise&lt;undefined, ContainerFleetApi.CreateContainerFleetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: Container Creates a managed fleet of Amazon Elastic Compute Cloud (Amazon EC2) instances to host your containerized game servers. Use this operation to define how to deploy a container architecture onto each fleet instance and configure fleet settings. You can create a container fleet in any Amazon Web Services Regions that Amazon GameLift Servers supports for multi-location fleets. A container fleet can be deployed to a single location or multiple locations. Container fleets are deployed with Amazon Linux 2023 as the instance operating system. Define the fleet's container architecture using container group definitions. Each fleet can have one of the following container group types: The game server container group runs your game server build and dependent software. Amazon GameLift Servers deploys one or more replicas of this container group to each fleet instance. The number of replicas depends on the computing capabilities of the fleet instance in use. An optional per-instance container group might be used to run other software that only needs to run once per instance, such as background services, logging, or test processes. One per-i

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.containerFleetApi.createContainerFleet({
    xAmzTarget: XAmzTargetAmazonGameLiftContainerFleetApi.GameLiftCreateContainerFleet,
  });
} catch (err) {
  // TODO: Handle 'err' of type ContainerFleetApi.CreateContainerFleetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.containerFleetApi
  .createContainerFleet({
    xAmzTarget: XAmzTargetAmazonGameLiftContainerFleetApi.GameLiftCreateContainerFleet,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonGameLiftContainerFleetApi](src/models/xamz-target-amazon-game-lift-container-fleet-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.containerFleetApi.createContainerFleet(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ContainerFleetApi.CreateContainerFleetError](src/resources/container-fleet-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.containerFleetApi.createContainerFleet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ContainerFleetApi.CreateContainerFleetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteContainerFleet(request: ContainerFleetApi.DeleteContainerFleetRequest, options?: RequestOptions): ApiPromise&lt;undefined, ContainerFleetApi.DeleteContainerFleetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: Container Deletes all resources and information related to a container fleet and shuts down currently running fleet instances, including those in remote locations. The container fleet must be in ACTIVE status to be deleted. To delete a fleet, specify the fleet ID to be terminated. During the deletion process, the fleet status is changed to DELETING. Learn more Setting up Amazon GameLift Servers Fleets

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.containerFleetApi.deleteContainerFleet({
    xAmzTarget: XAmzTargetDeleteContainerFleet.GameLiftDeleteContainerFleet,
  });
} catch (err) {
  // TODO: Handle 'err' of type ContainerFleetApi.DeleteContainerFleetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.containerFleetApi
  .deleteContainerFleet({ xAmzTarget: XAmzTargetDeleteContainerFleet.GameLiftDeleteContainerFleet })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteContainerFleet](src/models/xamz-target-delete-container-fleet.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.containerFleetApi.deleteContainerFleet(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ContainerFleetApi.DeleteContainerFleetError](src/resources/container-fleet-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.containerFleetApi.deleteContainerFleet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ContainerFleetApi.DeleteContainerFleetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeContainerFleet(request: ContainerFleetApi.DescribeContainerFleetRequest, options?: RequestOptions): ApiPromise&lt;undefined, ContainerFleetApi.DescribeContainerFleetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: Container Retrieves the properties for a container fleet. When requesting attributes for multiple fleets, use the pagination parameters to retrieve results as a set of sequential pages. Request options Get container fleet properties for a single fleet. Provide either the fleet ID or ARN value. Results If successful, a ContainerFleet object is returned. This object includes the fleet properties, including information about the most recent deployment. Some API operations limit the number of fleet IDs that are allowed in one request. If a request exceeds this limit, the request fails and the error message contains the maximum allowed number.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.containerFleetApi.describeContainerFleet({
    xAmzTarget: XAmzTargetDescribeContainerFleet.GameLiftDescribeContainerFleet,
  });
} catch (err) {
  // TODO: Handle 'err' of type ContainerFleetApi.DescribeContainerFleetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.containerFleetApi
  .describeContainerFleet({ xAmzTarget: XAmzTargetDescribeContainerFleet.GameLiftDescribeContainerFleet })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeContainerFleet](src/models/xamz-target-describe-container-fleet.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.containerFleetApi.describeContainerFleet(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ContainerFleetApi.DescribeContainerFleetError](src/resources/container-fleet-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.containerFleetApi.describeContainerFleet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ContainerFleetApi.DescribeContainerFleetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listContainerFleets(request: ContainerFleetApi.ListContainerFleetsRequest, options?: RequestOptions): ApiPromise&lt;undefined, ContainerFleetApi.ListContainerFleetsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: Container Retrieves a collection of container fleet resources in an Amazon Web Services Region. For fleets that have multiple locations, this operation retrieves fleets based on their home Region only. Request options Get a list of all fleets. Call this operation without specifying a container group definition. Get a list of fleets filtered by container group definition. Provide the container group definition name or ARN value. To get a list of all Amazon GameLift Servers Realtime fleets with a specific configuration script, provide the script ID. Use the pagination parameters to retrieve results as a set of sequential pages. If successful, this operation returns a collection of container fleets that match the request parameters. A NextToken value is also returned if there are more result pages to retrieve. Fleet IDs are returned in no particular order.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.containerFleetApi.listContainerFleets({
    xAmzTarget: XAmzTargetListContainerFleets.GameLiftListContainerFleets,
  });
} catch (err) {
  // TODO: Handle 'err' of type ContainerFleetApi.ListContainerFleetsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.containerFleetApi
  .listContainerFleets({ xAmzTarget: XAmzTargetListContainerFleets.GameLiftListContainerFleets })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListContainerFleets](src/models/xamz-target-list-container-fleets.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.containerFleetApi.listContainerFleets(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ContainerFleetApi.ListContainerFleetsError](src/resources/container-fleet-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.containerFleetApi.listContainerFleets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ContainerFleetApi.ListContainerFleetsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateContainerFleet(request: ContainerFleetApi.UpdateContainerFleetRequest, options?: RequestOptions): ApiPromise&lt;undefined, ContainerFleetApi.UpdateContainerFleetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: Container Updates the properties of a managed container fleet. Depending on the properties being updated, this operation might initiate a fleet deployment. You can track deployments for a fleet using https://docs.aws.amazon.com/gamelift/latest/apireference/API_DescribeFleetDeployment.html. A managed fleet's runtime environment, which depends on the fleet's Amazon Machine Image (AMI) version, can't be updated. You must create a new fleet. As a best practice, we recommend replacing your managed fleets every 30 days to maintain a secure and up-to-date runtime environment for your hosted game servers. For guidance, see Security best practices for Amazon GameLift Servers. Request options As with CreateContainerFleet, many fleet properties use common defaults or are calculated based on the fleet's container group definitions. Update fleet properties that result in a fleet deployment. Include only those properties that you want to change. Specify deployment configuration settings. Update fleet properties that don't result in a fleet deployment. Include only those properties that you want to change. Changes to the following properties initiate

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.containerFleetApi.updateContainerFleet({
    xAmzTarget: XAmzTargetUpdateContainerFleet.GameLiftUpdateContainerFleet,
  });
} catch (err) {
  // TODO: Handle 'err' of type ContainerFleetApi.UpdateContainerFleetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.containerFleetApi
  .updateContainerFleet({ xAmzTarget: XAmzTargetUpdateContainerFleet.GameLiftUpdateContainerFleet })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateContainerFleet](src/models/xamz-target-update-container-fleet.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.containerFleetApi.updateContainerFleet(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ContainerFleetApi.UpdateContainerFleetError](src/resources/container-fleet-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.containerFleetApi.updateContainerFleet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ContainerFleetApi.UpdateContainerFleetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ContainerGroupDefinitionApi

> Source: [ContainerGroupDefinitionApi](src/resources/container-group-definition-api.ts)

<details>
<summary><code>createContainerGroupDefinition(request: ContainerGroupDefinitionApi.CreateContainerGroupDefinitionRequest, options?: RequestOptions): ApiPromise&lt;undefined, ContainerGroupDefinitionApi.CreateContainerGroupDefinitionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: Container Creates a ContainerGroupDefinition that describes a set of containers for hosting your game server with Amazon GameLift Servers managed containers hosting. An Amazon GameLift Servers container group is similar to a container task or pod. Use container group definitions when you create a container fleet with CreateContainerFleet. A container group definition determines how Amazon GameLift Servers deploys your containers to each instance in a container fleet. You can maintain multiple versions of a container group definition. There are two types of container groups: A game server container group has the containers that run your game server application and supporting software. A game server container group can have these container types: Game server container. This container runs your game server. You can define one game server container in a game server container group. Support container. This container runs software in parallel with your game server. You can define up to 8 support containers in a game server group. When building a game server container group definition, you can choose to bundle your game server executable and 

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.containerGroupDefinitionApi.createContainerGroupDefinition({
    xAmzTarget: XAmzTargetAmazonGameLiftContainerGroupDefinitionApi.GameLiftCreateContainerGroupDefinition,
  });
} catch (err) {
  // TODO: Handle 'err' of type ContainerGroupDefinitionApi.CreateContainerGroupDefinitionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.containerGroupDefinitionApi
  .createContainerGroupDefinition({
    xAmzTarget: XAmzTargetAmazonGameLiftContainerGroupDefinitionApi.GameLiftCreateContainerGroupDefinition,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonGameLiftContainerGroupDefinitionApi](src/models/xamz-target-amazon-game-lift-container-group-definition-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.containerGroupDefinitionApi.createContainerGroupDefinition(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ContainerGroupDefinitionApi.CreateContainerGroupDefinitionError](src/resources/container-group-definition-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.containerGroupDefinitionApi.createContainerGroupDefinition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ContainerGroupDefinitionApi.CreateContainerGroupDefinitionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteContainerGroupDefinition(request: ContainerGroupDefinitionApi.DeleteContainerGroupDefinitionRequest, options?: RequestOptions): ApiPromise&lt;undefined, ContainerGroupDefinitionApi.DeleteContainerGroupDefinitionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: Container Request options: Deletes a container group definition. Delete an entire container group definition, including all versions. Specify the container group definition name, or use an ARN value without the version number. Delete a particular version. Specify the container group definition name and a version number, or use an ARN value that includes the version number. Keep the newest versions and delete all older versions. Specify the container group definition name and the number of versions to retain. For example, set VersionCountToRetain to 5 to delete all but the five most recent versions. Result If successful, Amazon GameLift Servers removes the container group definition versions that you request deletion for. This request will fail for any requested versions if the following is true: If the version is being used in an active fleet If the version is being deployed to a fleet in a deployment that's currently in progress. If the version is designated as a rollback definition in a fleet deployment that's currently in progress. Learn more Manage a container group definition

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.containerGroupDefinitionApi.deleteContainerGroupDefinition({
    xAmzTarget: XAmzTargetDeleteContainerGroupDefinition.GameLiftDeleteContainerGroupDefinition,
  });
} catch (err) {
  // TODO: Handle 'err' of type ContainerGroupDefinitionApi.DeleteContainerGroupDefinitionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.containerGroupDefinitionApi
  .deleteContainerGroupDefinition({
    xAmzTarget: XAmzTargetDeleteContainerGroupDefinition.GameLiftDeleteContainerGroupDefinition,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteContainerGroupDefinition](src/models/xamz-target-delete-container-group-definition.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.containerGroupDefinitionApi.deleteContainerGroupDefinition(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ContainerGroupDefinitionApi.DeleteContainerGroupDefinitionError](src/resources/container-group-definition-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.containerGroupDefinitionApi.deleteContainerGroupDefinition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ContainerGroupDefinitionApi.DeleteContainerGroupDefinitionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeContainerGroupDefinition(request: ContainerGroupDefinitionApi.DescribeContainerGroupDefinitionRequest, options?: RequestOptions): ApiPromise&lt;undefined, ContainerGroupDefinitionApi.DescribeContainerGroupDefinitionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: Container Retrieves the properties of a container group definition, including all container definitions in the group. Request options: Retrieve the latest version of a container group definition. Specify the container group definition name only, or use an ARN value without a version number. Retrieve a particular version. Specify the container group definition name and a version number, or use an ARN value that includes the version number. Results: If successful, this operation returns the complete properties of a container group definition version. Learn more Manage a container group definition

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.containerGroupDefinitionApi.describeContainerGroupDefinition({
    xAmzTarget: XAmzTargetDescribeContainerGroupDefinition.GameLiftDescribeContainerGroupDefinition,
  });
} catch (err) {
  // TODO: Handle 'err' of type ContainerGroupDefinitionApi.DescribeContainerGroupDefinitionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.containerGroupDefinitionApi
  .describeContainerGroupDefinition({
    xAmzTarget: XAmzTargetDescribeContainerGroupDefinition.GameLiftDescribeContainerGroupDefinition,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeContainerGroupDefinition](src/models/xamz-target-describe-container-group-definition.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.containerGroupDefinitionApi.describeContainerGroupDefinition(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ContainerGroupDefinitionApi.DescribeContainerGroupDefinitionError](src/resources/container-group-definition-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.containerGroupDefinitionApi.describeContainerGroupDefinition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ContainerGroupDefinitionApi.DescribeContainerGroupDefinitionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listContainerGroupDefinitions(request: ContainerGroupDefinitionApi.ListContainerGroupDefinitionsRequest, options?: RequestOptions): ApiPromise&lt;undefined, ContainerGroupDefinitionApi.ListContainerGroupDefinitionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: Container Retrieves container group definitions for the Amazon Web Services account and Amazon Web Services Region. Use the pagination parameters to retrieve results in a set of sequential pages. This operation returns only the latest version of each definition. To retrieve all versions of a container group definition, use ListContainerGroupDefinitionVersions. Request options: Retrieve the most recent versions of all container group definitions. Retrieve the most recent versions of all container group definitions, filtered by type. Specify the container group type to filter on. Results: If successful, this operation returns the complete properties of a set of container group definition versions that match the request. This operation returns the list of container group definitions in no particular order.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.containerGroupDefinitionApi.listContainerGroupDefinitions({
    xAmzTarget: XAmzTargetListContainerGroupDefinitions.GameLiftListContainerGroupDefinitions,
  });
} catch (err) {
  // TODO: Handle 'err' of type ContainerGroupDefinitionApi.ListContainerGroupDefinitionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.containerGroupDefinitionApi
  .listContainerGroupDefinitions({
    xAmzTarget: XAmzTargetListContainerGroupDefinitions.GameLiftListContainerGroupDefinitions,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListContainerGroupDefinitions](src/models/xamz-target-list-container-group-definitions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.containerGroupDefinitionApi.listContainerGroupDefinitions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ContainerGroupDefinitionApi.ListContainerGroupDefinitionsError](src/resources/container-group-definition-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.containerGroupDefinitionApi.listContainerGroupDefinitions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ContainerGroupDefinitionApi.ListContainerGroupDefinitionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateContainerGroupDefinition(request: ContainerGroupDefinitionApi.UpdateContainerGroupDefinitionRequest, options?: RequestOptions): ApiPromise&lt;undefined, ContainerGroupDefinitionApi.UpdateContainerGroupDefinitionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: Container Updates properties in an existing container group definition. This operation doesn't replace the definition. Instead, it creates a new version of the definition and saves it separately. You can access all versions that you choose to retain. The only property you can't update is the container group type. Request options: Update based on the latest version of the container group definition. Specify the container group definition name only, or use an ARN value without a version number. Provide updated values for the properties that you want to change only. All other values remain the same as the latest version. Update based on a specific version of the container group definition. Specify the container group definition name and a source version number, or use an ARN value with a version number. Provide updated values for the properties that you want to change only. All other values remain the same as the source version. Change a game server container definition. Provide a complete set of container definitions, including the updated definition. Add or change a support container definition. Provide a complete set of container defin

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.containerGroupDefinitionApi.updateContainerGroupDefinition({
    xAmzTarget: XAmzTargetUpdateContainerGroupDefinition.GameLiftUpdateContainerGroupDefinition,
  });
} catch (err) {
  // TODO: Handle 'err' of type ContainerGroupDefinitionApi.UpdateContainerGroupDefinitionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.containerGroupDefinitionApi
  .updateContainerGroupDefinition({
    xAmzTarget: XAmzTargetUpdateContainerGroupDefinition.GameLiftUpdateContainerGroupDefinition,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateContainerGroupDefinition](src/models/xamz-target-update-container-group-definition.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.containerGroupDefinitionApi.updateContainerGroupDefinition(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ContainerGroupDefinitionApi.UpdateContainerGroupDefinitionError](src/resources/container-group-definition-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.containerGroupDefinitionApi.updateContainerGroupDefinition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ContainerGroupDefinitionApi.UpdateContainerGroupDefinitionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>addStreamGroupLocations(request: Operations.AddStreamGroupLocationsRequest, options?: RequestOptions): ApiPromise&lt;AddStreamGroupLocationsOutput, Operations.AddStreamGroupLocationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Add locations that can host stream sessions. To add a location, the stream group must be in ACTIVE status. You configure locations and their corresponding capacity for each stream group. Creating a stream group in a location that's nearest to your end users can help minimize latency and improve quality. This operation provisions stream capacity at the specified locations. By default, all locations have 1 or 2 capacity, depending on the stream class option: 2 for 'High' and 1 for 'Ultra' and 'Win2022'. This operation also copies the content files of all associated applications to an internal S3 bucket at each location. This allows Amazon GameLift Streams to host performant stream sessions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.addStreamGroupLocations({ identifier: "some example string" });
  // TODO: Handle 'response' of type AddStreamGroupLocationsOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.AddStreamGroupLocationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .addStreamGroupLocations({ identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AddStreamGroupLocationsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identifier</code> | <code>string</code> | A stream group to add the specified locations to. This value is an Amazon Resource Name (ARN) or ID that uniquely identifies the stream group resource. Example ARN: arn:aws:gameliftstreams:us-west-2:111122223333:streamgroup/sg-1AB2C3De4. Example ID: sg-1AB2C3De4. |
| <code>body?</code> | <code>[StreamgroupsLocationsRequest](src/models/streamgroups-locations-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.addStreamGroupLocations(request)`

- **OnSuccess**: <code>[AddStreamGroupLocationsOutput](src/models/add-stream-group-locations-output.ts)</code>
- **OnError**: throws <code>[Operations.AddStreamGroupLocationsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.addStreamGroupLocations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AddStreamGroupLocationsOutput, Operations.AddStreamGroupLocationsError&gt;</code>, with `result.value` of type <code>[AddStreamGroupLocationsOutput](src/models/add-stream-group-locations-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>associateApplications(request: Operations.AssociateApplicationsRequest, options?: RequestOptions): ApiPromise&lt;AssociateApplicationsOutput, Operations.AssociateApplicationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

When you associate, or link, an application with a stream group, then Amazon GameLift Streams can launch the application using the stream group's allocated compute resources. The stream group must be in ACTIVE status. You can reverse this action by using DisassociateApplications. If a stream group does not already have a linked application, Amazon GameLift Streams will automatically assign the first application provided in ApplicationIdentifiers as the default.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.associateApplications({ identifier: "some example string" });
  // TODO: Handle 'response' of type AssociateApplicationsOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.AssociateApplicationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .associateApplications({ identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AssociateApplicationsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identifier</code> | <code>string</code> | A stream group to associate to the applications. This value is an Amazon Resource Name (ARN) or ID that uniquely identifies the stream group resource. Example ARN: arn:aws:gameliftstreams:us-west-2:111122223333:streamgroup/sg-1AB2C3De4. Example ID: sg-1AB2C3De4. |
| <code>body?</code> | <code>[StreamgroupsAssociationsRequest](src/models/streamgroups-associations-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.associateApplications(request)`

- **OnSuccess**: <code>[AssociateApplicationsOutput](src/models/associate-applications-output.ts)</code>
- **OnError**: throws <code>[Operations.AssociateApplicationsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.associateApplications(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AssociateApplicationsOutput, Operations.AssociateApplicationsError&gt;</code>, with `result.value` of type <code>[AssociateApplicationsOutput](src/models/associate-applications-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>claimGameServer2(request: Operations.ClaimGameServer2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ClaimGameServer2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2 (FleetIQ) Locates an available game server and temporarily reserves it to host gameplay and players. This operation is called from a game client or client service (such as a matchmaker) to request hosting resources for a new game session. In response, Amazon GameLift Servers FleetIQ locates an available game server, places it in CLAIMED status for 60 seconds, and returns connection information that players can use to connect to the game server. To claim a game server, identify a game server group. You can also specify a game server ID, although this approach bypasses Amazon GameLift Servers FleetIQ placement optimization. Optionally, include game data to pass to the game server at the start of a game session, such as a game map or player information. Add filter options to further restrict how a game server is chosen, such as only allowing game servers on ACTIVE instances to be claimed. When a game server is successfully claimed, connection information is returned. A claimed game server's utilization status remains AVAILABLE while the claim status is set to CLAIMED for up to 60 seconds. This time period gives the game server time to

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.claimGameServer2({ xAmzTarget: XAmzTargetClaimGameServer.GameLiftClaimGameServer });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ClaimGameServer2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .claimGameServer2({ xAmzTarget: XAmzTargetClaimGameServer.GameLiftClaimGameServer })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetClaimGameServer](src/models/xamz-target-claim-game-server.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.claimGameServer2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ClaimGameServer2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.claimGameServer2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ClaimGameServer2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createStreamSessionAdminShell(request: Operations.CreateStreamSessionAdminShellRequest, options?: RequestOptions): ApiPromise&lt;CreateStreamSessionAdminShellOutput, Operations.CreateStreamSessionAdminShellError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an administrative terminal session with full access to the live runtime environment of the Amazon GameLift Streams stream session. Use the returned credentials (SessionId, StreamUrl and TokenValue) with the Amazon Web Services Systems Manager Session Manager plugin for the CLI to access the terminal session. The stream session must be in one of the following statuses: ACTIVE, CONNECTED, PENDING_CLIENT_RECONNECTION, or RECONNECTING. The StreamUrl is valid for 60 seconds. After it expires, call this operation again to get a new URL. The returned credentials grant full access to the live runtime environment of the Amazon GameLift Streams stream session. The operator who connects to the terminal session has the same level of access that your Amazon GameLift Streams applications have, including potentially user input, screen images, and application data files. Grant permissions to call this operation only to trusted IAM identities that require live runtime environment access.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.createStreamSessionAdminShell({
    identifier: "some example string",
    streamSessionIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type CreateStreamSessionAdminShellOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreateStreamSessionAdminShellError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .createStreamSessionAdminShell({
    identifier: "some example string",
    streamSessionIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateStreamSessionAdminShellOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identifier</code> | <code>string</code> | The stream group that runs this stream session. This value is an Amazon Resource Name (ARN) or ID that uniquely identifies the stream group resource. Example ARN: arn:aws:gameliftstreams:us-west-2:111122223333:streamgroup/sg-1AB2C3De4. Example ID: sg-1AB2C3De4. |
| <code>streamSessionIdentifier</code> | <code>string</code> | An Amazon Resource Name (ARN) or ID that uniquely identifies the stream session resource. Example ARN: arn:aws:gameliftstreams:us-west-2:111122223333:streamsession/sg-1AB2C3De4/ABC123def4567. Example ID: ABC123def4567. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createStreamSessionAdminShell(request)`

- **OnSuccess**: <code>[CreateStreamSessionAdminShellOutput](src/models/create-stream-session-admin-shell-output.ts)</code>
- **OnError**: throws <code>[Operations.CreateStreamSessionAdminShellError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createStreamSessionAdminShell(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateStreamSessionAdminShellOutput, Operations.CreateStreamSessionAdminShellError&gt;</code>, with `result.value` of type <code>[CreateStreamSessionAdminShellOutput](src/models/create-stream-session-admin-shell-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createStreamSessionConnection(request: Operations.CreateStreamSessionConnectionRequest, options?: RequestOptions): ApiPromise&lt;CreateStreamSessionConnectionOutput, Operations.CreateStreamSessionConnectionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Enables clients to reconnect to a stream session while preserving all session state and data in the disconnected session. This reconnection process can be initiated when a stream session is in either PENDING_CLIENT_RECONNECTION or ACTIVE status. The process works as follows: Initial disconnect: When a client disconnects or loses connection, the stream session transitions from CONNECTED to PENDING_CLIENT_RECONNECTION Reconnection time window: Clients have ConnectionTimeoutSeconds (defined in StartStreamSession) to reconnect before session termination Your backend server must call CreateStreamSessionConnection to initiate reconnection Session transitions to RECONNECTING status Reconnection completion: On successful CreateStreamSessionConnection, session status changes to ACTIVE Provide the new connection information to the requesting client Client must establish connection within ConnectionTimeoutSeconds Session terminates automatically if client fails to connect in time For more information about the stream session lifecycle, see Stream sessions in the Amazon GameLift Streams Developer Guide. To begin re-connecting to an existing stream session, specify the stream group ID and strea

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.createStreamSessionConnection({
    identifier: "some example string",
    streamSessionIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type CreateStreamSessionConnectionOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreateStreamSessionConnectionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .createStreamSessionConnection({
    identifier: "some example string",
    streamSessionIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateStreamSessionConnectionOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identifier</code> | <code>string</code> | Amazon Resource Name (ARN) or ID that uniquely identifies the stream group resource. Example ARN: arn:aws:gameliftstreams:us-west-2:111122223333:streamgroup/sg-1AB2C3De4. Example ID: sg-1AB2C3De4. The stream group that you want to run this stream session with. The stream group must be in ACTIVE status. |
| <code>streamSessionIdentifier</code> | <code>string</code> | Amazon Resource Name (ARN) or ID that uniquely identifies the stream session resource. Example ARN: arn:aws:gameliftstreams:us-west-2:111122223333:streamsession/sg-1AB2C3De4/ABC123def4567. Example ID: ABC123def4567. The stream session must be in PENDING_CLIENT_RECONNECTION or ACTIVE status. |
| <code>body?</code> | <code>[StreamgroupsStreamsessionsConnectionsRequest](src/models/streamgroups-streamsessions-connections-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createStreamSessionConnection(request)`

- **OnSuccess**: <code>[CreateStreamSessionConnectionOutput](src/models/create-stream-session-connection-output.ts)</code>
- **OnError**: throws <code>[Operations.CreateStreamSessionConnectionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createStreamSessionConnection(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateStreamSessionConnectionOutput, Operations.CreateStreamSessionConnectionError&gt;</code>, with `result.value` of type <code>[CreateStreamSessionConnectionOutput](src/models/create-stream-session-connection-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeContainerGroupPortMappings(request: Operations.DescribeContainerGroupPortMappingsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeContainerGroupPortMappingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: Container Retrieves the port mappings for a container group running on a container fleet. Port mappings show how container ports are mapped to connection ports on the fleet instance. Use this operation to find the connection port for a specific container on a fleet instance. Request options Get port mappings for a game server container group. Provide the fleet ID, set ContainerGroupType to GAME_SERVER, and specify the ComputeName for the game server container group. Get port mappings for a per-instance container group. Provide the fleet ID, set ContainerGroupType to PER_INSTANCE, and specify the InstanceId for the instance. Optionally filter results to a single container by providing a ContainerName. Results This operation returns the fleet ID, fleet ARN, location, container group definition ARN, container group type, compute name (for game server container groups), instance ID, and a list of ContainerGroupPortMapping objects. Each object contains the container name, runtime ID, and a list of port mappings that show how container ports map to connection ports on the instance. Learn more Connect to containers Create a container group de

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeContainerGroupPortMappings({
    xAmzTarget: XAmzTargetDescribeContainerGroupPortMappings.GameLiftDescribeContainerGroupPortMappings,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeContainerGroupPortMappingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeContainerGroupPortMappings({
    xAmzTarget: XAmzTargetDescribeContainerGroupPortMappings.GameLiftDescribeContainerGroupPortMappings,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeContainerGroupPortMappings](src/models/xamz-target-describe-container-group-port-mappings.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeContainerGroupPortMappings(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeContainerGroupPortMappingsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeContainerGroupPortMappings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeContainerGroupPortMappingsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeFleetDeployment(request: Operations.DescribeFleetDeploymentRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeFleetDeploymentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: Container Retrieves information about a managed container fleet deployment. Request options Get information about the latest deployment for a specific fleet. Provide the fleet ID or ARN. Get information about a specific deployment. Provide the fleet ID or ARN and the deployment ID. Results If successful, a FleetDeployment object is returned.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeFleetDeployment({
    xAmzTarget: XAmzTargetDescribeFleetDeployment.GameLiftDescribeFleetDeployment,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeFleetDeploymentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeFleetDeployment({ xAmzTarget: XAmzTargetDescribeFleetDeployment.GameLiftDescribeFleetDeployment })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeFleetDeployment](src/models/xamz-target-describe-fleet-deployment.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeFleetDeployment(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeFleetDeploymentError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeFleetDeployment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeFleetDeploymentError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disassociateApplications(request: Operations.DisassociateApplicationsRequest, options?: RequestOptions): ApiPromise&lt;DisassociateApplicationsOutput, Operations.DisassociateApplicationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

When you disassociate, or unlink, an application from a stream group, you can no longer stream this application by using that stream group's allocated compute resources. Any streams in process will continue until they terminate, which helps avoid interrupting an end-user's stream. Amazon GameLift Streams will not initiate new streams in the stream group using the disassociated application. The disassociate action does not affect the stream capacity of a stream group. To disassociate an application, the stream group must be in ACTIVE status. If you disassociate the default application, Amazon GameLift Streams will automatically choose a new default application from the remaining associated applications. To change which application is the default application, call UpdateStreamGroup and specify a new DefaultApplicationIdentifier.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.disassociateApplications({ identifier: "some example string" });
  // TODO: Handle 'response' of type DisassociateApplicationsOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.DisassociateApplicationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .disassociateApplications({ identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DisassociateApplicationsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identifier</code> | <code>string</code> | A stream group to disassociate these applications from. This value is an Amazon Resource Name (ARN) or ID that uniquely identifies the stream group resource. Example ARN: arn:aws:gameliftstreams:us-west-2:111122223333:streamgroup/sg-1AB2C3De4. Example ID: sg-1AB2C3De4. |
| <code>body?</code> | <code>[StreamgroupsDisassociationsRequest](src/models/streamgroups-disassociations-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.disassociateApplications(request)`

- **OnSuccess**: <code>[DisassociateApplicationsOutput](src/models/disassociate-applications-output.ts)</code>
- **OnError**: throws <code>[Operations.DisassociateApplicationsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.disassociateApplications(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DisassociateApplicationsOutput, Operations.DisassociateApplicationsError&gt;</code>, with `result.value` of type <code>[DisassociateApplicationsOutput](src/models/disassociate-applications-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>exportStreamSessionFiles(request: Operations.ExportStreamSessionFilesRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.ExportStreamSessionFilesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Export the files that your application modifies or generates in a stream session, which can help you debug or verify your application. When your application runs, it generates output files such as logs, diagnostic information, crash dumps, save files, user data, screenshots, and so on. The files can be defined by the engine or frameworks that your application uses, or information that you've programmed your application to output. You can only call this action on a stream session that is in progress, specifically in one of the following statuses ACTIVE, CONNECTED, PENDING_CLIENT_RECONNECTION, and RECONNECTING. You must provide an Amazon Simple Storage Service (Amazon S3) bucket to store the files in. When the session ends, Amazon GameLift Streams produces a compressed folder that contains all of the files and directories that were modified or created by the application during the stream session. AWS uses your security credentials to authenticate and authorize access to your Amazon S3 bucket. Amazon GameLift Streams collects the following generated and modified files. Find them in the corresponding folders in the .zip archive. application/: The folder where your application or game i

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.exportStreamSessionFiles({
    identifier: "some example string",
    streamSessionIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.ExportStreamSessionFilesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .exportStreamSessionFiles({
    identifier: "some example string",
    streamSessionIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identifier</code> | <code>string</code> | An Amazon Resource Name (ARN) or ID that uniquely identifies the stream group resource. Example ARN: arn:aws:gameliftstreams:us-west-2:111122223333:streamgroup/sg-1AB2C3De4. Example ID: sg-1AB2C3De4. |
| <code>streamSessionIdentifier</code> | <code>string</code> | An Amazon Resource Name (ARN) or ID that uniquely identifies the stream session resource. Example ARN: arn:aws:gameliftstreams:us-west-2:111122223333:streamsession/sg-1AB2C3De4/ABC123def4567. Example ID: ABC123def4567. |
| <code>body?</code> | <code>[StreamgroupsStreamsessionsExportfilesRequest](src/models/streamgroups-streamsessions-exportfiles-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.exportStreamSessionFiles(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.ExportStreamSessionFilesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.exportStreamSessionFiles(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.ExportStreamSessionFilesError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPlayerConnectionDetails(request: Operations.GetPlayerConnectionDetailsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetPlayerConnectionDetailsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2 (server SDK 5.x or later), Container Retrieves connection details for game clients to connect to game sessions. Player gateway benefits: DDoS protection with negligible impact to latency. To enable player gateway on your fleet, set PlayerGatewayMode to ENABLED or REQUIRED when calling CreateFleet or CreateContainerFleet. How to use: After creating a game session and adding players, call this operation with the game session ID and player IDs. When player gateway is enabled, the response includes connection endpoints and player gateway tokens that your game clients can use to connect to the game session through player gateway. To learn more about player gateway integration, see DDoS protection with Amazon GameLift Servers player gateway. When player gateway is disabled or in locations where player gateway is not supported, this operation returns game server connection information without player gateway tokens, so that your game clients directly connect to the game server endpoint.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getPlayerConnectionDetails({
    xAmzTarget: XAmzTargetGetPlayerConnectionDetails.GameLiftGetPlayerConnectionDetails,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetPlayerConnectionDetailsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getPlayerConnectionDetails({
    xAmzTarget: XAmzTargetGetPlayerConnectionDetails.GameLiftGetPlayerConnectionDetails,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetPlayerConnectionDetails](src/models/xamz-target-get-player-connection-details.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getPlayerConnectionDetails(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetPlayerConnectionDetailsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getPlayerConnectionDetails(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetPlayerConnectionDetailsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listApplicationShaderCaches(request: Operations.ListApplicationShaderCachesRequest, options?: RequestOptions): ApiPromise&lt;ListApplicationShaderCachesOutput, Operations.ListApplicationShaderCachesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the shader caches associated with an Amazon GameLift Streams application. Each shader cache entry includes its status, associated stream groups, and size in bytes. Returns shader caches associated with the specified Amazon GameLift Streams application in all statuses.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listApplicationShaderCaches({ identifier: "some example string" });
  // TODO: Handle 'response' of type ListApplicationShaderCachesOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListApplicationShaderCachesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listApplicationShaderCaches({ identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListApplicationShaderCachesOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identifier</code> | <code>string</code> | An Amazon Resource Name (ARN) or ID that uniquely identifies the application resource. Example ARN: arn:aws:gameliftstreams:us-west-2:111122223333:application/a-9ZY8X7Wv6. Example ID: a-9ZY8X7Wv6. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listApplicationShaderCaches(request)`

- **OnSuccess**: <code>[ListApplicationShaderCachesOutput](src/models/list-application-shader-caches-output.ts)</code>
- **OnError**: throws <code>[Operations.ListApplicationShaderCachesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listApplicationShaderCaches(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListApplicationShaderCachesOutput, Operations.ListApplicationShaderCachesError&gt;</code>, with `result.value` of type <code>[ListApplicationShaderCachesOutput](src/models/list-application-shader-caches-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listContainerGroupDefinitionVersions(request: Operations.ListContainerGroupDefinitionVersionsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListContainerGroupDefinitionVersionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: Container Retrieves all versions of a container group definition. Use the pagination parameters to retrieve results in a set of sequential pages. Request options: Get all versions of a specified container group definition. Specify the container group definition name or ARN value. (If the ARN value has a version number, it's ignored.) Results: If successful, this operation returns the complete properties of a set of container group definition versions that match the request. This operation returns the list of container group definitions in descending version order (latest first). Learn more Manage a container group definition

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listContainerGroupDefinitionVersions({
    xAmzTarget: XAmzTargetListContainerGroupDefinitionVersions.GameLiftListContainerGroupDefinitionVersions,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListContainerGroupDefinitionVersionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listContainerGroupDefinitionVersions({
    xAmzTarget: XAmzTargetListContainerGroupDefinitionVersions.GameLiftListContainerGroupDefinitionVersions,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListContainerGroupDefinitionVersions](src/models/xamz-target-list-container-group-definition-versions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listContainerGroupDefinitionVersions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListContainerGroupDefinitionVersionsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listContainerGroupDefinitionVersions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListContainerGroupDefinitionVersionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listFleetDeployments(request: Operations.ListFleetDeploymentsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListFleetDeploymentsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: Container Retrieves a collection of container fleet deployments in an Amazon Web Services Region. Use the pagination parameters to retrieve results as a set of sequential pages. Request options Get a list of all deployments. Call this operation without specifying a fleet ID. Get a list of all deployments for a fleet. Specify the container fleet ID or ARN value. Results If successful, this operation returns a list of deployments that match the request parameters. A NextToken value is also returned if there are more result pages to retrieve. Deployments are returned starting with the latest.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listFleetDeployments({
    xAmzTarget: XAmzTargetListFleetDeployments.GameLiftListFleetDeployments,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListFleetDeploymentsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listFleetDeployments({ xAmzTarget: XAmzTargetListFleetDeployments.GameLiftListFleetDeployments })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListFleetDeployments](src/models/xamz-target-list-fleet-deployments.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listFleetDeployments(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListFleetDeploymentsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listFleetDeployments(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListFleetDeploymentsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeStreamGroupLocations(request: Operations.RemoveStreamGroupLocationsRequest, options?: RequestOptions): ApiPromise&lt;string, Operations.RemoveStreamGroupLocationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes a set of remote locations from this stream group. To remove a location, the stream group must be in ACTIVE status. When you remove a location, Amazon GameLift Streams releases allocated compute resources in that location. Stream sessions can no longer start from removed locations in a stream group. Amazon GameLift Streams also deletes the content files of all associated applications that were in Amazon GameLift Streams's internal Amazon S3 bucket at this location. You cannot remove the Amazon Web Services Region location where you initially created this stream group, known as the primary location. However, you can set the stream capacity to zero to avoid incurring costs for allocated compute resources in that location.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.removeStreamGroupLocations({
    identifier: "some example string",
    locations: ["some example string"],
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Operations.RemoveStreamGroupLocationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .removeStreamGroupLocations({ identifier: "some example string", locations: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identifier</code> | <code>string</code> | A stream group to remove the specified locations from. This value is an Amazon Resource Name (ARN) or ID that uniquely identifies the stream group resource. Example ARN: arn:aws:gameliftstreams:us-west-2:111122223333:streamgroup/sg-1AB2C3De4. Example ID: sg-1AB2C3De4. |
| <code>locations</code> | <code>string[]</code> | A set of locations to remove this stream group. For example, us-east-1. For a complete list of locations that Amazon GameLift Streams supports, refer to Regions, quotas, and limitations in the Amazon GameLift Streams Developer Guide. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.removeStreamGroupLocations(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Operations.RemoveStreamGroupLocationsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.removeStreamGroupLocations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Operations.RemoveStreamGroupLocationsError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>requestUploadCredentials2(request: Operations.RequestUploadCredentials2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.RequestUploadCredentials2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2 Retrieves a fresh set of credentials for use when uploading a new set of game build files to Amazon GameLift Servers's Amazon S3. This is done as part of the build creation process; see CreateBuild. To request new credentials, specify the build ID as returned with an initial CreateBuild request. If successful, a new set of credentials are returned, along with the S3 storage location associated with the build ID. Learn more Create a Build with Files in S3 All APIs by task

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.requestUploadCredentials2({
    xAmzTarget: XAmzTargetRequestUploadCredentials.GameLiftRequestUploadCredentials,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.RequestUploadCredentials2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .requestUploadCredentials2({
    xAmzTarget: XAmzTargetRequestUploadCredentials.GameLiftRequestUploadCredentials,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRequestUploadCredentials](src/models/xamz-target-request-upload-credentials.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.requestUploadCredentials2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.RequestUploadCredentials2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.requestUploadCredentials2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.RequestUploadCredentials2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>resolveAlias2(request: Operations.ResolveAlias2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ResolveAlias2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Anywhere, Container Attempts to retrieve a fleet ID that is associated with an alias. Specify a unique alias identifier. If the alias has a SIMPLE routing strategy, Amazon GameLift Servers returns a fleet ID. If the alias has a TERMINAL routing strategy, the result is a TerminalRoutingStrategyException. Related actions All APIs by task

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.resolveAlias2({ xAmzTarget: XAmzTargetResolveAlias.GameLiftResolveAlias });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ResolveAlias2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .resolveAlias2({ xAmzTarget: XAmzTargetResolveAlias.GameLiftResolveAlias })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetResolveAlias](src/models/xamz-target-resolve-alias.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.resolveAlias2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ResolveAlias2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.resolveAlias2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ResolveAlias2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>resumeGameServerGroup2(request: Operations.ResumeGameServerGroup2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ResumeGameServerGroup2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2 (FleetIQ) Reinstates activity on a game server group after it has been suspended. A game server group might be suspended by the SuspendGameServerGroup operation, or it might be suspended involuntarily due to a configuration problem. In the second case, you can manually resume activity on the group once the configuration problem has been resolved. Refer to the game server group status and status reason for more information on why group activity is suspended. To resume activity, specify a game server group ARN and the type of activity to be resumed. If successful, a GameServerGroup object is returned showing that the resumed activity is no longer listed in SuspendedActions. Learn more Amazon GameLift Servers FleetIQ Guide

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.resumeGameServerGroup2({
    xAmzTarget: XAmzTargetResumeGameServerGroup.GameLiftResumeGameServerGroup,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ResumeGameServerGroup2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .resumeGameServerGroup2({ xAmzTarget: XAmzTargetResumeGameServerGroup.GameLiftResumeGameServerGroup })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetResumeGameServerGroup](src/models/xamz-target-resume-game-server-group.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.resumeGameServerGroup2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ResumeGameServerGroup2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.resumeGameServerGroup2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ResumeGameServerGroup2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>revokeStreamUrl(request: Operations.RevokeStreamUrlRequest, options?: RequestOptions): ApiPromise&lt;string, Operations.RevokeStreamUrlError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Revokes a stream URL so that it can no longer start new stream sessions. By default, stream sessions that are already running continue until they end on their own. To also end running sessions, set RevocationMode to REVOKE_AND_TERMINATE_SESSIONS. Revoking a stream URL is permanent. The status of the stream URL changes to REVOKED.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.revokeStreamUrl({
    identifier: "some example string",
    streamUrlIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Operations.RevokeStreamUrlError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .revokeStreamUrl({ identifier: "some example string", streamUrlIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identifier</code> | <code>string</code> | An Amazon Resource Name (ARN) or ID that uniquely identifies the stream group resource. Example ARN: arn:aws:gameliftstreams:us-west-2:111122223333:streamgroup/sg-1AB2C3De4. Example ID: sg-1AB2C3De4. This is the stream group that owns the stream URL. |
| <code>streamUrlIdentifier</code> | <code>string</code> | The unique identifier of the stream URL to revoke. Specify a stream URL ID or Amazon Resource Name (ARN). Example ARN: arn:aws:gameliftstreams:us-west-2:111122223333:streamurl/sg-1AB2C3De4/su-1AB2C3De4. Example ID: su-1AB2C3De4. |
| <code>body?</code> | <code>[StreamgroupsStreamurlsRevokeRequest](src/models/streamgroups-streamurls-revoke-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.revokeStreamUrl(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Operations.RevokeStreamUrlError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.revokeStreamUrl(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Operations.RevokeStreamUrlError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>suspendGameServerGroup2(request: Operations.SuspendGameServerGroup2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.SuspendGameServerGroup2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2 (FleetIQ) Temporarily stops activity on a game server group without terminating instances or the game server group. You can restart activity by calling ResumeGameServerGroup. You can suspend the following activity: Instance type replacement - This activity evaluates the current game hosting viability of all Spot instance types that are defined for the game server group. It updates the Auto Scaling group to remove nonviable Spot Instance types, which have a higher chance of game server interruptions. It then balances capacity across the remaining viable Spot Instance types. When this activity is suspended, the Auto Scaling group continues with its current balance, regardless of viability. Instance protection, utilization metrics, and capacity scaling activities continue to be active. To suspend activity, specify a game server group ARN and the type of activity to be suspended. If successful, a GameServerGroup object is returned showing that the activity is listed in SuspendedActions. Learn more Amazon GameLift Servers FleetIQ Guide

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.suspendGameServerGroup2({
    xAmzTarget: XAmzTargetSuspendGameServerGroup.GameLiftSuspendGameServerGroup,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.SuspendGameServerGroup2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .suspendGameServerGroup2({ xAmzTarget: XAmzTargetSuspendGameServerGroup.GameLiftSuspendGameServerGroup })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetSuspendGameServerGroup](src/models/xamz-target-suspend-game-server-group.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.suspendGameServerGroup2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.SuspendGameServerGroup2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.suspendGameServerGroup2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.SuspendGameServerGroup2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>terminateGameSession(request: Operations.TerminateGameSessionRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.TerminateGameSessionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API works with the following fleet types: EC2, Anywhere, Container Ends a game session that's currently in progress. Use this action to terminate any game session that isn't in ERROR status. Terminating a game session is the most efficient way to free up a server process when it's hosting a game session that's in a bad state or not ending properly. You can use this action to terminate a game session that's being hosted on any type of Amazon GameLift Servers fleet compute, including computes for managed EC2, managed container, and Anywhere fleets. The game server must be integrated with Amazon GameLift Servers server SDK 5.x or greater. Request options Request termination for a single game session. Provide the game session ID and the termination mode. There are two potential methods for terminating a game session: Initiate a graceful termination using the normal game session shutdown sequence. With this mode, the Amazon GameLift Servers service prompts the server process that's hosting the game session by calling the server SDK callback method OnProcessTerminate(). The callback implementation is part of the custom game server code. It might involve a variety of actions to grace

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.terminateGameSession({
    xAmzTarget: XAmzTargetTerminateGameSession.GameLiftTerminateGameSession,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.TerminateGameSessionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .terminateGameSession({ xAmzTarget: XAmzTargetTerminateGameSession.GameLiftTerminateGameSession })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetTerminateGameSession](src/models/xamz-target-terminate-game-session.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.terminateGameSession(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.TerminateGameSessionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.terminateGameSession(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.TerminateGameSessionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Streamgroups

> Source: [Streamgroups](src/resources/streamgroups.ts)

<details>
<summary><code>createStreamGroup(request?: Streamgroups.CreateStreamGroupRequest, options?: RequestOptions): ApiPromise&lt;CreateStreamGroupOutput, Streamgroups.CreateStreamGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stream groups manage how Amazon GameLift Streams allocates resources and handles concurrent streams, allowing you to effectively manage capacity and costs. Within a stream group, you specify an application to stream, streaming locations and their capacity, and the stream class you want to use when streaming applications to your end-users. A stream class defines the hardware configuration of the compute resources that Amazon GameLift Streams will use when streaming, such as the CPU, GPU, and memory. Stream capacity represents the number of concurrent streams that can be active at a time. You set stream capacity per location, per stream group. The following capacity settings are available: Always-on capacity: This setting, if non-zero, indicates minimum streaming capacity which is allocated to you and is never released back to the service. You pay for this base level of capacity at all times, whether used or idle. Maximum capacity: This indicates the maximum capacity that the service can allocate for you. Newly created streams may take a few minutes to start. Capacity is released back to the service when idle. You pay for capacity that is allocated to you until it is released. Target

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.streamgroups.createStreamGroup();
  // TODO: Handle 'response' of type CreateStreamGroupOutput
} catch (err) {
  // TODO: Handle 'err' of type Streamgroups.CreateStreamGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.streamgroups.createStreamGroup().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateStreamGroupOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[StreamgroupsRequest](src/models/streamgroups-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.streamgroups.createStreamGroup(request)`

- **OnSuccess**: <code>[CreateStreamGroupOutput](src/models/create-stream-group-output.ts)</code>
- **OnError**: throws <code>[Streamgroups.CreateStreamGroupError](src/resources/streamgroups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.streamgroups.createStreamGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateStreamGroupOutput, Streamgroups.CreateStreamGroupError&gt;</code>, with `result.value` of type <code>[CreateStreamGroupOutput](src/models/create-stream-group-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteStreamGroup(request: Streamgroups.DeleteStreamGroupRequest, options?: RequestOptions): ApiPromise&lt;string, Streamgroups.DeleteStreamGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Permanently deletes all compute resources and information related to a stream group. To delete a stream group, specify the unique stream group identifier. During the deletion process, the stream group's status is DELETING. This operation stops streams in progress and prevents new streams from starting. As a best practice, before deleting the stream group, call ListStreamSessions to check for streams in progress and take action to stop them. When you delete a stream group, any application associations referring to that stream group are automatically removed.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.streamgroups.deleteStreamGroup({ identifier: "some example string" });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Streamgroups.DeleteStreamGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.streamgroups
  .deleteStreamGroup({ identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identifier</code> | <code>string</code> | An Amazon Resource Name (ARN) or ID that uniquely identifies the stream group resource. Example ARN: arn:aws:gameliftstreams:us-west-2:111122223333:streamgroup/sg-1AB2C3De4. Example ID: sg-1AB2C3De4. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.streamgroups.deleteStreamGroup(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Streamgroups.DeleteStreamGroupError](src/resources/streamgroups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.streamgroups.deleteStreamGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Streamgroups.DeleteStreamGroupError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getStreamGroup(request: Streamgroups.GetStreamGroupRequest, options?: RequestOptions): ApiPromise&lt;GetStreamGroupOutput, Streamgroups.GetStreamGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves properties for a Amazon GameLift Streams stream group resource. Specify the ID of the stream group that you want to retrieve. If the operation is successful, it returns properties for the requested stream group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.streamgroups.getStreamGroup({ identifier: "some example string" });
  // TODO: Handle 'response' of type GetStreamGroupOutput
} catch (err) {
  // TODO: Handle 'err' of type Streamgroups.GetStreamGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.streamgroups.getStreamGroup({ identifier: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetStreamGroupOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identifier</code> | <code>string</code> | An Amazon Resource Name (ARN) or ID that uniquely identifies the stream group resource. Example ARN: arn:aws:gameliftstreams:us-west-2:111122223333:streamgroup/sg-1AB2C3De4. Example ID: sg-1AB2C3De4. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.streamgroups.getStreamGroup(request)`

- **OnSuccess**: <code>[GetStreamGroupOutput](src/models/get-stream-group-output.ts)</code>
- **OnError**: throws <code>[Streamgroups.GetStreamGroupError](src/resources/streamgroups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.streamgroups.getStreamGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetStreamGroupOutput, Streamgroups.GetStreamGroupError&gt;</code>, with `result.value` of type <code>[GetStreamGroupOutput](src/models/get-stream-group-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listStreamGroups(request?: Streamgroups.ListStreamGroupsRequest, options?: RequestOptions): ApiPromise&lt;ListStreamGroupsOutput, Streamgroups.ListStreamGroupsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of all Amazon GameLift Streams stream groups that are associated with the Amazon Web Services account in use. This operation returns stream groups in all statuses, in no particular order. You can paginate the results as needed.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.streamgroups.listStreamGroups();
  // TODO: Handle 'response' of type ListStreamGroupsOutput
} catch (err) {
  // TODO: Handle 'err' of type Streamgroups.ListStreamGroupsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.streamgroups.listStreamGroups().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListStreamGroupsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | A token that marks the start of the next set of results. Use this token when you retrieve results as sequential pages. To get the first page of results, omit a token value. To get the remaining pages, provide the token returned with the previous result set. |
| <code>maxResults?</code> | <code>number</code> | The number of results to return. Use this parameter with NextToken to return results in sequential pages. Default value is 25. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.streamgroups.listStreamGroups(request)`

- **OnSuccess**: <code>[ListStreamGroupsOutput](src/models/list-stream-groups-output.ts)</code>
- **OnError**: throws <code>[Streamgroups.ListStreamGroupsError](src/resources/streamgroups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.streamgroups.listStreamGroups(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListStreamGroupsOutput, Streamgroups.ListStreamGroupsError&gt;</code>, with `result.value` of type <code>[ListStreamGroupsOutput](src/models/list-stream-groups-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateStreamGroup(request: Streamgroups.UpdateStreamGroupRequest, options?: RequestOptions): ApiPromise&lt;UpdateStreamGroupOutput, Streamgroups.UpdateStreamGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the configuration settings for an Amazon GameLift Streams stream group resource. To update a stream group, it must be in ACTIVE status. You can change the description, the set of locations, and the requested capacity of a stream group per location. If you want to change the stream class, create a new stream group. Stream capacity represents the number of concurrent streams that can be active at a time. You set stream capacity per location, per stream group. The following capacity settings are available: Always-on capacity: This setting, if non-zero, indicates minimum streaming capacity which is allocated to you and is never released back to the service. You pay for this base level of capacity at all times, whether used or idle. Maximum capacity: This indicates the maximum capacity that the service can allocate for you. Newly created streams may take a few minutes to start. Capacity is released back to the service when idle. You pay for capacity that is allocated to you until it is released. Target-idle capacity: This indicates idle capacity which the service pre-allocates and holds for you in anticipation of future activity. This helps to insulate your users from capacity-a

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.streamgroups.updateStreamGroup({ identifier: "some example string" });
  // TODO: Handle 'response' of type UpdateStreamGroupOutput
} catch (err) {
  // TODO: Handle 'err' of type Streamgroups.UpdateStreamGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.streamgroups
  .updateStreamGroup({ identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateStreamGroupOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identifier</code> | <code>string</code> | An Amazon Resource Name (ARN) or ID that uniquely identifies the stream group resource. Example ARN: arn:aws:gameliftstreams:us-west-2:111122223333:streamgroup/sg-1AB2C3De4. Example ID: sg-1AB2C3De4. |
| <code>body?</code> | <code>[StreamgroupsRequestUpdateStreamGroup](src/models/streamgroups-request-update-stream-group.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.streamgroups.updateStreamGroup(request)`

- **OnSuccess**: <code>[UpdateStreamGroupOutput](src/models/update-stream-group-output.ts)</code>
- **OnError**: throws <code>[Streamgroups.UpdateStreamGroupError](src/resources/streamgroups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.streamgroups.updateStreamGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateStreamGroupOutput, Streamgroups.UpdateStreamGroupError&gt;</code>, with `result.value` of type <code>[UpdateStreamGroupOutput](src/models/update-stream-group-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Streamsessions

> Source: [Streamsessions](src/resources/streamsessions.ts)

<details>
<summary><code>getStreamSession(request: Streamsessions.GetStreamSessionRequest, options?: RequestOptions): ApiPromise&lt;GetStreamSessionOutput, Streamsessions.GetStreamSessionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves properties for a Amazon GameLift Streams stream session resource. Specify the Amazon Resource Name (ARN) of the stream session that you want to retrieve and its stream group ARN. If the operation is successful, it returns properties for the requested resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.streamsessions.getStreamSession({
    identifier: "some example string",
    streamSessionIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type GetStreamSessionOutput
} catch (err) {
  // TODO: Handle 'err' of type Streamsessions.GetStreamSessionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.streamsessions
  .getStreamSession({ identifier: "some example string", streamSessionIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetStreamSessionOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identifier</code> | <code>string</code> | The stream group that runs this stream session. This value is an Amazon Resource Name (ARN) or ID that uniquely identifies the stream group resource. Example ARN: arn:aws:gameliftstreams:us-west-2:111122223333:streamgroup/sg-1AB2C3De4. Example ID: sg-1AB2C3De4. |
| <code>streamSessionIdentifier</code> | <code>string</code> | An Amazon Resource Name (ARN) or ID that uniquely identifies the stream session resource. Example ARN: arn:aws:gameliftstreams:us-west-2:111122223333:streamsession/sg-1AB2C3De4/ABC123def4567. Example ID: ABC123def4567. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.streamsessions.getStreamSession(request)`

- **OnSuccess**: <code>[GetStreamSessionOutput](src/models/get-stream-session-output.ts)</code>
- **OnError**: throws <code>[Streamsessions.GetStreamSessionError](src/resources/streamsessions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.streamsessions.getStreamSession(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetStreamSessionOutput, Streamsessions.GetStreamSessionError&gt;</code>, with `result.value` of type <code>[GetStreamSessionOutput](src/models/get-stream-session-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listStreamSessions(request: Streamsessions.ListStreamSessionsRequest, options?: RequestOptions): ApiPromise&lt;ListStreamSessionsOutput, Streamsessions.ListStreamSessionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of Amazon GameLift Streams stream sessions that a stream group is hosting. To retrieve stream sessions, specify the stream group, and optionally filter by stream session status. You can paginate the results as needed. This operation returns the requested stream sessions in no particular order.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.streamsessions.listStreamSessions({ identifier: "some example string" });
  // TODO: Handle 'response' of type ListStreamSessionsOutput
} catch (err) {
  // TODO: Handle 'err' of type Streamsessions.ListStreamSessionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.streamsessions
  .listStreamSessions({ identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListStreamSessionsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identifier</code> | <code>string</code> | The unique identifier of a Amazon GameLift Streams stream group to retrieve the stream session for. You can use either the stream group ID or the Amazon Resource Name (ARN). |
| <code>status?</code> | <code>[StatusActive](src/models/status-active.ts)</code> | Filter by the stream session status. You can specify one status in each request to retrieve only sessions that are currently in that status. |
| <code>exportFilesStatus?</code> | <code>[ExportFilesStatus](src/models/export-files-status.ts)</code> | Filter by the exported files status. You can specify one status in each request to retrieve only sessions that currently have that exported files status. Exported files can be in one of the following states: SUCCEEDED: The exported files are successfully stored in an S3 bucket. FAILED: The session ended but Amazon GameLift Streams couldn't collect and upload the files to S3. PENDING: Either the stream session is still in progress, or uploading the exported files to the S3 bucket is in progress. |
| <code>nextToken?</code> | <code>string</code> | The token that marks the start of the next set of results. Use this token when you retrieve results as sequential pages. To get the first page of results, omit a token value. To get the remaining pages, provide the token returned with the previous result set. |
| <code>maxResults?</code> | <code>number</code> | The number of results to return. Use this parameter with NextToken to return results in sequential pages. Default value is 25. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.streamsessions.listStreamSessions(request)`

- **OnSuccess**: <code>[ListStreamSessionsOutput](src/models/list-stream-sessions-output.ts)</code>
- **OnError**: throws <code>[Streamsessions.ListStreamSessionsError](src/resources/streamsessions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.streamsessions.listStreamSessions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListStreamSessionsOutput, Streamsessions.ListStreamSessionsError&gt;</code>, with `result.value` of type <code>[ListStreamSessionsOutput](src/models/list-stream-sessions-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listStreamSessionsByAccount(request?: Streamsessions.ListStreamSessionsByAccountRequest, options?: RequestOptions): ApiPromise&lt;ListStreamSessionsByAccountOutput, Streamsessions.ListStreamSessionsByAccountError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of Amazon GameLift Streams stream sessions that this user account has access to. In the returned list of stream sessions, the ExportFilesMetadata property only shows the Status value. To get the OutpurUri and StatusReason values, use GetStreamSession. We don't recommend using this operation to regularly check stream session statuses because it's costly. Instead, to check status updates for a specific stream session, use GetStreamSession.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.streamsessions.listStreamSessionsByAccount();
  // TODO: Handle 'response' of type ListStreamSessionsByAccountOutput
} catch (err) {
  // TODO: Handle 'err' of type Streamsessions.ListStreamSessionsByAccountError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.streamsessions.listStreamSessionsByAccount().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListStreamSessionsByAccountOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>status?</code> | <code>[StatusActive](src/models/status-active.ts)</code> | Filter by the stream session status. You can specify one status in each request to retrieve only sessions that are currently in that status. |
| <code>exportFilesStatus?</code> | <code>[ExportFilesStatus](src/models/export-files-status.ts)</code> | Filter by the exported files status. You can specify one status in each request to retrieve only sessions that currently have that exported files status. |
| <code>nextToken?</code> | <code>string</code> | The token that marks the start of the next set of results. Use this token when you retrieve results as sequential pages. To get the first page of results, omit a token value. To get the remaining pages, provide the token returned with the previous result set. |
| <code>maxResults?</code> | <code>number</code> | The number of results to return. Use this parameter with NextToken to return results in sequential pages. Default value is 25. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.streamsessions.listStreamSessionsByAccount(request)`

- **OnSuccess**: <code>[ListStreamSessionsByAccountOutput](src/models/list-stream-sessions-by-account-output.ts)</code>
- **OnError**: throws <code>[Streamsessions.ListStreamSessionsByAccountError](src/resources/streamsessions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.streamsessions.listStreamSessionsByAccount(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListStreamSessionsByAccountOutput, Streamsessions.ListStreamSessionsByAccountError&gt;</code>, with `result.value` of type <code>[ListStreamSessionsByAccountOutput](src/models/list-stream-sessions-by-account-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startStreamSession(request: Streamsessions.StartStreamSessionRequest, options?: RequestOptions): ApiPromise&lt;StartStreamSessionOutput, Streamsessions.StartStreamSessionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This action initiates a new stream session and outputs connection information that clients can use to access the stream. A stream session refers to an instance of a stream that Amazon GameLift Streams transmits from the server to the end-user. A stream session runs on a compute resource that a stream group has allocated. The start stream session process works as follows: Prerequisites: You must have a stream group in ACTIVE status You must have idle or on-demand capacity in a stream group in the location you want to stream from You must have at least one application associated to the stream group (use AssociateApplications if needed) Start stream request: Your backend server calls StartStreamSession to initiate connection Amazon GameLift Streams creates the stream session resource, assigns an Amazon Resource Name (ARN) value, and begins searching for available stream capacity to run the stream Session transitions to ACTIVATING status Placement completion: If Amazon GameLift Streams is successful in finding capacity for the stream, the stream session status changes to ACTIVE status and StartStreamSession returns stream connection information If Amazon GameLift Streams was not succes

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.streamsessions.startStreamSession({ identifier: "some example string" });
  // TODO: Handle 'response' of type StartStreamSessionOutput
} catch (err) {
  // TODO: Handle 'err' of type Streamsessions.StartStreamSessionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.streamsessions
  .startStreamSession({ identifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartStreamSessionOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identifier</code> | <code>string</code> | The stream group to run this stream session with. This value is an Amazon Resource Name (ARN) or ID that uniquely identifies the stream group resource. Example ARN: arn:aws:gameliftstreams:us-west-2:111122223333:streamgroup/sg-1AB2C3De4. Example ID: sg-1AB2C3De4. |
| <code>body?</code> | <code>[StreamgroupsStreamsessionsRequest](src/models/streamgroups-streamsessions-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.streamsessions.startStreamSession(request)`

- **OnSuccess**: <code>[StartStreamSessionOutput](src/models/start-stream-session-output.ts)</code>
- **OnError**: throws <code>[Streamsessions.StartStreamSessionError](src/resources/streamsessions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.streamsessions.startStreamSession(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartStreamSessionOutput, Streamsessions.StartStreamSessionError&gt;</code>, with `result.value` of type <code>[StartStreamSessionOutput](src/models/start-stream-session-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>terminateStreamSession(request: Streamsessions.TerminateStreamSessionRequest, options?: RequestOptions): ApiPromise&lt;string, Streamsessions.TerminateStreamSessionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Permanently terminates an active stream session. When called, the stream session status changes to TERMINATING. You can terminate a stream session in any status except ACTIVATING. If the stream session is in ACTIVATING status, an exception is thrown.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.streamsessions.terminateStreamSession({
    identifier: "some example string",
    streamSessionIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Streamsessions.TerminateStreamSessionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.streamsessions
  .terminateStreamSession({
    identifier: "some example string",
    streamSessionIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identifier</code> | <code>string</code> | Amazon Resource Name (ARN) or ID that uniquely identifies the stream group resource. Example ARN: arn:aws:gameliftstreams:us-west-2:111122223333:streamgroup/sg-1AB2C3De4. Example ID: sg-1AB2C3De4. The stream group that runs this stream session. |
| <code>streamSessionIdentifier</code> | <code>string</code> | Amazon Resource Name (ARN) or ID that uniquely identifies the stream session resource. Example ARN: arn:aws:gameliftstreams:us-west-2:111122223333:streamsession/sg-1AB2C3De4/ABC123def4567. Example ID: ABC123def4567. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.streamsessions.terminateStreamSession(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Streamsessions.TerminateStreamSessionError](src/resources/streamsessions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.streamsessions.terminateStreamSession(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Streamsessions.TerminateStreamSessionError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Streamurls

> Source: [Streamurls](src/resources/streamurls.ts)

<details>
<summary><code>createStreamUrl(request: Streamurls.CreateStreamUrlRequest, options?: RequestOptions): ApiPromise&lt;CreateStreamUrlOutput, Streamurls.CreateStreamUrlError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a stream URL that grants temporary access to a stream session in a web browser without requiring an Amazon Web Services account or client integration. You can use the stream URL to start a stream session up to the number of times set by UsageLimit, until it expires after UrlExpiresAfterMinutes. Each successful use starts a new stream session. To make the request idempotent, provide a ClientToken.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.streamurls.createStreamUrl({ identifier: "some example string" });
  // TODO: Handle 'response' of type CreateStreamUrlOutput
} catch (err) {
  // TODO: Handle 'err' of type Streamurls.CreateStreamUrlError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.streamurls.createStreamUrl({ identifier: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateStreamUrlOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identifier</code> | <code>string</code> | An Amazon Resource Name (ARN) or ID that uniquely identifies the stream group resource. Example ARN: arn:aws:gameliftstreams:us-west-2:111122223333:streamgroup/sg-1AB2C3De4. Example ID: sg-1AB2C3De4. The stream session runs in this stream group. |
| <code>body?</code> | <code>[StreamgroupsStreamurlsRequest](src/models/streamgroups-streamurls-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.streamurls.createStreamUrl(request)`

- **OnSuccess**: <code>[CreateStreamUrlOutput](src/models/create-stream-url-output.ts)</code>
- **OnError**: throws <code>[Streamurls.CreateStreamUrlError](src/resources/streamurls.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.streamurls.createStreamUrl(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateStreamUrlOutput, Streamurls.CreateStreamUrlError&gt;</code>, with `result.value` of type <code>[CreateStreamUrlOutput](src/models/create-stream-url-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getStreamUrl(request: Streamurls.GetStreamUrlRequest, options?: RequestOptions): ApiPromise&lt;GetStreamUrlOutput, Streamurls.GetStreamUrlError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves properties for a stream URL, including its current status, usage, and the stream sessions started through it. If you delete the stream group or application that backs the stream URL, this operation updates the status of the stream URL to REVOKED.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.streamurls.getStreamUrl({
    identifier: "some example string",
    streamUrlIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type GetStreamUrlOutput
} catch (err) {
  // TODO: Handle 'err' of type Streamurls.GetStreamUrlError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.streamurls
  .getStreamUrl({ identifier: "some example string", streamUrlIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetStreamUrlOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identifier</code> | <code>string</code> | An Amazon Resource Name (ARN) or ID that uniquely identifies the stream group resource. Example ARN: arn:aws:gameliftstreams:us-west-2:111122223333:streamgroup/sg-1AB2C3De4. Example ID: sg-1AB2C3De4. This is the stream group that owns the stream URL. |
| <code>streamUrlIdentifier</code> | <code>string</code> | The unique identifier of the stream URL. Specify a stream URL ID or Amazon Resource Name (ARN). Example ARN: arn:aws:gameliftstreams:us-west-2:111122223333:streamurl/sg-1AB2C3De4/su-1AB2C3De4. Example ID: su-1AB2C3De4. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.streamurls.getStreamUrl(request)`

- **OnSuccess**: <code>[GetStreamUrlOutput](src/models/get-stream-url-output.ts)</code>
- **OnError**: throws <code>[Streamurls.GetStreamUrlError](src/resources/streamurls.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.streamurls.getStreamUrl(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetStreamUrlOutput, Streamurls.GetStreamUrlError&gt;</code>, with `result.value` of type <code>[GetStreamUrlOutput](src/models/get-stream-url-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listStreamUrls(request?: Streamurls.ListStreamUrlsRequest, options?: RequestOptions): ApiPromise&lt;ListStreamUrlsOutput, Streamurls.ListStreamUrlsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of the stream URLs in the current Amazon Web Services Region for your Amazon Web Services account. You can filter the results by status or by stream group. Use the pagination parameters to retrieve results as a set of sequential pages. If you delete the stream group or application that backs a stream URL, this operation updates that stream URL's status to REVOKED.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.streamurls.listStreamUrls();
  // TODO: Handle 'response' of type ListStreamUrlsOutput
} catch (err) {
  // TODO: Handle 'err' of type Streamurls.ListStreamUrlsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.streamurls.listStreamUrls().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListStreamUrlsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>status?</code> | <code>[StatusListStreamUrls](src/models/status-list-stream-urls.ts)</code> | Filters the list to stream URLs with the specified status. ACTIVE: The stream URL is valid and can start stream sessions. EXPIRED: The stream URL has passed its expiration time and can no longer start stream sessions. REVOKED: The stream URL was revoked and can no longer start stream sessions. LIMIT_REACHED: The stream URL has been used the maximum number of times and can no longer start stream sessions. |
| <code>streamGroupIdentifier?</code> | <code>string</code> | Filters the list to stream URLs that belong to the specified stream group. This value is an Amazon Resource Name (ARN) or ID that uniquely identifies the stream group resource. Example ARN: arn:aws:gameliftstreams:us-west-2:111122223333:streamgroup/sg-1AB2C3De4. Example ID: sg-1AB2C3De4. |
| <code>nextToken?</code> | <code>string</code> | The token that marks the start of the next set of results. Use this token when you retrieve results as sequential pages. To get the first page of results, omit a token value. To get the remaining pages, provide the token returned with the previous result set. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return per page. Valid values are 1-100. The default is 25. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.streamurls.listStreamUrls(request)`

- **OnSuccess**: <code>[ListStreamUrlsOutput](src/models/list-stream-urls-output.ts)</code>
- **OnError**: throws <code>[Streamurls.ListStreamUrlsError](src/resources/streamurls.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.streamurls.listStreamUrls(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListStreamUrlsOutput, Streamurls.ListStreamUrlsError&gt;</code>, with `result.value` of type <code>[ListStreamUrlsOutput](src/models/list-stream-urls-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGameliftError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

