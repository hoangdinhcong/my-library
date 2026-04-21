---
topic: "terraform-infrastructure-as-code"
domain: "devops"
created: "2026-03-20"
total_cards: 24
---

### Card 1
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is the fundamental difference between declarative and imperative IaC? Give one tool example of each.
A: **Declarative** describes the desired end state ("I want 3 EC2 instances") and the tool figures out how to get there. Example: Terraform, CloudFormation. **Imperative** specifies step-by-step actions ("create instance A, then B, then C"). Example: Bash scripts, some Ansible playbooks. Declarative is naturally idempotent; imperative requires explicit idempotency handling.

### Card 2
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What does `terraform plan` actually do under the hood?
A: It reads your `.tf` files, queries the real-world state of resources via provider APIs, compares this against the local state file, and computes a diff. The output shows resources to be created (+), changed (~), or destroyed (-). It does NOT make any changes -- it is a dry run. In CI/CD, save with `-out=tfplan` and apply the exact saved plan to prevent drift between plan and apply.

### Card 3
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: Why should you prefer `for_each` over `count` for most Terraform resources?
A: With `count`, resources are identified by index (0, 1, 2). Removing item at index 1 shifts all subsequent items, causing unnecessary destroy/recreate of resources that did not actually change. With `for_each`, resources are identified by map keys. Removing one key only affects that specific resource. Use `count` only for N identical resources where order does not matter.

### Card 4
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: Your team of 5 engineers all run Terraform locally against the same AWS account. What is the minimum infrastructure you need to prevent state corruption?
A: A remote backend with state locking. The standard pattern: S3 bucket (with versioning and encryption) for state storage + state locking enabled. For Terraform >= 1.10, use native S3 locking (`use_lockfile = true`). For older versions, add a DynamoDB table for locking. This prevents concurrent `apply` operations from corrupting the state file.

### Card 5
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is the difference between `resource` and `data` blocks in Terraform?
A: A `resource` block declares infrastructure that Terraform manages (creates, updates, destroys). A `data` block is a read-only query for existing infrastructure NOT managed by this Terraform config. Example: `data "aws_ami" "ubuntu"` looks up the latest Ubuntu AMI ID to use in a `resource "aws_instance"`. Data sources never modify infrastructure.

### Card 6
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What does the version constraint `~> 5.0` mean in Terraform, and why is this important?
A: `~> 5.0` is a pessimistic constraint meaning >= 5.0.0 and < 6.0.0 (allows any 5.x patch/minor). This is important because unpinned providers (`hashicorp/aws` with no version) download the latest, which may contain breaking changes. Always pin providers in `required_providers` and commit `.terraform.lock.hcl` so all team members use identical versions.

### Card 7
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: You have an existing AWS VPC (`vpc-abc123`) that was created manually. How do you bring it under Terraform management without recreating it?
A: Use `terraform import`. First, write the resource block in HCL: `resource "aws_vpc" "main" { ... }`. Then run `terraform import aws_vpc.main vpc-abc123`. Terraform adds the VPC to its state file mapped to that resource block. Run `terraform plan` to see attribute drift and update your HCL to match the actual configuration. Terraform will then manage it going forward.

### Card 8
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is a common mistake when storing Terraform state, and what are the consequences?
A: Committing `terraform.tfstate` to Git. The state file contains sensitive data including database passwords, API keys, and resource IDs. Anyone with repo access can read these secrets. The fix: use a remote backend (S3 with encryption, Terraform Cloud) and add `*.tfstate` and `*.tfstate.backup` to `.gitignore`. DO commit `.terraform.lock.hcl` (dependency lock file, no secrets).

### Card 9
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: How does Terraform determine the order of resource creation?
A: Terraform builds a Directed Acyclic Graph (DAG) from implicit and explicit dependencies. Implicit: if `resource B` references an attribute of `resource A` (e.g., `subnet_id = aws_vpc.main.id`), Terraform knows A must be created first. Explicit: use `depends_on = [aws_iam_role_policy.x]` when there is a dependency not visible in attribute references. Resources without dependencies are created in parallel.

### Card 10
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: When should you use Terraform dynamic blocks, and when should you avoid them?
A: Use dynamic blocks when the number of nested blocks is truly variable (e.g., security group rules from a variable list). Avoid them when the structure is fixed and known -- write the blocks out literally for readability. Overusing dynamic blocks makes configuration hard to read and debug. Rule of thumb: use for reusable modules with variable inputs; avoid in application-specific configs with known structure.

### Card 11
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is Atlantis and how does it improve Terraform team workflows?
A: Atlantis is a self-hosted application that automates Terraform via pull request webhooks. When a PR with Terraform changes is opened, Atlantis auto-runs `terraform plan` and posts the output as a PR comment. Reviewers see exactly what will change. After approval, commenting `atlantis apply` triggers the apply. This ensures every infrastructure change goes through code review with a visible plan output -- the gold standard for team Terraform workflows.

### Card 12
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: How does Terraform handle a situation where someone manually changed a resource in the AWS console?
A: On the next `terraform plan`, Terraform queries the real resource via the AWS API, compares it to the state file and your HCL config, and shows the drift. It will propose changes to bring the resource back to the declared state. This is drift detection. Best practice: run `plan` regularly (even in CI on a schedule) to catch drift early, and enforce a "no manual changes" policy.

### Card 13
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: Compare Terraform and Pulumi. When would you choose Pulumi over Terraform?
A: Choose Pulumi when your team are developers (not ops) who prefer Python/TypeScript/Go over HCL, when you need complex logic (loops, conditionals, error handling) that is awkward in HCL, or when you want to use standard language testing frameworks (pytest, Jest) for infrastructure tests. Choose Terraform when you need the largest provider ecosystem, when your team includes ops engineers familiar with HCL, or when you want the most battle-tested multi-cloud tool.

