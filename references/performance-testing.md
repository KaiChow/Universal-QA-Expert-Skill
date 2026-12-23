# Performance testing

## Goal and scope

Measure latency, rendering, throughput, or resource use under disclosed conditions. Use a workload relevant to the user task and authorized for the target infrastructure.

## Method

1. Identify the operation, data volume, device or environment, workload and target. Agree on a performance criterion or describe results as measurements without a pass threshold.
2. Establish what the selected metric measures. For APIs this may be elapsed request time; for UI it may be time to usable state; for background work it may be completion time or throughput. Choose metrics that match the requirement.
3. Control baseline conditions and record warmup, sample count, concurrency, dataset, caches, tool, version, and variability. Compare builds under equivalent conditions.
4. Investigate observable bottlenecks using timing breakdowns, request counts, resource metrics, or authenticated diagnostic access. Distinguish client, network, service, and query measurements. Limit load to the authorized envelope and stop if it affects the environment unexpectedly.

## Example and typical failures

Compare the time to use a large results table using the same fixture and device on both builds. Capture service response time and time after rendering, then check whether the difference is isolated to one part. Common mistakes include comparing warm and cold runs, reporting one sample as representative, or using the wrong endpoint.

## Judgment and evidence

Keep measured values, units, sample count, conditions, criterion and observation logs. Report comparisons only with an appropriate baseline and conclusions only for the measured workload. Avoid applying load when the test environment or permission is missing.
