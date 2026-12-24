# Automated 3-Tier Web Application Deployment using Azure & Terraform

A production-style 3-tier web application automated with **Terraform (IaC)**, **GitHub Actions CI/CD**, **Azure App Service**, **Azure SQL Database**, **Azure Key Vault**, and **Azure Monitor**.

> **Live UI Preview (Vercel):** [https://azure-3tier-terraform-devops.vercel.app](https://azure-3tier-terraform-devops.vercel.app)
> *(Azure resources are provisioned via Terraform and destroyed after demo/testing to optimize cloud cost; full Azure deployment is documented below.)*

## Architecture Diagram

```mermaid
flowchart LR
    Dev[Developer] -->|git push| GH[GitHub Repo]
    GH -->|Triggers| GHA[GitHub Actions CI/CD]
    GHA -->|Deploy App| Web[Azure App Service - Free F1]
    subgraph Azure[Azure Resource Group - Central India]
        VNet[Azure VNet 10.0.0.0/16]
        VNet --> S1[Web Subnet + NSG]
        VNet --> S2[App Subnet]
        VNet --> S3[DB Subnet]
        Web --> KV[Azure Key Vault]
        Web --> SQL[Azure SQL DB - Basic]
        Web --> Mon[Azure Monitor]
    end
```

## Tech Stack
- **Cloud Provider:** Microsoft Azure (Central India)
- **IaC:** Terraform (`azurerm`, `random`)
- **CI/CD:** GitHub Actions (zero-touch auto-deployment)
- **Compute:** Azure App Service (Linux, Node.js 20, Free F1 SKU)
- **Database:** Azure SQL Database (Basic SKU)
- **Security:** Azure Key Vault (stores SQL credentials securely)
- **Monitoring:** Azure Monitor (Metrics & Logs)

## AWS to Azure Mapping
| Azure Service | AWS Equivalent |
|---|---|
| Virtual Network (VNet) | VPC |
| Network Security Group (NSG) | Security Group |
| Azure App Service | Elastic Beanstalk |
| Azure SQL Database | RDS |
| Azure Key Vault | Secrets Manager |
| Azure Monitor | CloudWatch |

## Screenshots
1. **Local Setup & Structure**  
   ![Setup](docs/screenshots/01-local-setup-and-structure.png)
2. **Local Web App Preview**  
   ![Local App](docs/screenshots/02-local-webapp-preview.png)
3. **Terraform IaC Code**  
   ![Terraform](docs/screenshots/03-terraform-iac-code.png)
4. **Terraform Provisioned Resources**  
   ![Resources](docs/screenshots/04-terraform-apply-output.png)
5. **Live Azure Web App**  
   ![Live App](docs/screenshots/05-live-azure-webapp.png)
6. **Azure Monitor Metrics**  
   ![Monitor](docs/screenshots/06-azure-monitor-metrics.png)

## Cost Control
- Used **Free F1** tier for Azure App Service and **Basic** tier for Azure SQL Database.
- Executed `terraform destroy` / deleted Resource Group after testing and capturing screenshots.

---
**Author:** Poonam Yashwant Asatkar