### Card 14
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is the recommended Terraform testing pyramid from fastest to slowest?
A: 1. **Unit** (seconds): `terraform fmt` (style) + `terraform validate` (syntax/schema). 2. **Lint** (seconds): `tflint` for best practices and provider-specific rules. 3. **Security** (seconds): `checkov` or `tfsec` for misconfiguration scanning. 4. **Policy** (seconds): OPA/Conftest or Sentinel for org-specific rules. 5. **Integration** (minutes): Terratest -- actually deploys infrastructure, validates it, then destroys it. Run lower layers on every commit, integration tests on PRs to critical paths.

### Card 15
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: Why should you avoid Terraform provisioners (remote-exec, local-exec)?
A: Provisioners run imperative commands that break the declarative model: they are not idempotent, do not appear in `terraform plan`, cannot be rolled back, and create hidden dependencies. Alternatives: pre-baked AMIs with Packer, `user_data` scripts for cloud-init, configuration management tools (Ansible) run separately, or container images that already include required software. Provisioners are a last resort, not a default pattern.

### Card 16
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: You need to rename `aws_instance.web_server` to `aws_instance.application_server` without destroying and recreating the EC2 instance. How?
A: Use `terraform state mv aws_instance.web_server aws_instance.application_server`. This updates the state file to map the new HCL resource name to the same cloud resource ID. Then rename the resource block in your HCL. Run `terraform plan` to confirm no changes are detected. Without `state mv`, Terraform would see a destroy of the old name and create of the new name.

### Card 17
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is OpenTofu and why does it exist?
A: OpenTofu is a community-driven fork of Terraform created after HashiCorp changed Terraform's license from MPL 2.0 (open source) to BSL 1.1 (Business Source License) in August 2023. BSL restricts commercial use in competing SaaS products. OpenTofu is governed by the Linux Foundation, maintains the MPL 2.0 license, and is a CNCF Sandbox project (as of April 2025). It is API-compatible with Terraform and supports all existing providers.

### Card 18
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: Your Terraform state file for a large project takes 5 minutes to plan. What architectural change reduces this?
A: Split the monolithic state into smaller, independent state files per component or service. For example: `networking/`, `compute/`, `data-stores/`, `ml-platform/` -- each with its own backend state path. This reduces blast radius (a change to compute does not re-plan networking) and speeds up plan time. Use `terraform_remote_state` data sources or outputs to share values between components. Trade-off: more moving parts and cross-state dependencies to manage.

### Card 19
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is the purpose of `.terraform.lock.hcl` and should it be committed to Git?
A: `.terraform.lock.hcl` is the dependency lock file that records the exact provider versions and their hashes (checksums). YES, commit it to Git. It ensures every team member and CI/CD pipeline uses identical provider versions, preventing "works on my machine" issues caused by version differences. Run `terraform init -upgrade` to explicitly update provider versions, which updates the lock file.

### Card 20
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: As an AI engineer, you need to provision a SageMaker endpoint, a training instance with GPUs, and an S3 bucket for model artifacts using Terraform. What Terraform resources would you use?
A: `aws_sagemaker_endpoint` + `aws_sagemaker_endpoint_configuration` + `aws_sagemaker_model` for model serving. `aws_instance` with a Deep Learning AMI and GPU instance type (p3/p4/g4dn) for training. `aws_s3_bucket` + `aws_s3_bucket_versioning` for model artifacts. Also need: `aws_iam_role` and `aws_iam_role_policy` for SageMaker execution role, and an `aws_ecr_repository` if using custom training containers.

### Card 21
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is the difference between Terraform workspaces and the directory-per-environment pattern? When would you use each?
A: **Workspaces**: Multiple state files from one config, toggled with `terraform workspace select`. Good for simple variations (dev/staging with same structure). Limitation: same code for all envs, differences only via `terraform.workspace` conditionals. **Directory-per-env**: Separate folders (envs/dev/, envs/prod/) each calling shared modules with different parameters. Better isolation, can have different module versions per env, easier to review. Most production teams prefer directory-per-env for its explicitness and safety.

### Card 22
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What does `terraform apply -target=aws_instance.specific` do, and why should you use it sparingly?
A: `-target` limits the apply to a specific resource and its dependencies, ignoring everything else. Useful for emergency fixes or debugging. Use sparingly because: it bypasses the full dependency graph (may miss related changes), creates state inconsistency if overused, and becomes a crutch that hides poor state architecture. If you need `-target` frequently, your state is probably too monolithic and should be split.

### Card 23
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: How does OPA (Open Policy Agent) integrate with Terraform for policy-as-code enforcement?
A: Run `terraform plan -out=tfplan` then `terraform show -json tfplan > plan.json` to get the plan as JSON. Write OPA policies in Rego that inspect this JSON (e.g., deny resources without required tags, enforce allowed instance types). Use Conftest to evaluate: `conftest test plan.json -p policy/`. Integrate in CI/CD to block applies that violate policies. OPA is vendor-neutral; Sentinel is the HashiCorp-specific alternative for Terraform Cloud/Enterprise.

### Card 24
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: A `terraform apply` fails halfway through creating 10 resources (5 created, 5 failed). What is the state of your infrastructure and how do you recover?
A: Terraform has created 5 resources and recorded them in state. The other 5 do not exist. There is NO automatic rollback -- Terraform does not undo the 5 created resources. To recover: fix the error in your config (or in the cloud account -- e.g., quota limits), then run `terraform apply` again. Terraform will skip the 5 already-created resources and attempt the 5 that failed. This is why the "fix forward" mindset is essential with Terraform.
