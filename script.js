/* ==========================================================================
   Vinil Reddy Yeruva — Interactive Architecture Portfolio Controller v2
   Reference Architecture + 4 Live ITOM Workbenches + Command Search + ATS
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Reference Architecture Node Specifications (12 Nodes)
     ------------------------------------------------------------------------ */
  const ARCH_NODES = {
    'aws-eks': {
      layer: 'LAYER 01 // CLOUD & KUBERNETES ESTATE',
      title: 'AWS & EKS Cloud Visibility Architecture',
      summary:
        'Enterprise cloud inventory and container workload discovery engineered for ephemeral AWS and Amazon EKS environments, with hardened authentication and accurate CMDB reconciliation.',
      patterns: [
        'Troubleshoot and resolve AWS Service Graph Connector inventory and discovery failures end-to-end.',
        'Deploy and harden Kubernetes Visibility Agent (KVA) on Amazon EKS—resolving RBAC scope, API access, and pod/workload-to-node mapping issues.',
        'Diagnose and remediate OAuth 2.0 / OIDC authentication and token lifecycle failures for secure cloud/K8s ingestion.',
        'Configure AWS SNS real-time event capture and custom S3 bucket discovery patterns.'
      ],
      stack: ['AWS SGC', 'Amazon EKS', 'KVA', 'OAuth / OIDC', 'RBAC', 'AWS SNS', 'Custom S3 Patterns', 'IRE'],
      proof:
        'Operationalized AWS cloud discovery, SNS event ingestion, S3 custom patterns (Synchrony Financial) and enterprise AWS SGC / EKS KVA troubleshooting across U.S. enterprise environments.'
    },
    'azure-vmware': {
      layer: 'LAYER 01 // MULTI-CLOUD & VIRTUALIZATION',
      title: 'Azure, VMware vCenter & PCF Discovery',
      summary:
        'Multi-cloud and private-cloud infrastructure discovery spanning Microsoft Azure, VMware vCenter clusters, and Pivotal Cloud Foundry (PCF) with near-real-time event synchronization.',
      patterns: [
        'Delivered Tag-Based Discovery and Service Mapping across Microsoft Azure cloud subscriptions.',
        'Configured VMware vCenter Event Collector to capture VM lifecycle changes in near real time.',
        'Partnered with ServiceNow engineering teams to implement Pivotal Cloud Foundry (PCF) Discovery.',
        'Integrated Azure Monitor alerts directly into Event Management bound to discovered cloud CIs.'
      ],
      stack: ['Microsoft Azure', 'Tag-Based Discovery', 'VMware vCenter', 'vCenter Events', 'PCF', 'Azure Monitor'],
      proof:
        'Migrated multi-cloud & virtualized discovery at Synchrony Financial (AWS, Azure, VMware, PCF) and integrated Azure Monitor & tag-based mapping across AKT and NYISO.'
    },
    'grid-onprem': {
      layer: 'LAYER 01 // CRITICAL INFRASTRUCTURE & CUSTOM CIs',
      title: 'Power-Utilities Domain & Hybrid On-Prem Discovery',
      summary:
        'Custom pattern and classifier engineering for specialized enterprise network, wireless, and utility-sector configuration items beyond out-of-the-box ServiceNow discovery coverage.',
      patterns: [
        'Designed custom Discovery Patterns and Classifiers for power-utilities domain CIs using Regex, SNMP, SSH, WMI, and REST/SOAP.',
        'Extended OOTB Discovery with custom Patterns to identify and map Wireless Access Points (WAPs).',
        'Built custom network CI probes and classifiers across complex segmented data centers.',
        'Authored pre-processing scripts to normalize hardware/software payloads prior to IRE execution.'
      ],
      stack: ['Pattern Designer', 'SNMP', 'SSH', 'WMI', 'REST / SOAP', 'Regex', 'Pre-Processing Scripts', 'WAP Patterns'],
      proof:
        'Engineered utility-domain custom Discovery patterns at NYISO (11,000+ circuit-mile transmission grid) and custom WAP patterns at both AKT and Graphic Packaging International.'
    },
    'mid-cyberark': {
      layer: 'LAYER 02 // COLLECTION & ZERO-SPRAWL AUTH',
      title: 'HA MID Server Clusters & CyberArk External Vault',
      summary:
        'High-availability MID Server architecture paired with external enterprise credential vaulting so discovery operates securely across segmented networks with zero local password sprawl.',
      patterns: [
        'Architected and deployed clustered MID Server topologies supporting simultaneous traditional and multi-cloud discovery.',
        'Integrated CyberArk as an external ServiceNow credential store to enforce enterprise PAM compliance.',
        'Diagnosed MID Server connectivity, firewall segmentation, memory tuning, and pattern execution bottlenecks.',
        'Maintained structured SOPs, runbooks, and multi-instance promotion controls (Dev/QA/Test/Prod).'
      ],
      stack: ['MID Server Clusters', 'CyberArk PAM', 'Credential Affinity', 'Network Segmentation', 'Update Sets'],
      proof:
        'Implemented CyberArk external credential vaulting at Graphic Packaging International (GPI) and HA MID Server clustering across Synchrony Financial and NYISO.'
    },
    'sgc-etl': {
      layer: 'LAYER 02 // FEDERATED INGESTION & ETL',
      title: 'Service Graph Connectors & Flexera IntegrationHub ETL',
      summary:
        'Federating authoritative third-party endpoint, network, and asset platforms into the CMDB via IntegrationHub ETL and certified Service Graph Connectors without creating duplicate CIs.',
      patterns: [
        'Led ServiceNow–Flexera integration as an efficient enterprise alternative to native agentless Discovery.',
        'Implemented Service Graph Connectors for Microsoft Intune, Infoblox, Cisco Meraki, Cisco Intersight, and SCCM.',
        'Built IntegrationHub ETL mappings, REST API integrations, and server-side JavaScript transforms for SolarWinds and PRTG.',
        'Aligned data source precedence and reconciliation rules to preserve a single source of truth per attribute.'
      ],
      stack: ['Service Graph Connectors', 'IntegrationHub ETL', 'Flexera', 'Intune', 'Infoblox', 'Meraki', 'Intersight', 'SCCM'],
      proof:
        'Architected multi-connector CMDB federation and Flexera integration at AKT, normalizing third-party enterprise inventories directly through ServiceNow IRE.'
    },
    'acc-cim': {
      layer: 'LAYER 02 // NEXT-GEN ITOM CAPABILITIES',
      title: 'Agent Client Collector (ACC) & Certificate Inventory (CIM)',
      summary:
        'Modernizing enterprise visibility with agent-based telemetry for hard-to-reach assets alongside automated TLS/SSL certificate lifecycle discovery to eliminate outage risk.',
      patterns: [
        'Assessed and implemented Agent Client Collector (ACC) for continuous host visibility and monitoring.',
        'Operationalized Certificate Inventory Management (CIM) to discover, track, and govern expiring certificates.',
        'Aligned ITAM data feeds and Data Policies with discovered hardware and software models.',
        'Evaluated platform release capabilities continuously to retire legacy point scripts.'
      ],
      stack: ['Agent Client Collector (ACC)', 'Certificate Inventory (CIM)', 'ITAM', 'Data Policies', 'Platform Upgrades'],
      proof:
        'Assessed and operationalized ACC, CIM, and Health Log Analytics (HLA) as part of enterprise ITOM modernization at NYISO.'
    },
    'ire-csdm': {
      layer: 'LAYER 03 // DATA FOUNDATION & CSDM',
      title: 'IRE Governance & Common Service Data Model (CSDM)',
      summary:
        'Structuring CI class hierarchies, relationships, and multi-source reconciliation rules around CSDM so infrastructure data directly powers ITSM Change, Incident, and Business Service impact.',
      patterns: [
        'Drove enterprise migration to Common Service Data Model (CSDM 2.0+) across consolidated M&A infrastructure.',
        'Designed CI class modeling, identification rules, reconciliation precedence, and cross-business-unit access controls.',
        'Partnered with CI Owners and Configuration Operations Managers on Data Certification and recurring audits.',
        'Eliminated duplicate CIs and relationship drift between Discovery, Service Graph Connectors, and manual feeds.'
      ],
      stack: ['CSDM', 'CMDB IRE', 'CI Class Manager', 'Data Certification', 'CMDB Workspace', 'ITSM Alignment'],
      proof:
        'Led CSDM 2.0 migration for merged GPI & DuPont infrastructure (NTT DATA Start Award) and serves as CMDB/CSDM architecture authority at NYISO and AKT.'
    },
    'stale-ci': {
      layer: 'LAYER 03 // SELF-HEALING CMDB OPERATIONS',
      title: 'Automated Stale CI Remediation Pipeline',
      summary:
        'Closed-loop CMDB hygiene automation that continuously detects obsolete or orphaned configuration items via CMDB Health KPIs and retires them systematically without manual backlog.',
      patterns: [
        'Automated Stale CI Remediation using scheduled jobs tied directly to CMDB Health Completeness/Correctness KPIs.',
        'Engineered scripted remediation actions and Flow Designer workflows to validate and auto-remove obsolete CIs.',
        'Paired automated retirement with CMDB Health Dashboards and Data Certification tasks for CI Owners.',
        'Established recurring business-value reviews focused on CMDB initiatives with highest operational ROI.'
      ],
      stack: ['CMDB Health KPIs', 'Flow Designer', 'Scheduled Jobs', 'Server-Side JavaScript', 'Data Certification'],
      proof:
        'Designed and deployed automated Stale CI Remediation at NYISO to keep high-criticality infrastructure CMDB data accurate and audit-ready.'
    },
    'ucmdb-migration': {
      layer: 'LAYER 03 // LEGACY CMDB MODERNIZATION',
      title: 'HP uCMDB Coexistence & ServiceNow Cutover',
      summary:
        'Sixteen years spanning both HP uCMDB and ServiceNow gives rare end-to-end command of enterprise CMDB migrations—from coexistence bridges to complete decommission.',
      patterns: [
        'Migrated full traditional and multi-cloud CI discovery pipelines from HP uCMDB into ServiceNow Discovery.',
        'Architected bidirectional HP uCMDB ↔ ServiceNow integration using JDBC connection methods during transition.',
        'Administered HP uCMDB 8.x/9.x, Probe Gateways, HP BSM, HP SiteScope, and Python/Jython discovery automation.',
        'Validated discovery parity, aging rules, and topology views across client infrastructure teams prior to cutover.'
      ],
      stack: ['HP uCMDB', 'ServiceNow Discovery', 'JDBC Integration', 'HP BSM / SiteScope', 'Python / Jython'],
      proof:
        'Executed full HP uCMDB-to-ServiceNow migration at Synchrony Financial, JDBC integration at Axis Capital, and enterprise uCMDB administration at Novartis, Vodafone, and GE Capital.'
    },
    'service-mapping': {
      layer: 'LAYER 04 // BUSINESS SERVICE TOPOLOGY',
      title: 'Hybrid Pattern-Based & Tag-Based Service Mapping',
      summary:
        'Mapping end-to-end application service topologies across 40+ business-critical applications by combining precision top-down patterns with scalable cloud tag-based mapping.',
      patterns: [
        'Delivered Pattern-Based (top-down) Service Mapping for mission-critical on-prem and legacy applications.',
        'Implemented Tag-Based Service Mapping across Azure and hybrid cloud estates for real-time dynamic dependencies.',
        'Enabled Dependency Views so Incident and Change teams visualize upstream/downstream blast radius instantly.',
        'Collaborated with application owners and infrastructure SMEs to validate entry points and process classifiers.'
      ],
      stack: ['Pattern-Based SM', 'Tag-Based SM', 'Dependency Views', 'Entry Points', 'Cloud Tag Governance'],
      proof:
        'Built 20+ Business-Critical Application service maps at AKT, 20 BCA service maps at GPI, plus critical service mapping across Synchrony Financial and NYISO.'
    },
    'event-aiops': {
      layer: 'LAYER 04 // AIOPS & ALERT CORRELATION',
      title: 'Event Management & Health Log Analytics (HLA)',
      summary:
        'Consolidating fragmented monitoring noise from network, server, APM, and cloud tools into correlated, CI-bound operational alerts that accelerate root-cause analysis.',
      patterns: [
        'Integrated SolarWinds, PRTG, Zabbix, AppDynamics, and Azure Monitor via SNMP Trap, Syslog, and REST connectors.',
        'Authored Event Rules, Transform rules, and Alert Correlation rules mapped directly to CMDB CI relationships.',
        'Migrated legacy third-party Event Management business rules into ServiceNow Event Management.',
        'Assessed and enabled Health Log Analytics (HLA) for proactive anomaly detection alongside Event Dashboards.'
      ],
      stack: ['Event Management', 'HLA', 'SolarWinds', 'PRTG', 'Zabbix', 'AppDynamics', 'Azure Monitor', 'SNMP / Syslog / REST'],
      proof:
        'Architected enterprise Event Management integrations across NYISO, AKT, and Graphic Packaging International.'
    },
    'pa-itsm': {
      layer: 'LAYER 04 // EXECUTIVE ANALYTICS & ITSM VALUE',
      title: 'Performance Analytics, CMDB Workspace & ITSM Alignment',
      summary:
        'Translating infrastructure telemetry into executive-ready KPIs and seamless operational alignment across Incident, Problem, Change, and Service Request workflows.',
      patterns: [
        'Developed Performance Analytics (PA) dashboards tracking CMDB Health, discovery coverage, and remediation velocity.',
        'Enabled operations teams on CMDB Workspace, Discovery Status, and Event Management troubleshooting dashboards.',
        'Aligned CMDB/CSDM data foundations directly with ITSM Incident, Problem, Change, and Service Request processes.',
        'Led stakeholder workshops and user enablement sessions to drive sustained enterprise adoption.'
      ],
      stack: ['Performance Analytics', 'CMDB Workspace', 'ITSM Alignment', 'Discovery Status', 'Stakeholder Enablement'],
      proof:
        'Delivered Performance Analytics reporting, CMDB Workspace enablement, and ITSM-ITOM alignment governance at NYISO and AKT.'
    }
  };

  /* ------------------------------------------------------------------------
     2. BUILD 01 — CMDB IRE Multi-Source Reconciliation Data
     ------------------------------------------------------------------------ */
  const IRE_FEEDS = [
    {
      id: 'ServiceNow',
      label: 'ServiceNow Discovery',
      attrs: {
        name: 'grid-app-prod-04',
        serial_number: 'VMW-4219-88AF',
        ip_address: '10.42.18.24',
        os_version: 'RHEL 8.10 (Kernel 4.18)',
        software_packages: '142 (SSH Probe)',
        cloud_object_id: 'null',
        owned_by: 'Grid Ops Platform Team'
      }
    },
    {
      id: 'SG-AWS',
      label: 'AWS Service Graph Connector',
      attrs: {
        name: 'grid-app-prod-04.us-east-1',
        serial_number: 'VMW-4219-88AF',
        ip_address: '10.42.18.24',
        os_version: 'RHEL 8.10',
        software_packages: 'null',
        cloud_object_id: 'i-0a9f82b1c44e77d01',
        owned_by: 'Cloud Infrastructure'
      }
    },
    {
      id: 'Flexera',
      label: 'Flexera IntegrationHub ETL',
      attrs: {
        name: 'GRID-APP-PROD-04',
        serial_number: 'VMW-4219-88AF',
        ip_address: '10.42.18.24',
        os_version: 'Red Hat Enterprise Linux 8.10',
        software_packages: '168 Normalized ITAM Models',
        cloud_object_id: 'i-0a9f82b1c44e77d01',
        owned_by: 'ITAM Software Governance'
      }
    },
    {
      id: 'SG-Intune',
      label: 'Intune / SCCM Connector',
      attrs: {
        name: 'grid-app-prod-04',
        serial_number: 'VMW-4219-88AF',
        ip_address: '10.42.18.99 (Cached)',
        os_version: 'RHEL 8.9 (Stale)',
        software_packages: '139 (Agent)',
        cloud_object_id: 'null',
        owned_by: 'Endpoint Ops'
      }
    }
  ];

  const IRE_PROFILES = {
    'discovery-first': {
      priorities: { ServiceNow: 100, Flexera: 200, 'SG-AWS': 300, 'SG-Intune': 400 },
      rules: {
        serial_number: { winner: 'ServiceNow', rule: 'Identifier Match (Priority 100)' },
        ip_address: { winner: 'ServiceNow', rule: 'Live SSH/ARP Precedence' },
        os_version: { winner: 'ServiceNow', rule: 'Discovery Kernel Authority' },
        software_packages: { winner: 'Flexera', rule: 'Attribute Override: Software → Flexera' },
        cloud_object_id: { winner: 'SG-AWS', rule: 'Cloud Metadata Exclusive Rule' },
        owned_by: { winner: 'ServiceNow', rule: 'CSDM Support Group Governance' }
      }
    },
    'flexera-hybrid': {
      priorities: { Flexera: 100, 'SG-AWS': 200, ServiceNow: 300, 'SG-Intune': 400 },
      rules: {
        serial_number: { winner: 'Flexera', rule: 'Flexera ETL Primary Key Match' },
        ip_address: { winner: 'ServiceNow', rule: 'Network Attribute Override' },
        os_version: { winner: 'Flexera', rule: 'Flexera Normalized OS Model' },
        software_packages: { winner: 'Flexera', rule: 'Flexera Authoritative ITAM Catalog' },
        cloud_object_id: { winner: 'SG-AWS', rule: 'AWS SGC Object ID Authority' },
        owned_by: { winner: 'Flexera', rule: 'Enterprise Asset Owner Sync' }
      }
    },
    'cloud-first': {
      priorities: { 'SG-AWS': 100, ServiceNow: 200, Flexera: 300, 'SG-Intune': 400 },
      rules: {
        serial_number: { winner: 'SG-AWS', rule: 'Cloud Instance + Serial Composite' },
        ip_address: { winner: 'SG-AWS', rule: 'AWS VPC ENI Real-Time State' },
        os_version: { winner: 'ServiceNow', rule: 'Deep OS Kernel Discovery Override' },
        software_packages: { winner: 'Flexera', rule: 'ITAM Software Attribute Rule' },
        cloud_object_id: { winner: 'SG-AWS', rule: 'AWS Account/ARN Primary Key' },
        owned_by: { winner: 'SG-AWS', rule: 'Cloud Mandatory Owner Tag' }
      }
    }
  };

  /* ------------------------------------------------------------------------
     3. BUILD 02 — Automated Stale CI Remediation Data
     ------------------------------------------------------------------------ */
  const INITIAL_ESTATE = [
    { name: 'nyiso-scada-gw-01', cls: 'cmdb_ci_grid_gateway', days: 4, certified: true, state: 'Operational', action: 'Verified Active' },
    { name: 'eks-worker-ephemeral-89a', cls: 'cmdb_ci_vm_instance', days: 74, certified: false, state: 'Stale', action: 'Pending Scan' },
    { name: 'substation-standby-rtu-09', cls: 'cmdb_ci_utility_device', days: 82, certified: true, state: 'Stale', action: 'Pending Scan' },
    { name: 'legacy-wap-bldg3-22', cls: 'cmdb_ci_wap_network', days: 68, certified: false, state: 'Stale', action: 'Pending Scan' },
    { name: 'aws-dev-sandbox-014', cls: 'cmdb_ci_ec2_instance', days: 44, certified: false, state: 'Stale', action: 'Pending Scan' },
    { name: 'fin-db-replica-02', cls: 'cmdb_ci_db_ora_instance', days: 96, certified: false, state: 'Stale', action: 'Pending Scan' }
  ];

  /* ------------------------------------------------------------------------
     4. BUILD 03 — AWS SGC & EKS (KVA) Diagnostic Console Data
     ------------------------------------------------------------------------ */
  const CLOUD_DIAGS = {
    'oidc-401': {
      logTag: 'MID_AGENT_OAUTH_ERROR.LOG',
      log: `[ERROR] [SG-AWS / EKS-KVA] HTTP 401 Unauthorized — OIDC token rejected by STS / K8s API
  issuer: https://oidc.eks.us-east-1.amazonaws.com/id/EXAMPLED539D4633E53DE1B716D3041E
  error:  InvalidIdentityToken: Token audience mismatch or expired JWT (exp < now)
  impact: Cloud inventory & EKS workload ingestion halted for 14 clusters`,
      cause:
        'OIDC provider trust policy lacked the ServiceNow client audience claim, and the MID Server OAuth refresh token failed silently after IAM key rotation—preventing valid bearer tokens from reaching AWS STS and EKS APIs.',
      verify:
        'OAuth token exchange returns HTTP 200 with rotated JWT; SG-AWS Robust Transform and KVA heartbeat resume zero-error CMDB ingestion.',
      codeTitle: 'OAUTH_OIDC_PREFLIGHT_CHECK.JS',
      code: `// Sanitized ServiceNow OAuth/OIDC Token Diagnostic Pattern
var oauthClient = new sn_auth.GlideOAuthClient();
var params = { grant_type: 'client_credentials', scope: 'eks.read aws.inventory' };
var tokenResp = oauthClient.requestToken('AWS_EKS_OIDC_Profile', JSON.stringify(params));
var token = tokenResp.getToken();

if (!token || !token.getAccessToken()) {
  gs.error('[ITOM-Auth] OIDC token failure: ' + tokenResp.getErrorMessage());
  // Trigger alert to Platform Ops before discovery schedule fails silently
} else {
  gs.info('[ITOM-Auth] OIDC verified. Expires in: ' + token.getExpiresIn() + 's');
}`
    },
    'eks-rbac': {
      logTag: 'KVA_INFORMER_RBAC_403.LOG',
      log: `[WARN] [k8s-visibility-agent] watch failed: deployments.apps is forbidden:
  User "system:serviceaccount:servicenow:kva-sa" cannot list resource "deployments"
  in API group "apps" at the cluster scope (HTTP 403 Forbidden)
  impact: cmdb_ci_kubernetes_deployment & pod-to-service relationships missing`,
      cause:
        'The Kubernetes Visibility Agent (KVA) ServiceAccount was bound only to namespace-level read privileges, blocking cluster-wide discovery of nodes, deployments, statefulsets, and ingress resources in Amazon EKS.',
      verify:
        'kubectl auth can-i list deployments.apps --as=system:serviceaccount:servicenow:kva-sa returns "yes"; EKS workload CIs populate under CSDM.',
      codeTitle: 'KVA_LEAST_PRIVILEGE_CLUSTERROLE.YAML',
      code: `apiVersion: rbac.authorization.k8s.io/v1
kind: ClusterRole
metadata:
  name: servicenow-kva-readonly
rules:
  - apiGroups: [""]
    resources: ["nodes", "namespaces", "pods", "services", "endpoints"]
    verbs: ["get", "list", "watch"]
  - apiGroups: ["apps"]
    resources: ["deployments", "daemonsets", "replicasets", "statefulsets"]
    verbs: ["get", "list", "watch"]
  - apiGroups: ["networking.k8s.io"]
    resources: ["ingresses"]
    verbs: ["get", "list", "watch"]`
    },
    'aws-sgc-ire': {
      logTag: 'SG_AWS_IRE_DUPLICATE_WARN.LOG',
      log: `[ERROR] [CMDB IRE] MULTIPLE_DEPENDENCIES / DUPLICATE_PAYLOAD_RECORDS
  source: SG-AWS (cmdb_ci_vm_instance)
  reason: Hostname mismatch between native Discovery ("prod-app04") & AWS SGC ("ip-10-42-18-24.ec2.internal")
  impact: Duplicate EC2 CI shells created without relationship binding`,
      cause:
        'AWS Service Graph Connector sent private DNS names while native Discovery captured OS short hostnames, and missing pre-processing normalization prevented IRE from matching on AWS object_id + BIOS serial.',
      verify:
        'IRE matches existing sys_id via normalized object_id + serial_number; duplicate EC2 count drops to zero on subsequent SGC runs.',
      codeTitle: 'SG_AWS_PREPROCESSING_NORMALIZER.JS',
      code: `// Sanitized IntegrationHub ETL / Pre-Processing Normalization Script
(function normalizeAwsPayload(payload) {
  var items = payload.items || [];
  items.forEach(function(item) {
    if (item.className === 'cmdb_ci_vm_instance' && item.values) {
      // Strip EC2 regional suffix and enforce lowercase canonical name
      if (item.values.name) {
        item.values.name = item.values.name.split('.')[0].toLowerCase().trim();
      }
      // Guarantee AWS instance object_id is preserved as primary IRE key
      if (!item.values.object_id && item.values.correlation_id) {
        item.values.object_id = item.values.correlation_id;
      }
    }
  });
  return payload;
})(inputPayload);`
    },
    'pod-node-map': {
      logTag: 'EKS_WORKLOAD_RELATIONSHIP_DRIFT.LOG',
      log: `[WARN] [CMDB Topology] Orphaned Kubernetes Workload CIs detected: 128 pods
  cause:  providerID ("aws:///us-east-1a/i-0a9f82b1c44e77d01") not linked to cmdb_ci_vm_instance
  impact: Tag-Based Service Map breaks between EKS Service and underlying AWS EC2 Node`,
      cause:
        'EKS node providerID strings included availability-zone prefixes that did not match the raw EC2 instance ID stored by AWS SGC, breaking Runs-on::Runs relationships.',
      verify:
        'ProviderID parser extracts clean i-* instance ID, restoring full Pod → K8s Node → AWS EC2 → Application Service Dependency Views.',
      codeTitle: 'EKS_PROVIDER_ID_MAPPER.JS',
      code: `// Extract canonical AWS Instance ID from Kubernetes Node providerID
function extractEc2InstanceId(providerId) {
  if (!providerId) return '';
  var match = String(providerId).match(/(i-[a-f0-9]{8,17})$/i);
  return match ? match[1].toLowerCase() : '';
}
// Example: "aws:///us-east-1a/i-0a9f82b1c44e77d01" -> "i-0a9f82b1c44e77d01"`
    }
  };

  /* ------------------------------------------------------------------------
     5. BUILD 04 — Service Mapping & AIOps Event Correlation Scenarios
     ------------------------------------------------------------------------ */
  const AIOPS_FAULTS = {
    healthy: {
      severity: 'OPERATIONAL',
      sevClass: 'status-tag-ok',
      raw: '0',
      alerts: '0',
      reduction: '—',
      rootNodes: [],
      impactNodes: [],
      alertEdges: [],
      root: 'All Business Service CIs operating within normal SLA bounds.',
      impact: 'No active service degradation detected across hybrid cloud & on-prem dependencies.',
      itsm: 'Connectors active: SolarWinds, PRTG, Zabbix, AppDynamics, Azure Monitor.'
    },
    solarwinds: {
      severity: 'P1 // CORRELATED ALERT',
      sevClass: 'status-tag-crit',
      raw: '19',
      alerts: '1',
      reduction: '94.7%',
      rootNodes: ['mnode-net'],
      impactNodes: ['mnode-app', 'mnode-lb', 'mnode-svc'],
      alertEdges: ['edge-app-net', 'edge-lb-app', 'edge-svc-lb'],
      root: 'Core Switch & WAPs (SNMP Trap + Syslog from SolarWinds) — Primary Root Cause via CMDB Dependency Correlation.',
      impact: 'Grid Middleware Cluster degraded → Grid Dispatch Application Service at P1 availability risk.',
      itsm: 'Auto-created INC0049102 (P1) assigned to Network Engineering with Change Collision flag on CHG0012844.'
    },
    appdynamics: {
      severity: 'P1 // DATABASE LOCK',
      sevClass: 'status-tag-crit',
      raw: '27',
      alerts: '1',
      reduction: '96.3%',
      rootNodes: ['mnode-db'],
      impactNodes: ['mnode-eks', 'mnode-app', 'mnode-lb', 'mnode-svc'],
      alertEdges: ['edge-eks-db', 'edge-app-db', 'edge-lb-eks', 'edge-lb-app', 'edge-svc-lb'],
      root: 'Production Database Cluster (AppDynamics REST Event) — 26 downstream timeout alerts automatically bound as secondary.',
      impact: 'Both EKS Cloud Tier and Core Grid Middleware blocked → Full Business Service impact.',
      itsm: 'Auto-created P1 Incident routed to DBA On-Call with complete Dependency View attached.'
    },
    azure: {
      severity: 'P2 // CLOUD DEGRADATION',
      sevClass: 'status-tag-warn',
      raw: '14',
      alerts: '1',
      reduction: '92.9%',
      rootNodes: ['mnode-eks'],
      impactNodes: ['mnode-lb', 'mnode-svc'],
      alertEdges: ['edge-lb-eks', 'edge-svc-lb'],
      root: 'Amazon EKS / Azure K8s Tier (Azure Monitor REST Connector) — Node memory pressure & pod evictions.',
      impact: 'Partial degradation on cloud microservices; Legacy Core Grid Middleware remains healthy.',
      itsm: 'Auto-created P2 Incident routed to Cloud Platform SRE; HLA anomaly correlated with recent deployment.'
    },
    prtg: {
      severity: 'P2 // EDGE LATENCY',
      sevClass: 'status-tag-warn',
      raw: '11',
      alerts: '1',
      reduction: '90.9%',
      rootNodes: ['mnode-net'],
      impactNodes: ['mnode-app'],
      alertEdges: ['edge-app-net'],
      root: 'Wireless Access Point & Edge Segment (PRTG Webhook + Custom WAP Pattern CI Match).',
      impact: 'Localized edge latency affecting Core Middleware field clients; Ingress & DB healthy.',
      itsm: 'Auto-created P2 Incident enriched with custom WAP CI location, owner, and SNMP diagnostics.'
    }
  };

  /* ------------------------------------------------------------------------
     6. Detailed Case Study Modal Briefs (6 Engagements)
     ------------------------------------------------------------------------ */
  const CASE_STUDIES = {
    nyiso: {
      eyebrow: 'CASE STUDY 01 // CRITICAL POWER GRID ITOM',
      title: 'Autonomous CMDB Governance & Grid-Domain ITOM Architecture',
      org: 'New York Independent System Operator (NYISO) — June 2024 to Present',
      challenge:
        'NYISO operates the high-voltage electric transmission grid spanning 11,000+ circuit-miles and hundreds of generating units across New York State. Maintaining accurate real-time CMDB visibility across specialized power-utilities CIs, diverse monitoring platforms, and strict operational reliability standards requires zero configuration drift and seamless ITSM/ITOM alignment.',
      solution: [
        'Lead enterprise ServiceNow ITOM architecture across Horizontal & Top-Down Discovery, Event Management (SNMP Trap, Syslog, REST), and Pattern/Tag-Based Service Mapping.',
        'Designed and implemented custom Discovery patterns and classifiers tailored for power-utilities domain-specific CIs using Regex, SNMP, SSH, WMI, and REST/SOAP.',
        'Built an Automated Stale CI Remediation pipeline combining CMDB Health KPIs, scheduled jobs, scripted remediation actions, and Flow Designer workflows.',
        'Led cross-functional integration discussions across Cloud, Network, Server, and Application teams with SolarWinds, PRTG, Zabbix, AppDynamics, and Azure Monitor aligned to CMDB relationships.',
        'Evaluated and operationalized emerging capabilities—Agent Client Collector (ACC), Health Log Analytics (HLA), Certificate Inventory Management (CIM), and Service Graph Connectors—while enabling teams on CMDB Workspace and Performance Analytics.'
      ],
      impact:
        'Delivered continuously audited, self-healing CMDB foundations, unified multi-vendor monitoring correlation, and executive visibility into CMDB business value across mission-critical grid IT operations.',
      stack: [
        'ServiceNow Discovery', 'Custom Utility Patterns', 'Event Management', 'Service Mapping',
        'Flow Designer', 'ACC', 'HLA', 'CIM', 'SolarWinds', 'PRTG', 'Zabbix', 'AppDynamics', 'Azure Monitor', 'Performance Analytics'
      ]
    },
    akt: {
      eyebrow: 'CASE STUDY 02 // ENTERPRISE CMDB FEDERATION',
      title: 'Multi-Source Service Graph Federation & Flexera Alternative Discovery',
      org: 'Advanced Knowledge Tech LLC (AKT) — March 2021 to June 2024',
      challenge:
        'Enterprise clients struggled with fragmented asset inventories across endpoint managers, network controllers, cloud platforms, and monitoring tools, causing inconsistent CMDB records and incomplete visibility into business-critical application dependencies.',
      solution: [
        'Served as Principal ITOM & CMDB SME overseeing CI class modeling, access design, governance frameworks, and platform architecture reviews across business units.',
        'Implemented certified Service Graph Connectors—Microsoft Intune, Infoblox, Cisco Meraki, and Cisco Intersight—to feed normalized, IRE-validated third-party data into the CMDB.',
        'Led the ServiceNow–Flexera integration project as an efficient alternative to native Discovery, alongside IntegrationHub ETL, REST API, and server-side JavaScript integrations for SCCM, PRTG, and SolarWinds.',
        'Delivered 20+ business-critical Service Maps combining Tag-Based and Pattern-Based discovery methods across hybrid cloud and on-prem landscapes.',
        'Authored custom Discovery Patterns extending OOTB capabilities to discover and map Wireless Access Points (WAPs).'
      ],
      impact:
        'Unified disparate third-party data sources under disciplined IRE governance, executed phased rollout of Discovery/CMDB/Event Management followed by Service Mapping and Orchestration, and elevated CMDB completeness across 20+ mission-critical applications.',
      stack: [
        'Service Graph Connectors', 'IntegrationHub ETL', 'Flexera', 'Microsoft Intune', 'Infoblox',
        'Cisco Meraki', 'Cisco Intersight', 'SCCM', 'SolarWinds', 'PRTG', 'Tag & Pattern Service Mapping', 'Custom WAP Patterns'
      ]
    },
    'cloud-k8s': {
      eyebrow: 'CASE STUDY 03 // CLOUD-NATIVE & CONTAINER VISIBILITY',
      title: 'AWS Service Graph & Kubernetes Visibility Agent (EKS) Hardening',
      org: 'Enterprise Cloud & Container ITOM Architecture',
      challenge:
        'Dynamic AWS accounts and Amazon EKS container clusters frequently break traditional discovery assumptions—manifesting as AWS Service Graph Connector ingestion failures, OAuth/OIDC token expirations, EKS RBAC rejections, and unmapped ephemeral workloads polluting the CMDB.',
      solution: [
        'Diagnosed and resolved AWS Service Graph Connector cloud inventory and discovery pipeline failures to guarantee reliable CMDB ingestion.',
        'Configured and troubleshot Kubernetes Visibility Agent (KVA) on Amazon EKS—resolving RBAC permissions, Kubernetes API connectivity, and workload-to-infrastructure relationship mapping.',
        'Hardened OAuth 2.0 / OIDC authentication flows and resolved token refresh failures across secure cloud and container integrations.',
        'Developed custom pre-processing scripts and Tag-Based Service Mapping patterns so cloud services dynamically maintain accurate CSDM relationships.'
      ],
      impact:
        'Restored trustworthy, real-time cloud and Kubernetes visibility into ServiceNow CMDB with least-privilege authentication and clean IRE reconciliation.',
      stack: [
        'AWS Service Graph Connector', 'Kubernetes Visibility Agent (KVA)', 'Amazon EKS', 'OAuth 2.0 / OIDC',
        'Kubernetes RBAC', 'Cloud APIs', 'Pre-Processing Scripts', 'Tag-Based Service Mapping', 'IRE'
      ]
    },
    gpi: {
      eyebrow: 'CASE STUDY 04 // M&A CONSOLIDATION & CSDM',
      title: 'Post-Merger CSDM 2.0 Transformation & CyberArk Vault Architecture',
      org: 'Graphic Packaging International (GPI & DuPont) via NTT DATA — June 2019 to Feb 2021',
      challenge:
        'Following infrastructure expansion across GPI and DuPont environments, IT operations needed a unified, CSDM-aligned CMDB, secure credential governance for enterprise discovery, standardized business service maps, and consolidation of legacy event correlation logic.',
      solution: [
        'Drove enterprise migration to the Common Service Data Model (CSDM 2.0) and architected CMDB application design, discovery scope, and organizational access controls.',
        'Configured CyberArk as an external ServiceNow credential store to enforce centralized privileged access security.',
        'Delivered Service Mapping for 20 Business-Critical Applications and developed custom Discovery patterns for Wireless Access Points (WAPs).',
        'Migrated and engineered business rules and alert correlation logic from third-party Event Management platforms into ServiceNow.',
        'Partnered with CI Owners and Configuration Operations Managers on systematic data quality audits and remediation.'
      ],
      impact:
        'Successfully unified GPI & DuPont infrastructure under CSDM 2.0 governance with zero-sprawl CyberArk credentialing and earned the NTT DATA Start Award for ServiceNow ITOM Implementation excellence.',
      stack: [
        'CSDM 2.0', 'ServiceNow CMDB', 'ServiceNow Discovery', 'Service Mapping (20 BCAs)',
        'CyberArk External Vault', 'Event Management', 'Custom WAP Patterns', 'Data Audits'
      ]
    },
    synchrony: {
      eyebrow: 'CASE STUDY 05 // LEGACY TO MULTI-CLOUD MIGRATION',
      title: 'HP uCMDB to ServiceNow Event-Driven Multi-Cloud Discovery',
      org: 'Synchrony Financial via Capgemini — April 2017 to May 2019',
      challenge:
        'Synchrony Financial needed to retire legacy HP uCMDB discovery and transition to ServiceNow Discovery across a complex regulated financial estate spanning on-prem data centers, AWS, Azure, VMware vCenter, and Pivotal Cloud Foundry (PCF).',
      solution: [
        'Led end-to-end migration of Infrastructure CI discovery from HP uCMDB to ServiceNow Discovery across Server, Database, Network, AWS, Azure, VMware, and PCF.',
        'Installed and architected clustered MID Server topologies supporting high-throughput traditional and cloud discovery.',
        'Implemented real-time event-driven discovery updates via AWS SNS and VMware vCenter Event Collector, plus S3 discovery using custom Store patterns.',
        'Collaborated directly with ServiceNow technical engineering teams to deploy PCF Discovery and with ServiceNow Professional Services on requirements and multi-instance Update Set promotion (Dev, QA, Test, Prod).'
      ],
      impact:
        'Delivered a unified, near-real-time multi-cloud ServiceNow CMDB foundation with BCA Service Mapping and structured operational runbooks across server, cloud, network, database, and asset teams.',
      stack: [
        'HP uCMDB Migration', 'ServiceNow Discovery', 'AWS & SNS', 'Azure', 'VMware vCenter Events',
        'Pivotal Cloud Foundry (PCF)', 'HA MID Clusters', 'Service Mapping', 'Multi-Instance Update Sets'
      ]
    },
    heritage: {
      eyebrow: 'CASE STUDY 06 // MULTI-PLATFORM CMDB ENGINEERING',
      title: 'Hybrid HP uCMDB–ServiceNow Coexistence & Enterprise Monitoring',
      org: 'Axis Capital, Novartis, Vodafone India & GE Capital EMEA — June 2010 to March 2017',
      challenge:
        'Large global enterprises operating mature HP uCMDB, HP BSM, and HP SiteScope estates required rock-solid discovery governance, high-availability monitoring capacity engineering, and reliable integration bridges into ServiceNow.',
      solution: [
        'Implemented ServiceNow Infrastructure Discovery with custom network CI probes and architected a JDBC-based HP uCMDB ↔ ServiceNow integration at Axis Capital.',
        'Provided technical leadership for HP uCMDB, HP BSM, and HP SiteScope upgrades, performance feasibility, capacity planning, and discovery governance across Novartis and Axis Capital.',
        'Installed and operated HP uCMDB servers, probe gateways, database discoveries, aging mechanisms, and view validations for Vodafone India (Mphasis).',
        'Developed Python/Jython discovery validation scripts, client-server topology views, and uCMDB–HPSD integrations for GE Capital EMEA (Polaris).'
      ],
      impact:
        'Earned both Client Appreciation (Novartis Wave Implementation) and Service Excellence Award (GCC Project), forging deep cross-platform CMDB intuition that directly informs modern ServiceNow migrations.',
      stack: [
        'HP uCMDB 8.x/9.x', 'ServiceNow Discovery', 'JDBC Integration', 'Custom Probes',
        'HP BSM', 'HP SiteScope', 'Python / Jython', 'UNIX / Windows'
      ]
    }
  };

  /* ------------------------------------------------------------------------
     7. Architecture Decision Records (ADRs)
     ------------------------------------------------------------------------ */
  const ADRS = {
    'adr-01': {
      code: 'ADR-01 // DATA INGESTION & RECONCILIATION STRATEGY',
      title: 'Service Graph Connectors & Flexera Integration vs. Native Discovery',
      context:
        'Running agentless native Discovery across every endpoint, network controller, and software estate creates credential friction, firewall sprawl, and redundant polling when authoritative systems (Intune, Infoblox, Meraki, Intersight, SCCM, Flexera) already hold rich telemetry.',
      decision:
        'Adopt a federated hybrid ingestion architecture: use certified Service Graph Connectors and IntegrationHub ETL (including ServiceNow–Flexera) as primary authoritative sources where appropriate, reserving native Discovery & custom patterns for deep OS/application topology and specialized domain CIs—all governed strictly by IRE Identification and Data Source Precedence rules.',
      tradeoffs: [
        'Requires strict IRE Data Source Precedence design so connectors never overwrite fresher attribute values from native Discovery.',
        'Pre-processing scripts and Robust Transform Maps (RTE) must enforce CI class normalization before write.',
        'Reduces MID Server scan load and firewall exception requests across remote or SaaS-managed endpoints.'
      ],
      proof:
        'Proven in production by leading the ServiceNow–Flexera alternative discovery architecture and deploying Intune, Infoblox, Meraki, Intersight, and SCCM Service Graph / ETL pipelines at AKT.'
    },
    'adr-02': {
      code: 'ADR-02 // SERVICE MAPPING TOPOLOGY STRATEGY',
      title: 'Hybrid Tag-Based + Pattern-Based Service Mapping',
      context:
        'Pure top-down Pattern-Based Service Mapping struggles to keep pace with rapidly autoscaling cloud workloads, while pure Tag-Based mapping lacks visibility into deep legacy on-prem process-to-process dependencies.',
      decision:
        'Standardize on a dual-lane Service Mapping strategy: enforce cloud tagging standards to power real-time Tag-Based Service Mapping across Azure/AWS estates, while applying Pattern-Based top-down mapping for high-criticality on-prem and legacy applications—converging both into CSDM Application Services.',
      tradeoffs: [
        'Tag-Based mapping succeeds only when paired with cloud governance (mandatory app/env/service tag policies).',
        'Pattern-Based mapping requires disciplined entry-point ownership and periodic validation during app releases.',
        'Delivers faster time-to-value for cloud migrations without sacrificing blast-radius accuracy for core legacy systems.'
      ],
      proof:
        'Delivered 40+ Business-Critical Application service maps across NYISO, AKT (20+ hybrid apps), Graphic Packaging (20 BCAs), and Synchrony Financial.'
    },
    'adr-03': {
      code: 'ADR-03 // ZERO-TRUST DISCOVERY SECURITY',
      title: 'CyberArk Vaulting, OAuth/OIDC & Least-Privilege Cloud RBAC',
      context:
        'Enterprise discovery historically created high-value security risks by storing privileged SSH/WMI/SNMP credentials inside platform tables or granting overly broad cloud/Kubernetes admin roles.',
      decision:
        'Externalize privileged discovery credentials to CyberArk PAM vaulting, mandate OAuth 2.0 / OIDC token-based authentication for cloud integrations, and scope Kubernetes Visibility Agent (KVA) access to least-privilege read-only EKS RBAC policies.',
      tradeoffs: [
        'Introduces token expiry and vault latency failure modes that require proactive MID/KVA health monitoring.',
        'Requires early alignment between SecOps, Cloud Engineering, and ServiceNow Platform Architects during onboarding.',
        'Satisfies enterprise InfoSec audits in heavily regulated power-grid, financial, and manufacturing environments.'
      ],
      proof:
        'Implemented CyberArk external credential vaulting at GPI and hardened AWS SGC OAuth/OIDC and Amazon EKS KVA RBAC architectures across enterprise U.S. deployments.'
    },
    'adr-04': {
      code: 'ADR-04 // CMDB LIFECYCLE & DATA HYGIENE',
      title: 'Closed-Loop Automated Stale CI Remediation',
      context:
        'Most CMDBs degrade within 12–18 months of launch: decommissioned servers, ephemeral VMs, and retired network gear linger as "ghost CIs," eroding trust among Change Managers and polluting Event Management correlations.',
      decision:
        'Replace ad-hoc manual cleanups with an automated, policy-driven Stale CI Remediation pipeline: continuously measure staleness via CMDB Health KPIs, trigger scheduled verification and Flow Designer remediation workflows, and automatically transition or retire obsolete CIs with full audit trails.',
      tradeoffs: [
        'Staleness thresholds must be tuned per CI class (e.g., ephemeral cloud VMs vs. seasonal standby grid hardware).',
        'Must integrate with Data Certification exceptions so long-lived cold-standby assets are never prematurely retired.',
        'Sustains high CMDB Health Completeness & Correctness scores without growing operational headcount.'
      ],
      proof:
        'Designed and operationalized Automated Stale CI Remediation via CMDB Health KPIs, scheduled jobs, scripted actions, and Flow Designer at NYISO.'
    }
  };

  /* ------------------------------------------------------------------------
     8. Capability Matrix Data
     ------------------------------------------------------------------------ */
  const CAPABILITIES = {
    'itom-core': [
      {
        title: 'Horizontal & Top-Down Discovery',
        depth: 'Architect',
        desc: 'End-to-end architecture across on-prem servers, databases, storage, network devices, and specialized power-utility infrastructure.',
        tags: ['Custom Patterns', 'Classifiers', 'Probes & Sensors', 'Regex', 'SNMP / SSH / WMI']
      },
      {
        title: 'Service Mapping (Pattern & Tag)',
        depth: 'Architect',
        desc: 'Hybrid dependency modeling across 40+ business-critical applications spanning cloud-native services and legacy data centers.',
        tags: ['Pattern-Based', 'Tag-Based', 'Dependency Views', 'Entry Points', 'CSDM Services']
      },
      {
        title: 'HA MID Server Architecture',
        depth: 'Architect',
        desc: 'Clustered MID Server topologies, firewall segmentation design, load balancing, connectivity troubleshooting, and performance tuning.',
        tags: ['MID Clusters', 'Cloud Discovery', 'IP Ranges', 'Capabilities', 'Runbooks']
      },
      {
        title: 'Agent Client Collector (ACC)',
        depth: 'Production Led',
        desc: 'Evaluation and deployment of agent-based visibility and monitoring for segmented or hard-to-discover enterprise endpoints.',
        tags: ['ACC-V', 'ACC-M', 'Policy Mgmt', 'MID WebSocket']
      },
      {
        title: 'Certificate Inventory (CIM)',
        depth: 'Production Led',
        desc: 'Automated TLS/SSL certificate discovery, expiry visibility, and operational ownership to prevent certificate-driven outages.',
        tags: ['CIM', 'TLS Discovery', 'Expiry Governance', 'Automated Tasks']
      },
      {
        title: 'Pre-Processing & Scripted Extension',
        depth: 'Architect',
        desc: 'Custom JavaScript pre-processing scripts, Flow Designer automation, and REST/SOAP integrations tailored to enterprise requirements.',
        tags: ['Server-Side JS', 'Flow Designer', 'REST / SOAP', 'Pre-Processing']
      }
    ],
    'cloud-k8s': [
      {
        title: 'AWS Service Graph & Cloud Discovery',
        depth: 'Architect',
        desc: 'Deep troubleshooting of AWS inventory pipelines, IRE ingestion fixes, custom S3 patterns, and real-time AWS SNS event change capture.',
        tags: ['AWS SGC', 'AWS SNS', 'S3 Patterns', 'Cloud Inventory']
      },
      {
        title: 'Kubernetes Visibility Agent (EKS)',
        depth: 'Architect',
        desc: 'Production deployment and troubleshooting of KVA on Amazon EKS—resolving RBAC permissions, API issues, and container workload mapping.',
        tags: ['Amazon EKS', 'KVA', 'RBAC', 'Workload Mapping', 'K8s API']
      },
      {
        title: 'Microsoft Azure & PCF Discovery',
        depth: 'Architect',
        desc: 'Azure cloud discovery, tag-based Service Mapping, Azure Monitor integration, and Pivotal Cloud Foundry (PCF) discovery delivery.',
        tags: ['Azure Cloud', 'Azure Monitor', 'Tag Governance', 'PCF']
      },
      {
        title: 'VMware vCenter & Event-Driven Sync',
        depth: 'Architect',
        desc: 'Clustered VMware discovery paired with vCenter Event Collector to capture VM lifecycle changes in near real time.',
        tags: ['VMware vCenter', 'Event Collector', 'Virtualization']
      },
      {
        title: 'Zero-Trust Auth & Vaulting',
        depth: 'Architect',
        desc: 'CyberArk external credential vault integration plus OAuth 2.0 / OIDC authentication troubleshooting and token lifecycle security.',
        tags: ['CyberArk PAM', 'OAuth 2.0', 'OIDC', 'Token Remediation']
      },
      {
        title: 'AI & Modern Cloud Foundations',
        depth: 'Certified',
        desc: 'Google Cloud Generative AI & ML fundamentals applied toward AIOps intelligence, Health Log Analytics, and automated remediation.',
        tags: ['GCP GenAI Badge', 'AIOps', 'HLA']
      }
    ],
    integrations: [
      {
        title: 'Service Graph Connectors',
        depth: 'Architect',
        desc: 'Enterprise deployment and IRE tuning for Microsoft Intune, Infoblox, Cisco Meraki, Cisco Intersight, AWS, and SCCM.',
        tags: ['Intune', 'Infoblox', 'Meraki', 'Intersight', 'SCCM', 'AWS']
      },
      {
        title: 'Flexera Alternative Discovery',
        depth: 'Architect',
        desc: 'Architected and led ServiceNow–Flexera integration via IntegrationHub ETL as a scalable alternative to native discovery.',
        tags: ['Flexera', 'IntegrationHub ETL', 'ITAM Alignment', 'IRE']
      },
      {
        title: 'Event Management & AIOps',
        depth: 'Architect',
        desc: 'Event rule engineering, alert correlation, and Health Log Analytics (HLA) converting raw monitoring streams into actionable incidents.',
        tags: ['Event Rules', 'Alert Correlation', 'HLA', 'SNMP / Syslog / REST']
      },
      {
        title: 'Monitoring Ecosystem Integrations',
        depth: 'Architect',
        desc: 'Production integrations with SolarWinds, PRTG, Zabbix, AppDynamics, and Azure Monitor mapped cleanly to CMDB CIs.',
        tags: ['SolarWinds', 'PRTG', 'Zabbix', 'AppDynamics', 'Azure Monitor']
      },
      {
        title: 'HP uCMDB Coexistence & Migration',
        depth: 'Architect',
        desc: 'Full lifecycle migration from HP uCMDB to ServiceNow plus JDBC database integrations and legacy HP BSM / SiteScope engineering.',
        tags: ['HP uCMDB', 'JDBC Sync', 'HP BSM', 'HP SiteScope', 'Jython / Python']
      },
      {
        title: 'REST / SOAP & IntegrationHub',
        depth: 'Architect',
        desc: 'Custom bidirectional enterprise integrations utilizing IntegrationHub ETL, scripted REST APIs, and robust payload normalization.',
        tags: ['IntegrationHub', 'REST APIs', 'SOAP', 'ETL Transforms']
      }
    ],
    governance: [
      {
        title: 'CSDM & CI Class Modeling',
        depth: 'Architect',
        desc: 'Enterprise migration to CSDM 2.0+, CI class design, relationship architecture, and business-unit access governance.',
        tags: ['CSDM', 'CI Class Manager', 'CIS-Data Foundations', 'Architecture Reviews']
      },
      {
        title: 'CMDB Health & Stale CI Automation',
        depth: 'Architect',
        desc: 'CMDB Health Dashboards (Completeness, Correctness, Compliance), Data Certification, Data Policies, and automated stale CI removal.',
        tags: ['CMDB Health', 'Stale CI Remediation', 'Data Certification', 'Data Policies']
      },
      {
        title: 'CMDB Workspace & Performance Analytics',
        depth: 'Production Led',
        desc: 'Executive Performance Analytics dashboards, Discovery Status diagnostics, and hands-on operational enablement.',
        tags: ['Performance Analytics', 'CMDB Workspace', 'KPIs', 'Enablement']
      },
      {
        title: 'ITSM & ITAM Alignment',
        depth: 'Architect',
        desc: 'Connecting CMDB/CSDM foundations directly into Incident, Problem, Change Management, Service Request, and IT Asset lifecycles.',
        tags: ['Incident', 'Problem', 'Change', 'Service Request', 'ITAM']
      },
      {
        title: 'Multi-Instance Release Governance',
        depth: 'Architect',
        desc: 'Disciplined SDLC promotion across Dev, QA, Test, and Prod using Update Sets, technical specifications, and SOP governance.',
        tags: ['Update Sets', 'Dev/QA/Prod', 'SOPs', 'Platform Upgrades']
      },
      {
        title: 'Software & Web Engineering Roots',
        depth: 'Production Led',
        desc: 'Strong programming foundations in Java, server-side JavaScript, Python/Jython, and front-end web development.',
        tags: ['JavaScript', 'Java', 'Python', 'Front-End Web', 'CAD Certified']
      }
    ]
  };

  /* ------------------------------------------------------------------------
     9. Quick Find Command Palette Index
     ------------------------------------------------------------------------ */
  const QUICK_INDEX = [
    { title: 'Build 01: CMDB IRE & Multi-Source Reconciliation Simulator', sub: 'Discovery, AWS SGC, Flexera ETL, Intune/SCCM precedence', cat: 'Live Build', action: () => jumpToWorkbench('wb-ire') },
    { title: 'Build 02: Automated Stale CI Remediation & CMDB Health Flow', sub: 'NYISO Health KPIs, cold-standby grid CI protection, Flow Designer', cat: 'Live Build', action: () => jumpToWorkbench('wb-stale') },
    { title: 'Build 03: AWS SGC & EKS (KVA) Diagnostic Console', sub: 'OAuth/OIDC 401, EKS RBAC 403, AWS IRE drift, pod mapping', cat: 'Live Build', action: () => jumpToWorkbench('wb-cloud') },
    { title: 'Build 04: Service Mapping & AIOps Blast-Radius Visualizer', sub: 'Pattern vs Tag-Based Service Mapping, SolarWinds, PRTG, AppDynamics, Azure', cat: 'Live Build', action: () => jumpToWorkbench('wb-aiops') },
    { title: 'ATS-Friendly Single-Column Resume (Printable PDF)', sub: 'Zero-table parser-safe Principal ITOM Architect resume', cat: 'ATS Resume', href: 'resume-ats.html' },
    { title: 'Download ATS Resume (Microsoft Word .docx)', sub: 'Workday / Greenhouse / Lever ready DOCX', cat: 'Download', href: 'assets/Vinil_Reddy_Yeruva_Principal_ServiceNow_ITOM_Architect_ATS_Resume.docx', download: true },
    { title: 'Case Study: NYISO Critical Power Grid ITOM (11,000+ miles)', sub: 'Custom utility patterns, Stale CI remediation, ACC, HLA, CIM', cat: 'Case Study', action: () => openCaseModal('nyiso') },
    { title: 'Case Study: AKT Service Graph Federation & Flexera ETL', sub: 'Intune, Infoblox, Meraki, Intersight, SCCM, 20+ Service Maps', cat: 'Case Study', action: () => openCaseModal('akt') },
    { title: 'Case Study: AWS SGC & Amazon EKS KVA Hardening', sub: 'OAuth/OIDC token troubleshooting, RBAC, workload mapping', cat: 'Case Study', action: () => openCaseModal('cloud-k8s') },
    { title: 'Case Study: GPI & DuPont CSDM 2.0 + CyberArk Vault', sub: 'NTT DATA Start Award, 20 BCA Service Maps, Event Correlation', cat: 'Case Study', action: () => openCaseModal('gpi') },
    { title: 'Case Study: Synchrony Financial HP uCMDB → Multi-Cloud', sub: 'AWS SNS, Azure, VMware vCenter Events, PCF, HA MID Clusters', cat: 'Case Study', action: () => openCaseModal('synchrony') },
    { title: 'Case Study: Axis Capital, Novartis, Vodafone & GE Capital', sub: 'HP uCMDB JDBC bridge, HP BSM/SiteScope, Python/Jython', cat: 'Case Study', action: () => openCaseModal('heritage') },
    { title: 'Certifications: CIS-Discovery, CIS-SM, CIS-Data Foundations, CAD, CSA', sub: '6× ServiceNow Certified + ITIL + HP uCMDB + GCP GenAI', cat: 'Credentials', hash: '#credentials' },
    { title: 'ATS Keyword Taxonomy & Recruiter Summary', sub: 'Plano, TX · 16+ years · Copyable ATS competency block', cat: 'ATS', hash: '#ats-profile' }
  ];

  /* ------------------------------------------------------------------------
     10. DOM Utilities & Shared State
     ------------------------------------------------------------------------ */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  let toastTimer = null;
  const showToast = (msg) => {
    const toast = $('#toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2500);
  };

  const copyText = async (value, label = 'Copied') => {
    try {
      await navigator.clipboard.writeText(value);
      showToast(`${label}: ${value.length > 48 ? value.slice(0, 48) + '…' : value}`);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = value;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showToast(label);
    }
  };

  // Theme Toggle
  const rootEl = document.documentElement;
  const themeBtn = $('#theme-toggle');
  const savedTheme = localStorage.getItem('vinil_portfolio_theme');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    rootEl.setAttribute('data-theme', savedTheme);
  }

  themeBtn?.addEventListener('click', () => {
    const next = rootEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    rootEl.setAttribute('data-theme', next);
    localStorage.setItem('vinil_portfolio_theme', next);
  });

  // Mobile Menu
  const mobileToggle = $('#mobile-toggle');
  const mainNav = $('#main-nav');
  mobileToggle?.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    mobileToggle.setAttribute('aria-expanded', String(isOpen));
  });

  $$('#main-nav a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      mobileToggle?.setAttribute('aria-expanded', 'false');
    });
  });

  // Scroll-Spy Navigation
  const navLinks = $$('#main-nav a');
  const sections = navLinks.map((a) => $(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
          }
        });
      },
      { rootMargin: '-30% 0px -58% 0px' }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  /* ------------------------------------------------------------------------
     11. Section 01: Reference Architecture Inspector
     ------------------------------------------------------------------------ */
  const renderInspector = (nodeKey) => {
    const data = ARCH_NODES[nodeKey];
    if (!data) return;
    $('#insp-layer').textContent = data.layer;
    $('#insp-title').textContent = data.title;
    $('#insp-summary').textContent = data.summary;

    const listEl = $('#insp-patterns');
    listEl.innerHTML = '';
    data.patterns.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      listEl.appendChild(li);
    });

    const stackEl = $('#insp-stack');
    stackEl.innerHTML = '';
    data.stack.forEach((tech) => {
      const span = document.createElement('span');
      span.className = 'chip';
      span.textContent = tech;
      stackEl.appendChild(span);
    });

    $('#insp-proof').textContent = data.proof;
  };

  $$('.arch-node').forEach((btn) => {
    btn.addEventListener('click', () => {
      $$('.arch-node').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderInspector(btn.dataset.node);
    });
  });
  renderInspector('aws-eks');

  /* ------------------------------------------------------------------------
     12. Section 02: Workbench Tabs & Live Simulators
     ------------------------------------------------------------------------ */
  const switchWorkbench = (wbId) => {
    $$('.wb-tab').forEach((t) => {
      const active = t.dataset.wb === wbId;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', String(active));
    });
    $$('.wb-panel').forEach((p) => {
      const active = p.id === wbId;
      p.classList.toggle('active', active);
      p.hidden = !active;
    });
  };

  const jumpToWorkbench = (wbId) => {
    switchWorkbench(wbId);
    const el = $('#workbenches');
    if (el && typeof el.scrollIntoView === 'function') {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  $$('.wb-tab').forEach((tab) => {
    tab.addEventListener('click', () => switchWorkbench(tab.dataset.wb));
  });

  // BUILD 01: IRE Reconciliation Engine
  const renderIre = () => {
    const profileKey = $('#ire-profile')?.value || 'discovery-first';
    const profile = IRE_PROFILES[profileKey] || IRE_PROFILES['discovery-first'];

    const sourcesContainer = $('#ire-sources');
    sourcesContainer.innerHTML = '';
    IRE_FEEDS.forEach((feed) => {
      const card = document.createElement('div');
      card.className = 'source-card';
      const prio = profile.priorities[feed.id];
      card.innerHTML = `
        <div class="source-card-top">
          <strong>${feed.label}</strong>
          <span class="priority-badge">Priority ${prio}</span>
        </div>
        <div class="source-kv">
          <div><span>serial:</span> <b>${feed.attrs.serial_number}</b></div>
          <div><span>ip:</span> <b>${feed.attrs.ip_address}</b></div>
          <div><span>os:</span> <b>${feed.attrs.os_version}</b></div>
          <div><span>sw:</span> <b>${feed.attrs.software_packages}</b></div>
        </div>
      `;
      sourcesContainer.appendChild(card);
    });

    const feedMap = Object.fromEntries(IRE_FEEDS.map((f) => [f.id, f]));
    const tbody = $('#ire-table-body');
    tbody.innerHTML = '';
    const goldenValues = { name: 'grid-app-prod-04' };

    Object.entries(profile.rules).forEach(([attr, cfg]) => {
      const winVal = feedMap[cfg.winner].attrs[attr];
      goldenValues[attr] = winVal;
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td><code>${attr}</code></td>
        <td><strong>${winVal}</strong></td>
        <td><span class="chip">${cfg.winner}</span></td>
        <td>${cfg.rule}</td>
      `;
      tbody.appendChild(tr);
    });

    const irePayload = {
      status: 'SUCCESS',
      action: 'UPDATE',
      duplicate_prevented: true,
      sys_id: '7c4e9b211b904210a8f14046b04bcb9e',
      className: 'cmdb_ci_linux_server',
      matched_identifier: 'Independent Rule: serial_number + object_id',
      precedence_profile: profileKey,
      reconciled_values: goldenValues
    };
    $('#ire-json-out').textContent = JSON.stringify(irePayload, null, 2);
  };

  $('#ire-profile')?.addEventListener('change', renderIre);
  $('#ire-run-btn')?.addEventListener('click', () => {
    renderIre();
    showToast('IRE Reconciliation complete: 4 feeds merged into 1 golden CI.');
  });
  $('#ire-copy-json')?.addEventListener('click', () => {
    copyText($('#ire-json-out').textContent, 'Copied IRE JSON');
  });
  renderIre();

  // BUILD 02: Stale CI Remediation Simulator
  let staleEstate = INITIAL_ESTATE.map((r) => ({ ...r }));

  const renderStaleTable = (summaryText = 'Awaiting Scheduled Run', detailText = 'Click "Execute Remediation Flow" to evaluate CIs', scores = { comp: 84, corr: 76, csdm: 89 }) => {
    const tbody = $('#stale-table-body');
    tbody.innerHTML = '';

    staleEstate.forEach((row) => {
      const stateClass =
        row.state === 'Operational'
          ? 'state-active'
          : row.state === 'Retired'
          ? 'state-retired'
          : row.state === 'Protected (Cold Standby)'
          ? 'state-protected'
          : 'state-stale';

      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td><strong>${row.name}</strong></td>
        <td><code>${row.cls}</code></td>
        <td>${row.days}d</td>
        <td>${row.certified ? 'Certified Exception' : 'None'}</td>
        <td><span class="state-pill ${stateClass}">${row.state}</span></td>
        <td>${row.action}</td>
      `;
      tbody.appendChild(tr);
    });

    $('#kpi-completeness').textContent = `${scores.comp}%`;
    $('#bar-completeness').style.width = `${scores.comp}%`;
    $('#kpi-correctness').textContent = `${scores.corr}%`;
    $('#bar-correctness').style.width = `${scores.corr}%`;
    $('#kpi-compliance').textContent = `${scores.csdm}%`;
    $('#bar-compliance').style.width = `${scores.csdm}%`;
    $('#kpi-flow-status').textContent = summaryText;
    $('#kpi-flow-detail').textContent = detailText;
  };

  $('#stale-run-btn')?.addEventListener('click', () => {
    const threshold = Number($('#stale-days')?.value || 60);
    const protectGrid = Boolean($('#stale-protect-grid')?.checked);
    let retiredCount = 0;
    let protectedCount = 0;

    staleEstate = INITIAL_ESTATE.map((item) => {
      const next = { ...item };
      if (next.days < threshold) {
        next.state = 'Operational';
        next.action = `Within ${threshold}d threshold`;
      } else if (next.certified && protectGrid) {
        next.state = 'Protected (Cold Standby)';
        next.action = 'Data Certification Task sent to CI Owner';
        protectedCount += 1;
      } else {
        next.state = 'Retired';
        next.action = `Flow Designer auto-retired (>${threshold}d stale)`;
        retiredCount += 1;
      }
      return next;
    });

    renderStaleTable(
      `${retiredCount} Retired · ${protectedCount} Protected`,
      `Scheduled Health Audit applied >${threshold}d policy with audit trail.`,
      {
        comp: Math.min(98, 84 + retiredCount * 3),
        corr: Math.min(99, 76 + retiredCount * 6 + protectedCount * 2),
        csdm: Math.min(97, 89 + retiredCount * 2)
      }
    );
    showToast(`Stale CI Flow executed: ${retiredCount} obsolete CIs auto-retired.`);
  });

  $('#stale-reset-btn')?.addEventListener('click', () => {
    staleEstate = INITIAL_ESTATE.map((r) => ({ ...r }));
    renderStaleTable();
  });
  renderStaleTable();

  // BUILD 03: Cloud & EKS Diagnostic Console
  const renderCloudDiag = (key) => {
    const d = CLOUD_DIAGS[key];
    if (!d) return;
    $('#diag-log-tag').textContent = d.logTag;
    $('#diag-log').textContent = d.log;
    $('#diag-cause').textContent = d.cause;
    $('#diag-verify').textContent = d.verify;
    $('#diag-code-title').textContent = d.codeTitle;
    $('#diag-code').textContent = d.code;
  };

  $$('.diag-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      $$('.diag-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderCloudDiag(btn.dataset.diag);
    });
  });

  $('#diag-copy-code')?.addEventListener('click', () => {
    copyText($('#diag-code').textContent, 'Copied Remediation Artifact');
  });
  renderCloudDiag('oidc-401');

  // BUILD 04: Service Mapping & AIOps Blast-Radius Visualizer
  let currentMapMode = 'pattern';
  let currentFault = 'healthy';

  const renderMapMode = (mode) => {
    currentMapMode = mode;
    $$('.mode-btn').forEach((b) => b.classList.toggle('active', b.dataset.mapMode === mode));
    if (mode === 'tag') {
      $('#map-mode-title').textContent = 'Business Service Topology: Grid Dispatch Portal (Tag-Based Cloud)';
      $('#map-mode-badge').textContent = 'TAG GOVERNANCE: app=dispatch · env=prod';
      $('#mnode-svc-sub').textContent = 'Dynamic Tag Rule: service_id=grid-dispatch';
      $('#mnode-eks-sub').textContent = 'AWS/Azure Tags + EKS KVA Labels';
      $('#mnode-app-sub').textContent = 'Hybrid Tag Sync + Service Graph';
    } else {
      $('#map-mode-title').textContent = 'Business Service Topology: Grid Dispatch Portal (Pattern-Based)';
      $('#map-mode-badge').textContent = 'CSDM APPLICATION SERVICE';
      $('#mnode-svc-sub').textContent = 'CSDM Entry: https://dispatch.enterprise';
      $('#mnode-eks-sub').textContent = 'KVA + Azure Monitor';
      $('#mnode-app-sub').textContent = 'SSH / WMI Pattern + ACC';
    }
  };

  const renderFault = (faultKey) => {
    currentFault = faultKey;
    const f = AIOPS_FAULTS[faultKey] || AIOPS_FAULTS.healthy;
    $$('.fault-btn').forEach((b) => b.classList.toggle('active', b.dataset.fault === faultKey));

    const allNodes = ['mnode-svc', 'mnode-lb', 'mnode-eks', 'mnode-app', 'mnode-db', 'mnode-net'];
    allNodes.forEach((id) => {
      const el = $(`#${id}`);
      if (!el) return;
      el.classList.remove('node-root', 'node-impact', 'node-healthy');
      if (f.rootNodes.includes(id)) el.classList.add('node-root');
      else if (f.impactNodes.includes(id)) el.classList.add('node-impact');
      else el.classList.add('node-healthy');
    });

    const allEdges = ['edge-svc-lb', 'edge-lb-eks', 'edge-lb-app', 'edge-eks-db', 'edge-app-db', 'edge-app-net'];
    allEdges.forEach((id) => {
      const el = $(`#${id}`);
      if (el) el.classList.toggle('edge-alert', f.alertEdges.includes(id));
    });

    const sevEl = $('#aiops-severity');
    sevEl.textContent = f.severity;
    sevEl.className = f.sevClass;
    $('#aiops-raw').textContent = f.raw;
    $('#aiops-alerts').textContent = f.alerts;
    $('#aiops-reduction').textContent = f.reduction;
    $('#aiops-root').textContent = f.root;
    $('#aiops-impact').textContent = f.impact;
    $('#aiops-itsm').textContent = f.itsm;
  };

  $$('.mode-btn').forEach((b) => b.addEventListener('click', () => renderMapMode(b.dataset.mapMode)));
  $$('.fault-btn').forEach((b) => b.addEventListener('click', () => renderFault(b.dataset.fault)));
  renderMapMode(currentMapMode);
  renderFault(currentFault);

  /* ------------------------------------------------------------------------
     13. Section 03: Case Study Filter & Modal
     ------------------------------------------------------------------------ */
  const filterBtns = $$('.filter-btn');
  const caseCards = $$('.case-card');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      caseCards.forEach((card) => {
        const cats = (card.dataset.category || '').split(/\s+/);
        card.classList.toggle('is-hidden', !(filter === 'all' || cats.includes(filter)));
      });
    });
  });

  const modal = $('#case-modal');
  const modalClose = $('#modal-close');
  let lastFocused = null;

  const openCaseModal = (caseId) => {
    const data = CASE_STUDIES[caseId];
    if (!data) return;
    lastFocused = document.activeElement;

    $('#modal-eyebrow').textContent = data.eyebrow;
    $('#modal-title').textContent = data.title;
    $('#modal-org').textContent = data.org;
    $('#modal-challenge').textContent = data.challenge;
    $('#modal-impact').textContent = data.impact;

    const solList = $('#modal-solution');
    solList.innerHTML = '';
    data.solution.forEach((point) => {
      const li = document.createElement('li');
      li.textContent = point;
      solList.appendChild(li);
    });

    const stackRow = $('#modal-stack');
    stackRow.innerHTML = '';
    data.stack.forEach((tech) => {
      const span = document.createElement('span');
      span.className = 'chip';
      span.textContent = tech;
      stackRow.appendChild(span);
    });

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  };

  const closeCaseModal = () => {
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  };

  $$('.case-expand').forEach((btn) => btn.addEventListener('click', () => openCaseModal(btn.dataset.case)));
  modalClose?.addEventListener('click', closeCaseModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeCaseModal();
  });

  /* ------------------------------------------------------------------------
     14. Section 04: ADRs & Section 05: Capabilities
     ------------------------------------------------------------------------ */
  const renderAdr = (adrId) => {
    const data = ADRS[adrId];
    if (!data) return;
    $('#adr-code').textContent = data.code;
    $('#adr-title').textContent = data.title;
    $('#adr-context').textContent = data.context;
    $('#adr-decision').textContent = data.decision;
    $('#adr-proof').textContent = data.proof;

    const ul = $('#adr-tradeoffs');
    ul.innerHTML = '';
    data.tradeoffs.forEach((t) => {
      const li = document.createElement('li');
      li.textContent = t;
      ul.appendChild(li);
    });
  };

  $$('.adr-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      $$('.adr-tab').forEach((t) => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      renderAdr(tab.dataset.adr);
    });
  });
  renderAdr('adr-01');

  const renderCapabilities = (domainKey) => {
    const items = CAPABILITIES[domainKey] || [];
    const grid = $('#cap-grid');
    grid.innerHTML = '';
    items.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'cap-card';
      card.innerHTML = `
        <div class="cap-card-head">
          <h3>${item.title}</h3>
          <span class="depth-pill">${item.depth}</span>
        </div>
        <p>${item.desc}</p>
        <div class="chip-row">
          ${item.tags.map((t) => `<span class="chip">${t}</span>`).join('')}
        </div>
      `;
      grid.appendChild(card);
    });
  };

  $$('.cap-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      $$('.cap-tab').forEach((t) => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      renderCapabilities(tab.dataset.cap);
    });
  });
  renderCapabilities('itom-core');

  /* ------------------------------------------------------------------------
     15. Quick Find Command Palette (Ctrl+K) & ATS Copy Helpers
     ------------------------------------------------------------------------ */
  const cmdModal = $('#cmd-modal');
  const cmdInput = $('#cmd-input');
  const cmdResults = $('#cmd-results');

  const renderCmdResults = (query = '') => {
    const q = query.trim().toLowerCase();
    const matches = QUICK_INDEX.filter(
      (item) => !q || item.title.toLowerCase().includes(q) || item.sub.toLowerCase().includes(q) || item.cat.toLowerCase().includes(q)
    );
    cmdResults.innerHTML = '';
    if (!matches.length) {
      const li = document.createElement('li');
      li.innerHTML = '<div class="cmd-item-btn"><span>No matching architecture artifact found.</span></div>';
      cmdResults.appendChild(li);
      return;
    }
    matches.forEach((item) => {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cmd-item-btn';
      btn.innerHTML = `
        <div>
          <strong>${item.title}</strong>
          <small>${item.sub}</small>
        </div>
        <span class="cmd-cat">${item.cat}</span>
      `;
      btn.addEventListener('click', () => {
        closeCmd();
        if (item.action) {
          item.action();
        } else if (item.href) {
          window.location.href = item.href;
        } else if (item.hash) {
          const target = $(item.hash);
          if (target && typeof target.scrollIntoView === 'function') target.scrollIntoView({ behavior: 'smooth' });
        }
      });
      li.appendChild(btn);
      cmdResults.appendChild(li);
    });
  };

  const openCmd = () => {
    cmdModal.hidden = false;
    document.body.style.overflow = 'hidden';
    cmdInput.value = '';
    renderCmdResults('');
    cmdInput.focus();
  };

  const closeCmd = () => {
    cmdModal.hidden = true;
    document.body.style.overflow = '';
  };

  $('#cmd-open')?.addEventListener('click', openCmd);
  $('#cmd-close')?.addEventListener('click', closeCmd);
  cmdModal?.addEventListener('click', (e) => {
    if (e.target === cmdModal) closeCmd();
  });
  cmdInput?.addEventListener('input', (e) => renderCmdResults(e.target.value));

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && String(e.key).toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdModal.hidden) openCmd(); else closeCmd();
    } else if (e.key === 'Escape') {
      if (!modal.hidden) closeCaseModal();
      if (!cmdModal.hidden) closeCmd();
    }
  });

  // Copy buttons & ATS Keyword Block copy
  $$('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.copy) copyText(btn.dataset.copy, 'Copied');
    });
  });

  $('#copy-ats-summary')?.addEventListener('click', () => {
    const el = $('#ats-taxonomy-text');
    if (el) copyText(el.textContent.replace(/\s+/g, ' ').trim(), 'Copied ATS Keyword Block');
  });

  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
