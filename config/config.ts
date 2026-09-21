import { Icons } from "@/config";
import { HeroIcons, LinkType, ModalEvents } from "./constants";
import UsefulLinks from "@/useful_links.json";

export enum MenuList {
  ROOT = "root",
  APPS = "apps",
  COMMUNITY = "community",
  INSIGHTS = "insights",
}

export type HeaderMenuItemType = "internal-link" | "external-link" | "button";

export type HeaderMenuItem = {
  id: string;
  labelKey: string;
  type: HeaderMenuItemType;
  href?: string;
  nextList?: MenuList;
};

export type MenuListType = {
  goBack: MenuList | null;
  menu: HeaderMenuItem[];
};

export const Config = {
  heroIcons: {
    default: [{ id: "AristoByte", size: 200 }] as {
      id: keyof typeof Icons;
      size: number;
    }[],
  },
  header: {
    logo: Icons.AristoByte,
    nav: [
      { id: "apps", href: "/apps", labelKey: "header.nav.apps" },
      { id: "community", href: "/community", labelKey: "header.nav.community" },
      { id: "insights", href: "/insights", labelKey: "header.nav.insights" },
      { id: "contact", href: "/contact", labelKey: "header.nav.contact" },
    ],
    menuLists: {
      [MenuList.ROOT]: {
        goBack: null,
        menu: [
          {
            id: "apps",
            labelKey: "header.nav.apps",
            type: "button",
            nextList: MenuList.APPS,
          },
          {
            id: "community",
            labelKey: "header.nav.community",
            type: "button",
            nextList: MenuList.COMMUNITY,
          },
          {
            id: "insights",
            labelKey: "header.nav.insights",
            type: "button",
            nextList: MenuList.INSIGHTS,
          },
          {
            id: "contact",
            labelKey: "header.nav.contact",
            href: "/contact",
            type: "internal-link",
          },
        ],
      },
      [MenuList.APPS]: {
        goBack: MenuList.ROOT,
        menu: [
          {
            id: "apps-overview",
            labelKey: "header.nav.apps-overview",
            href: "/apps",
            type: "internal-link",
          },
          {
            id: "aristobyte-ui",
            labelKey: "header.nav.aristobyte-ui",
            href: "/apps/aristobyte-ui",
            type: "internal-link",
          },
          {
            id: "aristobyte-ui-cli",
            labelKey: "header.nav.aristobyte-ui-cli",
            href: "/apps/aristobyte-ui-cli",
            type: "internal-link",
          },
          {
            id: "aristo-badges",
            labelKey: "header.nav.aristo-badges",
            href: "/apps/aristo-badges",
            type: "internal-link",
          },
          {
            id: "aristo-theme",
            labelKey: "header.nav.aristo-theme",
            href: "/apps/aristo-theme",
            type: "internal-link",
          },
          {
            id: "aristo-repo",
            labelKey: "header.nav.aristo-repo",
            href: "/apps/aristo-repo",
            type: "internal-link",
          },
        ],
      },
      [MenuList.COMMUNITY]: {
        goBack: MenuList.ROOT,
        menu: [
          {
            id: "community-overview",
            labelKey: "header.nav.community-overview",
            href: "/community",
            type: "internal-link",
          },
          {
            id: "community-contribute",
            labelKey: "header.nav.community-contribute",
            href: "/community/contribute",
            type: "internal-link",
          },
          {
            id: "community-discussions",
            labelKey: "header.nav.community-discussions",
            href: "/community/discussions",
            type: "internal-link",
          },
          {
            id: "community-showcase",
            labelKey: "header.nav.community-showcase",
            href: "/community/showcase",
            type: "internal-link",
          },
          {
            id: "community-resources",
            labelKey: "header.nav.community-resources",
            href: "/community/resources",
            type: "internal-link",
          },
        ],
      },
      [MenuList.INSIGHTS]: {
        goBack: MenuList.ROOT,
        menu: [
          {
            id: "insights-overview",
            labelKey: "header.nav.insights-overview",
            href: "/insights",
            type: "internal-link",
          },
          {
            id: "insights-engineering-notes",
            labelKey: "header.nav.insights-engineering-notes",
            href: "/insights/engineering-notes",
            type: "internal-link",
          },
          {
            id: "insights-case-studies",
            labelKey: "header.nav.insights-case-studies",
            href: "/insights/case-studies",
            type: "internal-link",
          },
          {
            id: "insights-open-source-radar",
            labelKey: "header.nav.insights-open-source-radar",
            href: "/insights/open-source-radar",
            type: "internal-link",
          },
        ],
      },
    } as Record<MenuList, MenuListType>,
  },
  home: {
    hero: {
      icon: Icons.AristoByte,
      links: [
        {
          id: "get-started",
          href: "features",
          type: LinkType.SCROLL_LINK,
          labelKey: "home.hero.links.get-started",
        },
      ],
    },
    services: {
      cards: [
        {
          id: "product-strategy",
          titleKey: "home.services.cards.product-strategy.title",
          mobileTitleKey: "home.services.cards.product-strategy.mobileTitle",
          descriptionKey: "home.services.cards.product-strategy.description",
          previewDescriptionKey:
            "home.services.cards.product-strategy.previewDescription",
          image: "/images/icons/product-strategy.png",
          iconName: "CompassOutline",
        },
        {
          id: "ui-ux",
          titleKey: "home.services.cards.ui-ux.title",
          mobileTitleKey: "home.services.cards.ui-ux.mobileTitle",
          descriptionKey: "home.services.cards.ui-ux.description",
          previewDescriptionKey: "home.services.cards.ui-ux.previewDescription",
          image: "/images/icons/ux-ui-designs.png",
          iconName: "PaletteOutline",
        },
        {
          id: "web-platforms",
          titleKey: "home.services.cards.web-platforms.title",
          mobileTitleKey: "home.services.cards.web-platforms.mobileTitle",
          descriptionKey: "home.services.cards.web-platforms.description",
          previewDescriptionKey:
            "home.services.cards.web-platforms.previewDescription",
          image: "/images/icons/web-platforms.png",
          iconName: "Web",
        },
        {
          id: "mobile-experiences",
          titleKey: "home.services.cards.mobile-experiences.title",
          mobileTitleKey: "home.services.cards.mobile-experiences.mobileTitle",
          descriptionKey: "home.services.cards.mobile-experiences.description",
          previewDescriptionKey:
            "home.services.cards.mobile-experiences.previewDescription",
          image: "/images/icons/mobile-experience.png",
          iconName: "Cellphone",
        },
        {
          id: "ai-automation",
          titleKey: "home.services.cards.ai-automation.title",
          mobileTitleKey: "home.services.cards.ai-automation.mobileTitle",
          descriptionKey: "home.services.cards.ai-automation.description",
          previewDescriptionKey:
            "home.services.cards.ai-automation.previewDescription",
          image: "/images/icons/ai-automation.png",
          iconName: "RobotOutline",
        },
        {
          id: "devops-growth",
          titleKey: "home.services.cards.devops-growth.title",
          mobileTitleKey: "home.services.cards.devops-growth.mobileTitle",
          descriptionKey: "home.services.cards.devops-growth.description",
          previewDescriptionKey:
            "home.services.cards.devops-growth.previewDescription",
          image: "/images/icons/devops-growth.png",
          iconName: "InfinityLoop",
        },
      ],
    },
    process: {
      steps: [
        {
          id: "discovery",
          titleKey: "home.process.steps.discovery.title",
          descriptionKey: "home.process.steps.discovery.description",
        },
        {
          id: "design",
          titleKey: "home.process.steps.design.title",
          descriptionKey: "home.process.steps.design.description",
        },
        {
          id: "build",
          titleKey: "home.process.steps.build.title",
          descriptionKey: "home.process.steps.build.description",
        },
        {
          id: "launch",
          titleKey: "home.process.steps.launch.title",
          descriptionKey: "home.process.steps.launch.description",
        },
      ],
    },
    stack: {
      groups: [
        {
          id: "frontend-product",
          titleKey: "home.stack.groups.frontend-product.title",
          descriptionKey: "home.stack.groups.frontend-product.description",
          items: [
            { id: "next-js", labelKey: "home.stack.items.next-js" },
            { id: "react", labelKey: "home.stack.items.react" },
            { id: "typescript", labelKey: "home.stack.items.typescript" },
            { id: "javascript", labelKey: "home.stack.items.javascript" },
            { id: "redux", labelKey: "home.stack.items.redux" },
            { id: "html5", labelKey: "home.stack.items.html5" },
            { id: "css3", labelKey: "home.stack.items.css3" },
            { id: "sass", labelKey: "home.stack.items.sass" },
            { id: "less", labelKey: "home.stack.items.less" },
            { id: "bootstrap", labelKey: "home.stack.items.bootstrap" },
            { id: "graphql", labelKey: "home.stack.items.graphql" },
            { id: "rest-api", labelKey: "home.stack.items.rest-api" },
            { id: "webpack", labelKey: "home.stack.items.webpack" },
            { id: "babel", labelKey: "home.stack.items.babel" },
            { id: "vite", labelKey: "home.stack.items.vite" },
          ],
        },
        {
          id: "backend-data",
          titleKey: "home.stack.groups.backend-data.title",
          descriptionKey: "home.stack.groups.backend-data.description",
          items: [
            { id: "node-js", labelKey: "home.stack.items.node-js" },
            { id: "express-js", labelKey: "home.stack.items.express-js" },
            { id: "socket-io", labelKey: "home.stack.items.socket-io" },
            { id: "python", labelKey: "home.stack.items.python" },
            { id: "django", labelKey: "home.stack.items.django" },
            { id: "go", labelKey: "home.stack.items.go" },
            { id: "java", labelKey: "home.stack.items.java" },
            { id: "c-plus-plus", labelKey: "home.stack.items.c-plus-plus" },
            { id: "c-sharp", labelKey: "home.stack.items.c-sharp" },
            { id: "dotnet", labelKey: "home.stack.items.dotnet" },
            { id: "postgresql", labelKey: "home.stack.items.postgresql" },
            { id: "mongodb", labelKey: "home.stack.items.mongodb" },
            { id: "mariadb", labelKey: "home.stack.items.mariadb" },
            { id: "redis", labelKey: "home.stack.items.redis" },
            { id: "numpy", labelKey: "home.stack.items.numpy" },
            { id: "pandas", labelKey: "home.stack.items.pandas" },
            { id: "matlab", labelKey: "home.stack.items.matlab" },
            { id: "latex", labelKey: "home.stack.items.latex" },
          ],
        },
        {
          id: "mobile-cross-platform",
          titleKey: "home.stack.groups.mobile-cross-platform.title",
          descriptionKey: "home.stack.groups.mobile-cross-platform.description",
          items: [
            { id: "react-native", labelKey: "home.stack.items.react-native" },
            { id: "swift", labelKey: "home.stack.items.swift" },
            { id: "kotlin", labelKey: "home.stack.items.kotlin" },
          ],
        },
        {
          id: "devops-cloud-observability",
          titleKey: "home.stack.groups.devops-cloud-observability.title",
          descriptionKey:
            "home.stack.groups.devops-cloud-observability.description",
          items: [
            { id: "docker", labelKey: "home.stack.items.docker" },
            { id: "aws", labelKey: "home.stack.items.aws" },
            { id: "terraform", labelKey: "home.stack.items.terraform" },
            { id: "ansible", labelKey: "home.stack.items.ansible" },
            { id: "jenkins", labelKey: "home.stack.items.jenkins" },
            { id: "splunk", labelKey: "home.stack.items.splunk" },
            { id: "vercel", labelKey: "home.stack.items.vercel" },
            { id: "heroku", labelKey: "home.stack.items.heroku" },
            { id: "git", labelKey: "home.stack.items.git" },
            { id: "github", labelKey: "home.stack.items.github" },
            { id: "gitlab", labelKey: "home.stack.items.gitlab" },
            { id: "bash", labelKey: "home.stack.items.bash" },
          ],
        },
        {
          id: "delivery-testing-tooling",
          titleKey: "home.stack.groups.delivery-testing-tooling.title",
          descriptionKey:
            "home.stack.groups.delivery-testing-tooling.description",
          items: [
            { id: "npm", labelKey: "home.stack.items.npm" },
            { id: "pnpm", labelKey: "home.stack.items.pnpm" },
            { id: "turborepo", labelKey: "home.stack.items.turborepo" },
            { id: "jest", labelKey: "home.stack.items.jest" },
            { id: "playwright", labelKey: "home.stack.items.playwright" },
            { id: "cypress", labelKey: "home.stack.items.cypress" },
            { id: "vitest", labelKey: "home.stack.items.vitest" },
            { id: "postman", labelKey: "home.stack.items.postman" },
            { id: "jupyter", labelKey: "home.stack.items.jupyter" },
          ],
        },
        {
          id: "design-creative",
          titleKey: "home.stack.groups.design-creative.title",
          descriptionKey: "home.stack.groups.design-creative.description",
          items: [
            { id: "figma", labelKey: "home.stack.items.figma" },
            { id: "sketch", labelKey: "home.stack.items.sketch" },
            { id: "photoshop", labelKey: "home.stack.items.photoshop" },
            {
              id: "lightroom-classic",
              labelKey: "home.stack.items.lightroom-classic",
            },
            { id: "illustrator", labelKey: "home.stack.items.illustrator" },
            { id: "premiere-pro", labelKey: "home.stack.items.premiere-pro" },
            {
              id: "davinci-resolve",
              labelKey: "home.stack.items.davinci-resolve",
            },
            { id: "blender", labelKey: "home.stack.items.blender" },
            { id: "gimp", labelKey: "home.stack.items.gimp" },
          ],
        },
        {
          id: "ai-llm-stack",
          titleKey: "home.stack.groups.ai-llm-stack.title",
          descriptionKey: "home.stack.groups.ai-llm-stack.description",
          items: [
            { id: "openai-api", labelKey: "home.stack.items.openai-api" },
            { id: "chatgpt", labelKey: "home.stack.items.chatgpt" },
            {
              id: "github-copilot",
              labelKey: "home.stack.items.github-copilot",
            },
            { id: "cursor", labelKey: "home.stack.items.cursor" },
            { id: "claude", labelKey: "home.stack.items.claude" },
            { id: "gemini", labelKey: "home.stack.items.gemini" },
            { id: "perplexity", labelKey: "home.stack.items.perplexity" },
            { id: "hugging-face", labelKey: "home.stack.items.hugging-face" },
            { id: "langchain", labelKey: "home.stack.items.langchain" },
            { id: "ollama", labelKey: "home.stack.items.ollama" },
            { id: "vercel-ai-sdk", labelKey: "home.stack.items.vercel-ai-sdk" },
          ],
        },
      ],
    },
    features: {
      cards: [
        {
          id: "modular-by-design",
          icon: "Puzzle",
          titleKey: "home.features.cards.modular-by-design.title",
          descriptionKey: "home.features.cards.modular-by-design.description",
        },
        {
          id: "plug-and-play-integration",
          icon: "Plug",
          titleKey: "home.features.cards.plug-and-play-integration.title",
          descriptionKey:
            "home.features.cards.plug-and-play-integration.description",
        },
        {
          id: "lightning-performance",
          icon: "Zap",
          titleKey: "home.features.cards.lightning-performance.title",
          descriptionKey:
            "home.features.cards.lightning-performance.description",
        },
        {
          id: "future-proof-stack",
          icon: "Dna",
          titleKey: "home.features.cards.future-proof-stack.title",
          descriptionKey: "home.features.cards.future-proof-stack.description",
        },
      ],
    },
    community: {
      links: [
        {
          id: "github",
          href: UsefulLinks.github,
          labelKey: "home.community.links.github",
          iconName: "GithubBrand",
        },
        {
          id: "open-collective",
          href: UsefulLinks["open-collective"],
          labelKey: "home.community.links.open-collective",
          iconName: "OpenCollective",
        },
        {
          id: "patreon",
          href: UsefulLinks.patreon,
          labelKey: "home.community.links.patreon",
          iconName: "PatreonSimple",
        },
        {
          id: "stackoverflow",
          href: UsefulLinks.stackoverflow,
          labelKey: "home.community.links.stackoverflow",
          iconName: "StackOverflowBrand",
        },
      ],
    },
    uiComponentsPreview: {
      links: [
        {
          href: "/apps/aristobyte-ui",
          labelKey: "home.ui-components-preview.link",
          appearance: "button" as const,
        },
      ],
    },
  },
  ui: {
    hero: {
      icon: Icons.AristoByteUI,
      links: [
        {
          id: "docoumentation",
          href: "https://ui.aristobyte.com",
          type: LinkType.NEXT_LINK,
          labelKey: "ui.hero.links.docoumentation",
        },
      ],
    },
    video: {
      src: "https://www.youtube.com/embed/aKAhw2RkZfA",
      titleKey: "ui.overview.video-title",
      allow:
        "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
      referrerPolicy: "strict-origin-when-cross-origin" as const,
      allowFullScreen: true,
    },
    suite: {
      icons: [
        {
          type: HeroIcons.COMPONENT as const,
          id: "AristoByteUI" as const,
          size: 65,
        },
      ],
      links: [
        {
          id: "documentation",
          href: UsefulLinks["aristobyte-ui-documentation-website"],
          labelKey: "ui.suite.links.documentation",
          iconName: "BookOpenVariant",
        },
        {
          id: "github-org",
          href: UsefulLinks["aristobyte-ui-github-organisation"],
          labelKey: "ui.suite.links.github-org",
          iconName: "GithubBrand",
        },
        {
          id: "github-project",
          href: UsefulLinks["aristobyte-ui-github-project"],
          labelKey: "ui.suite.links.github-project",
          iconName: "SourceRepository",
        },
        {
          id: "npm-packages",
          href: UsefulLinks["aristobyte-ui-npm-registry-packages"],
          labelKey: "ui.suite.links.npm-packages",
          iconName: "NpmSimple",
        },
        {
          id: "releases",
          href: UsefulLinks["aristobyte-ui-github-repo-releases"],
          labelKey: "ui.suite.links.releases",
          iconName: "TagOutline",
        },
        {
          id: "gh-packages",
          href: UsefulLinks["aristobyte-ui-github-pages-registry-packages"],
          labelKey: "ui.suite.links.gh-packages",
          iconName: "PackageVariant",
        },
        {
          id: "open-collective",
          href: UsefulLinks["aristobyte-ui-open-collective"],
          labelKey: "ui.suite.links.open-collective",
          iconName: "OpenCollective",
        },
        {
          id: "discussions",
          href: "https://github.com/orgs/aristobyte-ui/discussions",
          labelKey: "ui.suite.links.discussions",
          iconName: "MessageTextOutline",
        },
      ],
    },
  },
  apps: {
    heroIcons: {
      default: [{ id: "AristoByte", size: 200 }],
      "aristobyte-ui": [{ id: "AristoByteUI", size: 300 }],
      "aristobyte-ui-cli": [{ id: "AristoByteUICLI", size: 200 }],
      "aristo-badges": [{ id: "AristoBadges", size: 280 }],
      "aristo-repo": [{ id: "AristoRepo", size: 280 }],
      "aristo-theme": [{ id: "AristoByte", size: 200 }],
    } as { [namespace: string]: { id: keyof typeof Icons; size: number }[] },
    hero: {
      icon: Icons.AristoByte,
      links: [],
    },
    productCategories: [
      {
        id: "all",
        labelKey: "apps.products.categories.all",
      },
      {
        id: "web",
        labelKey: "apps.products.categories.web",
      },
      {
        id: "mobile",
        labelKey: "apps.products.categories.mobile",
      },
      {
        id: "packages",
        labelKey: "apps.products.categories.packages",
      },
      {
        id: "cli",
        labelKey: "apps.products.categories.cli",
      },
      {
        id: "vs-code",
        labelKey: "apps.products.categories.vs-code",
      },
    ],
    productsEmptyMessageBox: {
      type: "info" as const,
      titleKey: "apps.products.categories.empty-title",
      descriptionKey: "apps.products.categories.empty-description",
    },
    products: [
      {
        id: "aristobyte-ui",
        imageSrc: "/images/logos/aristobyte-ui.png",
        href: "/apps/aristobyte-ui",
        status: "building" as const,
        statusKey: "apps.products.status.building",
        titleKey: "apps.products.items.aristobyte-ui.title",
        authorKey: "apps.products.author.team",
        descriptionKey: "apps.products.items.aristobyte-ui.description",
        modalEvent: ModalEvents.AppsProductDetails,
        modalPayload: { productId: "aristobyte-ui" as const },
        actionLabelKey: "apps.products.cardAction",
        categoryIds: ["web", "packages"],
      },
      {
        id: "aristobyte-ui-cli",
        imageSrc: "/images/logos/aristobyte-ui-cli.png",
        href: "/apps/aristobyte-ui-cli",
        status: "building" as const,
        statusKey: "apps.products.status.building",
        titleKey: "apps.products.items.aristobyte-ui-cli.title",
        authorKey: "apps.products.author.team",
        descriptionKey: "apps.products.items.aristobyte-ui-cli.description",
        modalEvent: ModalEvents.AppsProductDetails,
        modalPayload: { productId: "aristobyte-ui-cli" as const },
        actionLabelKey: "apps.products.cardAction",
        categoryIds: ["packages", "cli"],
      },
      {
        id: "aristo-badges",
        imageSrc: "/images/logos/aristo-badges.png",
        href: "/apps/aristo-badges",
        status: "live" as const,
        statusKey: "apps.products.status.live",
        titleKey: "apps.products.items.aristo-badges.title",
        authorKey: "apps.products.author.team",
        descriptionKey: "apps.products.items.aristo-badges.description",
        modalEvent: ModalEvents.AppsProductDetails,
        modalPayload: { productId: "aristo-badges" as const },
        actionLabelKey: "apps.products.cardAction",
        categoryIds: ["web", "packages", "cli"],
      },
      {
        id: "aristo-theme",
        imageSrc: "/images/logos/aristo-theme.png",
        href: "/apps/aristo-theme",
        status: "live" as const,
        statusKey: "apps.products.status.live",
        titleKey: "apps.products.items.aristo-theme.title",
        authorKey: "apps.products.author.team",
        descriptionKey: "apps.products.items.aristo-theme.description",
        modalEvent: ModalEvents.AppsProductDetails,
        modalPayload: { productId: "aristo-theme" as const },
        actionLabelKey: "apps.products.cardAction",
        categoryIds: ["vs-code"],
      },
      {
        id: "aristo-repo",
        imageSrc: "/images/logos/aristo-repo.png",
        href: "/apps/aristo-repo",
        status: "beta" as const,
        statusKey: "apps.products.status.beta",
        titleKey: "apps.products.items.aristo-repo.title",
        authorKey: "apps.products.author.team",
        descriptionKey: "apps.products.items.aristo-repo.description",
        modalEvent: ModalEvents.AppsProductDetails,
        modalPayload: { productId: "aristo-repo" as const },
        actionLabelKey: "apps.products.cardAction",
        categoryIds: ["web"],
      },
    ],
    pages: {
      "aristobyte-ui": {
        details: {
          titleKey: "apps.products.pages.aristobyte-ui.details.title",
          descriptionKey:
            "apps.products.pages.aristobyte-ui.details.description",
          links: [
            {
              appearance: "pill" as const,
              icon: "BookOpenVariant",
              labelKey: "apps.products.pages.aristobyte-ui.details.links.docs",
              href: UsefulLinks["aristobyte-ui-documentation-website"],
            },
            {
              appearance: "pill" as const,
              icon: "GithubBrand",
              labelKey:
                "apps.products.pages.aristobyte-ui.details.links.github",
              href: UsefulLinks["aristobyte-ui-github-project"],
            },
            {
              appearance: "pill" as const,
              icon: "NpmSimple",
              labelKey: "apps.products.pages.aristobyte-ui.details.links.npm",
              href: UsefulLinks["aristobyte-ui-npm-registry-packages"],
            },
            {
              appearance: "pill" as const,
              icon: "ForumOutline",
              labelKey:
                "apps.products.pages.aristobyte-ui.details.links.discussions",
              href: "https://github.com/orgs/aristobyte-ui/discussions",
            },
          ],
          features: [
            {
              id: "system-scale",
              titleKey:
                "apps.products.pages.aristobyte-ui.details.features.system-scale.title",
              descriptionKey:
                "apps.products.pages.aristobyte-ui.details.features.system-scale.description",
            },
            {
              id: "tokens-themed",
              titleKey:
                "apps.products.pages.aristobyte-ui.details.features.tokens-themed.title",
              descriptionKey:
                "apps.products.pages.aristobyte-ui.details.features.tokens-themed.description",
            },
            {
              id: "tooling-ready",
              titleKey:
                "apps.products.pages.aristobyte-ui.details.features.tooling-ready.title",
              descriptionKey:
                "apps.products.pages.aristobyte-ui.details.features.tooling-ready.description",
            },
          ],
        },
      },
      "aristobyte-ui-cli": {
        details: {
          icons: [
            {
              type: HeroIcons.COMPONENT as const,
              id: "AristoByteUICLI" as const,
              size: 65,
            },
          ],
          titleKey: "apps.products.pages.aristobyte-ui-cli.details.title",
          descriptionKey:
            "apps.products.pages.aristobyte-ui-cli.details.description",
          links: [
            {
              appearance: "pill" as const,
              icon: "BookOpenVariant",
              labelKey:
                "apps.products.pages.aristobyte-ui-cli.details.links.cli-docs",
              href: "https://ui.aristobyte.com/get-started/aristobyte-ui-cli",
            },
            {
              appearance: "pill" as const,
              icon: "PackageVariant",
              labelKey:
                "apps.products.pages.aristobyte-ui-cli.details.links.gh-package-cli",
              href: "https://github.com/aristobyte-ui/aristobyte-ui/pkgs/npm/cli",
            },
            {
              appearance: "pill" as const,
              icon: "GithubBrand",
              labelKey:
                "apps.products.pages.aristobyte-ui-cli.details.links.source-code",
              href: "https://github.com/aristobyte-ui/aristobyte-ui/tree/master/packages/cli",
            },
            {
              appearance: "pill" as const,
              icon: "NpmSimple",
              labelKey:
                "apps.products.pages.aristobyte-ui-cli.details.links.npm",
              href: "https://www.npmjs.com/package/@aristobyte-ui/cli",
            },
            {
              appearance: "pill" as const,
              icon: "GithubBrand",
              labelKey:
                "apps.products.pages.aristobyte-ui-cli.details.links.github-org",
              href: UsefulLinks["aristobyte-ui-github-organisation"],
            },
            {
              appearance: "pill" as const,
              icon: "ForumOutline",
              labelKey:
                "apps.products.pages.aristobyte-ui-cli.details.links.discussions",
              href: "https://github.com/orgs/aristobyte-ui/discussions",
            },
            {
              appearance: "pill" as const,
              icon: "TagOutline",
              labelKey:
                "apps.products.pages.aristobyte-ui-cli.details.links.releases",
              href: UsefulLinks["aristobyte-ui-github-repo-releases"],
            },
            {
              appearance: "pill" as const,
              icon: "OpenCollective",
              labelKey:
                "apps.products.pages.aristobyte-ui-cli.details.links.open-collective",
              href: UsefulLinks["aristobyte-ui-open-collective"],
            },
          ],
          features: [
            {
              id: "scaffold-fast",
              titleKey:
                "apps.products.pages.aristobyte-ui-cli.details.features.scaffold-fast.title",
              descriptionKey:
                "apps.products.pages.aristobyte-ui-cli.details.features.scaffold-fast.description",
            },
            {
              id: "package-aware",
              titleKey:
                "apps.products.pages.aristobyte-ui-cli.details.features.package-aware.title",
              descriptionKey:
                "apps.products.pages.aristobyte-ui-cli.details.features.package-aware.description",
            },
            {
              id: "team-consistency",
              titleKey:
                "apps.products.pages.aristobyte-ui-cli.details.features.team-consistency.title",
              descriptionKey:
                "apps.products.pages.aristobyte-ui-cli.details.features.team-consistency.description",
            },
          ],
        },
      },
      "aristo-badges": {
        details: {
          titleKey: "apps.products.pages.aristo-badges.details.title",
          descriptionKey:
            "apps.products.pages.aristo-badges.details.description",
          links: [
            {
              appearance: "pill" as const,
              icon: "Web",
              labelKey:
                "apps.products.pages.aristo-badges.details.links.website",
              href: "https://badges.aristobyte.com",
            },
            {
              appearance: "pill" as const,
              icon: "GithubBrand",
              labelKey:
                "apps.products.pages.aristo-badges.details.links.github",
              href: "https://github.com/aristobyte-ui/aristo-badges",
            },
            {
              appearance: "pill" as const,
              icon: "SourceBranch",
              labelKey:
                "apps.products.pages.aristo-badges.details.links.issues",
              href: "https://github.com/aristobyte-ui/aristo-badges/issues",
            },
            {
              appearance: "pill" as const,
              icon: "TagOutline",
              labelKey:
                "apps.products.pages.aristo-badges.details.links.releases",
              href: "https://github.com/aristobyte-ui/aristo-badges/releases",
            },
            {
              appearance: "pill" as const,
              icon: "NpmSimple",
              labelKey: "apps.products.pages.aristo-badges.details.links.npm",
              href: "https://www.npmjs.com/search?q=aristo-badges",
            },
            {
              appearance: "pill" as const,
              icon: "ForumOutline",
              labelKey:
                "apps.products.pages.aristo-badges.details.links.discussions",
              href: "https://github.com/orgs/aristobyte-ui/discussions",
            },
          ],
          features: [
            {
              id: "readme-focused",
              titleKey:
                "apps.products.pages.aristo-badges.details.features.readme-focused.title",
              descriptionKey:
                "apps.products.pages.aristo-badges.details.features.readme-focused.description",
            },
            {
              id: "svg-native",
              titleKey:
                "apps.products.pages.aristo-badges.details.features.svg-native.title",
              descriptionKey:
                "apps.products.pages.aristo-badges.details.features.svg-native.description",
            },
            {
              id: "composable",
              titleKey:
                "apps.products.pages.aristo-badges.details.features.composable.title",
              descriptionKey:
                "apps.products.pages.aristo-badges.details.features.composable.description",
            },
          ],
        },
      },
      "aristo-repo": {
        details: {
          titleKey: "apps.products.pages.aristo-repo.details.title",
          descriptionKey: "apps.products.pages.aristo-repo.details.description",
          links: [
            {
              appearance: "pill" as const,
              icon: "GithubBrand",
              labelKey:
                "apps.products.pages.aristo-repo.details.links.github-repo",
              href: "https://github.com/aristobyte-ui/aristo-repo",
            },
            {
              appearance: "pill" as const,
              icon: "SourceRepository",
              labelKey:
                "apps.products.pages.aristo-repo.details.links.aristobyte-github-org",
              href: "https://github.com/aristobyte",
            },
            {
              appearance: "pill" as const,
              icon: "SourceBranch",
              labelKey: "apps.products.pages.aristo-repo.details.links.issues",
              href: "https://github.com/aristobyte-ui/aristo-repo/issues",
            },
            {
              appearance: "pill" as const,
              icon: "TagOutline",
              labelKey:
                "apps.products.pages.aristo-repo.details.links.releases",
              href: "https://github.com/aristobyte-ui/aristo-repo/releases",
            },
            {
              appearance: "pill" as const,
              icon: "ForumOutline",
              labelKey:
                "apps.products.pages.aristo-repo.details.links.discussions",
              href: "https://github.com/orgs/aristobyte/discussions",
            },
            {
              appearance: "pill" as const,
              icon: "ViewGridOutline",
              labelKey: "apps.products.pages.aristo-repo.details.links.project",
              href: "https://github.com/orgs/aristobyte-ui/projects/2/views/1?filterQuery=",
            },
          ],
          features: [
            {
              id: "repository-pulse",
              titleKey:
                "apps.products.pages.aristo-repo.details.features.repository-pulse.title",
              descriptionKey:
                "apps.products.pages.aristo-repo.details.features.repository-pulse.description",
            },
            {
              id: "maintainer-workflows",
              titleKey:
                "apps.products.pages.aristo-repo.details.features.maintainer-workflows.title",
              descriptionKey:
                "apps.products.pages.aristo-repo.details.features.maintainer-workflows.description",
            },
            {
              id: "execution-visibility",
              titleKey:
                "apps.products.pages.aristo-repo.details.features.execution-visibility.title",
              descriptionKey:
                "apps.products.pages.aristo-repo.details.features.execution-visibility.description",
            },
          ],
        },
      },
      "aristo-theme": {
        details: {
          icons: [
            {
              id: "apps-pages-aristo-theme",
              type: HeroIcons.IMAGE as const,
              src: "/images/logos/aristo-theme.png",
            },
          ],
          titleKey: "apps.products.pages.aristo-theme.details.title",
          descriptionKey:
            "apps.products.pages.aristo-theme.details.description",
          links: [
            {
              appearance: "pill" as const,
              icon: "VisualStudioCode",
              labelKey: "apps.products.pages.aristo-theme.details.links.vsce",
              href: "https://marketplace.visualstudio.com/items?itemName=aristobyte.aristo-theme-vscode-color-theme",
            },
            {
              appearance: "pill" as const,
              icon: "ApplicationBracesOutline",
              labelKey: "apps.products.pages.aristo-theme.details.links.ovsx",
              href: "https://open-vsx.org/extension/aristobyte/aristo-theme-vscode-color-theme",
            },
            {
              appearance: "pill" as const,
              icon: "GithubBrand",
              labelKey: "apps.products.pages.aristo-theme.details.links.github",
              href: "https://github.com/aristobyte/aristo-theme-vscode-extension",
            },
            {
              appearance: "pill" as const,
              icon: "SourceBranch",
              labelKey: "apps.products.pages.aristo-theme.details.links.issues",
              href: "https://github.com/aristobyte/aristo-theme-vscode-extension/issues",
            },
            {
              appearance: "pill" as const,
              icon: "TagOutline",
              labelKey:
                "apps.products.pages.aristo-theme.details.links.releases",
              href: "https://github.com/aristobyte/aristo-theme-vscode-extension/releases",
            },
            {
              appearance: "pill" as const,
              icon: "PaletteOutline",
              labelKey:
                "apps.products.pages.aristo-theme.details.links.marketplace-publisher",
              href: "https://marketplace.visualstudio.com/publishers/aristobyte",
            },
          ],
          features: [
            {
              id: "readability",
              titleKey:
                "apps.products.pages.aristo-theme.details.features.readability.title",
              descriptionKey:
                "apps.products.pages.aristo-theme.details.features.readability.description",
            },
            {
              id: "minimalism",
              titleKey:
                "apps.products.pages.aristo-theme.details.features.minimalism.title",
              descriptionKey:
                "apps.products.pages.aristo-theme.details.features.minimalism.description",
            },
            {
              id: "long-sessions",
              titleKey:
                "apps.products.pages.aristo-theme.details.features.long-sessions.title",
              descriptionKey:
                "apps.products.pages.aristo-theme.details.features.long-sessions.description",
            },
          ],
        },
      },
    },
    roadmap: {
      items: [
        {
          id: "productivity",
          titleKey: "apps.roadmap.items.productivity.title",
          descriptionKey: "apps.roadmap.items.productivity.description",
        },
        {
          id: "creative",
          titleKey: "apps.roadmap.items.creative.title",
          descriptionKey: "apps.roadmap.items.creative.description",
        },
        {
          id: "automation",
          titleKey: "apps.roadmap.items.automation.title",
          descriptionKey: "apps.roadmap.items.automation.description",
        },
        {
          id: "community-tools",
          titleKey: "apps.roadmap.items.community-tools.title",
          descriptionKey: "apps.roadmap.items.community-tools.description",
        },
      ],
    },
    highlights: {
      icons: [
        {
          type: HeroIcons.IMAGE as const,
          id: "apps-higlights-aristo-bot",
          src: "images/aristobot/aristobot-transparent.png",
          alt: "Aristo Bot",
          size: 200,
        },
      ],
      links: [
        {
          labelKey: "apps.highlights.button",
          href: "https://github.com/apps/aristo-bot",
          appearance: "button" as const,
        },
      ],
    },
  },
  community: {
    hero: {
      icon: Icons.AristoByte,
      links: [
        {
          id: "github-discussions",
          href: "https://github.com/orgs/aristobyte-team/discussions",
          type: LinkType.NEXT_LINK,
          labelKey: "community.hero.links.github-discussions",
        },
        {
          id: "aristobyte-board",
          href: "https://github.com/orgs/aristobyte-ui/projects/2/views/1?filterQuery=",
          type: LinkType.NEXT_LINK,
          labelKey: "community.hero.links.aristobyte-board",
        },
        {
          id: "open-collective",
          href: "https://opencollective.com/aristobyte-ui",
          type: LinkType.NEXT_LINK,
          labelKey: "community.hero.links.open-collective",
        },
      ],
    },
    links: [
      {
        id: "github",
        href: UsefulLinks.github,
        labelKey: "community.resources.links.github",
        iconName: "GithubBrand",
      },
      {
        id: "aristobyte-ui-org",
        href: UsefulLinks["aristobyte-ui-github-organisation"],
        labelKey: "community.resources.links.aristobyte-ui-org",
        iconName: "SourceRepository",
      },
      {
        id: "aristobyte-ui-packages",
        href: UsefulLinks["aristobyte-ui-npm-registry-packages"],
        labelKey: "community.resources.links.aristobyte-ui-packages",
        iconName: "PackageVariant",
      },
      {
        id: "open-collective",
        href: UsefulLinks["open-collective"],
        labelKey: "community.resources.links.open-collective",
        iconName: "OpenCollective",
      },
    ],
    overview: [
      {
        id: "contribute",
        href: "/community/contribute",
        titleKey: "community.overview.items.contribute.title",
        descriptionKey: "community.overview.items.contribute.description",
        actionKey: "community.overview.items.contribute.action",
      },
      {
        id: "discussions",
        href: "/community/discussions",
        titleKey: "community.overview.items.discussions.title",
        descriptionKey: "community.overview.items.discussions.description",
        actionKey: "community.overview.items.discussions.action",
      },
      {
        id: "showcase",
        href: "/community/showcase",
        titleKey: "community.overview.items.showcase.title",
        descriptionKey: "community.overview.items.showcase.description",
        actionKey: "community.overview.items.showcase.action",
      },
      {
        id: "resources",
        href: "/community/resources",
        titleKey: "community.overview.items.resources.title",
        descriptionKey: "community.overview.items.resources.description",
        actionKey: "community.overview.items.resources.action",
      },
    ],
    contribute: [
      {
        id: "issues",
        href: "https://github.com/aristobyte/aristobyte.com/issues",
        titleKey: "community.contribute.items.issues.title",
        descriptionKey: "community.contribute.items.issues.description",
        actionKey: "community.contribute.items.issues.action",
      },
      {
        id: "docs",
        href: "/apps/aristobyte-ui",
        titleKey: "community.contribute.items.docs.title",
        descriptionKey: "community.contribute.items.docs.description",
        actionKey: "community.contribute.items.docs.action",
      },
      {
        id: "sponsor",
        href: UsefulLinks["open-collective"],
        titleKey: "community.contribute.items.sponsor.title",
        descriptionKey: "community.contribute.items.sponsor.description",
        actionKey: "community.contribute.items.sponsor.action",
      },
      {
        id: "contact",
        href: "/contact",
        titleKey: "community.contribute.items.contact.title",
        descriptionKey: "community.contribute.items.contact.description",
        actionKey: "community.contribute.items.contact.action",
      },
    ],
    discussions: [
      {
        id: "github",
        href: "https://github.com/orgs/aristobyte/discussions",
        titleKey: "community.discussions.items.github.title",
        descriptionKey: "community.discussions.items.github.description",
        actionKey: "community.discussions.items.github.action",
      },
      {
        id: "stackoverflow",
        href: UsefulLinks.stackoverflow,
        titleKey: "community.discussions.items.stackoverflow.title",
        descriptionKey: "community.discussions.items.stackoverflow.description",
        actionKey: "community.discussions.items.stackoverflow.action",
      },
      {
        id: "linkedin",
        href: UsefulLinks["linked-in-page"],
        titleKey: "community.discussions.items.linkedin.title",
        descriptionKey: "community.discussions.items.linkedin.description",
        actionKey: "community.discussions.items.linkedin.action",
      },
      {
        id: "instagram",
        href: UsefulLinks["instagram-page"],
        titleKey: "community.discussions.items.instagram.title",
        descriptionKey: "community.discussions.items.instagram.description",
        actionKey: "community.discussions.items.instagram.action",
      },
    ],
    showcase: [
      {
        id: "ui",
        href: "/apps/aristobyte-ui",
        titleKey: "community.showcase.items.ui.title",
        descriptionKey: "community.showcase.items.ui.description",
        actionKey: "community.showcase.items.ui.action",
      },
      {
        id: "badges",
        href: "/apps/aristo-badges",
        titleKey: "community.showcase.items.badges.title",
        descriptionKey: "community.showcase.items.badges.description",
        actionKey: "community.showcase.items.badges.action",
      },
      {
        id: "repo",
        href: "/apps/aristo-repo",
        titleKey: "community.showcase.items.repo.title",
        descriptionKey: "community.showcase.items.repo.description",
        actionKey: "community.showcase.items.repo.action",
      },
      {
        id: "case-studies",
        href: "/insights/case-studies",
        titleKey: "community.showcase.items.case-studies.title",
        descriptionKey: "community.showcase.items.case-studies.description",
        actionKey: "community.showcase.items.case-studies.action",
      },
    ],
    resourcesHub: [
      {
        id: "docs",
        href: UsefulLinks["aristobyte-ui-documentation-website"],
        titleKey: "community.resources-hub.items.docs.title",
        descriptionKey: "community.resources-hub.items.docs.description",
        actionKey: "community.resources-hub.items.docs.action",
      },
      {
        id: "github",
        href: UsefulLinks.github,
        titleKey: "community.resources-hub.items.github.title",
        descriptionKey: "community.resources-hub.items.github.description",
        actionKey: "community.resources-hub.items.github.action",
      },
      {
        id: "npm",
        href: UsefulLinks["aristobyte-ui-npm-registry-packages"],
        titleKey: "community.resources-hub.items.npm.title",
        descriptionKey: "community.resources-hub.items.npm.description",
        actionKey: "community.resources-hub.items.npm.action",
      },
      {
        id: "youtube",
        href: "https://www.youtube.com/@aristobyte",
        titleKey: "community.resources-hub.items.youtube.title",
        descriptionKey: "community.resources-hub.items.youtube.description",
        actionKey: "community.resources-hub.items.youtube.action",
      },
    ],
  },
  insights: {
    hero: {
      icon: Icons.AristoByteUI,
      links: [
        {
          id: "instagram",
          href: "https://www.instagram.com/aristo_byte",
          type: LinkType.NEXT_LINK,
          labelKey: "insights.hero.links.instagram",
        },
        {
          id: "linked-in",
          href: "https://www.linkedin.com/in/aristobyte",
          type: LinkType.NEXT_LINK,
          labelKey: "insights.hero.links.linked-in",
        },
        {
          id: "facebook",
          href: "https://www.facebook.com/aristobyte",
          type: LinkType.NEXT_LINK,
          labelKey: "insights.hero.links.facebook",
        },
      ],
    },
    socials: [
      {
        id: "instagram",
        type: "link" as const,
        href: UsefulLinks["instagram-page"],
        labelKey: "insights.social.links.instagram",
        iconName: "InstagramBrand",
      },
      {
        id: "facebook",
        type: "link" as const,
        href: UsefulLinks["facebook-page"],
        labelKey: "insights.social.links.facebook",
        iconName: "FacebookBrand",
      },
      {
        id: "linked-in",
        type: "link" as const,
        href: UsefulLinks["linked-in-page"],
        labelKey: "insights.social.links.linked-in",
        iconName: "LinkedinBrand",
      },
      {
        id: "twitter",
        type: "link" as const,
        href: UsefulLinks["twitter-page"],
        labelKey: "insights.social.links.twitter",
        iconName: "TwitterBrand",
      },
    ],
    instagramPosts: [
      {
        id: "DN-02IuCCTX",
        url: "https://www.instagram.com/p/DN-02IuCCTX/",
      },
      {
        id: "DN7kkx3jSCc",
        url: "https://www.instagram.com/p/DN7kkx3jSCc/",
      },
      {
        id: "DNvwMnx0Fhq",
        url: "https://www.instagram.com/p/DNvwMnx0Fhq/",
      },
      {
        id: "DQehf8BiO_H",
        url: "https://www.instagram.com/p/DQehf8BiO_H/",
      },
      {
        id: "DN3JuM1UNRH",
        url: "https://www.instagram.com/p/DN3JuM1UNRH/",
      },
      {
        id: "DNx2xFpUJRH",
        url: "https://www.instagram.com/p/DNx2xFpUJRH/",
      },
      {
        id: "DN5dBqdCJvy",
        url: "https://www.instagram.com/p/DN5dBqdCJvy/",
      },
      {
        id: "DORaiTAjQ9p",
        url: "https://www.instagram.com/p/DORaiTAjQ9p/",
      },
      {
        id: "DOO5bg5DTXo",
        url: "https://www.instagram.com/p/DOO5bg5DTXo/",
      },
    ],
    featuredItems: [
      {
        id: "1",
        topicKey: "insights.featured.items.1.topic",
        titleKey: "insights.featured.items.1.title",
        metaKey: "insights.featured.items.1.meta",
      },
      {
        id: "2",
        topicKey: "insights.featured.items.2.topic",
        titleKey: "insights.featured.items.2.title",
        metaKey: "insights.featured.items.2.meta",
      },
      {
        id: "3",
        topicKey: "insights.featured.items.3.topic",
        titleKey: "insights.featured.items.3.title",
        metaKey: "insights.featured.items.3.meta",
      },
    ],
    caseStudies: {
      icons: [
        {
          id: "insights-case-studies-graduation-hat-icon",
          type: HeroIcons.IMAGE as const,
          src: "/images/icons/graduation-hat.png",
          alt: "GitHub Logo",
        },
      ],
      categories: [
        {
          id: "all",
          labelKey: "insights.case-studies.filters.all",
        },
        {
          id: "design",
          labelKey: "insights.case-studies.filters.design",
        },
        {
          id: "engineering",
          labelKey: "insights.case-studies.filters.engineering",
        },
        {
          id: "product",
          labelKey: "insights.case-studies.filters.product",
        },
        {
          id: "operations",
          labelKey: "insights.case-studies.filters.operations",
        },
      ],
      snapshots: [
        {
          id: "snapshot-1",
          categoryId: "design",
          titleKey: "insights.case-studies.content.snapshot-1.title",
          tagKey: "insights.case-studies.content.snapshot-1.tag",
          metricKey: "insights.case-studies.content.snapshot-1.metric",
          iconName: "PaletteOutline",
          image: "/images/icons/design-system-unification.png",
          footer: {
            leftTextKey: "insights.case-studies.content.snapshot-1.metric",
            rightTextKey: "insights.case-studies.labels.internal",
            iconName: "PaletteOutline",
          },
          cards: [
            {
              id: "challenge",
              iconName: "AlertCircleOutline",
              labelKey: "insights.case-studies.labels.challenge",
              textKey: "insights.case-studies.content.snapshot-1.cards.1.text",
            },
            {
              id: "strategy",
              iconName: "LightbulbOnOutline",
              labelKey: "insights.case-studies.labels.strategy",
              textKey: "insights.case-studies.content.snapshot-1.cards.2.text",
            },
            {
              id: "execution",
              iconName: "CheckDecagramOutline",
              labelKey: "insights.case-studies.labels.execution",
              textKey: "insights.case-studies.content.snapshot-1.cards.3.text",
            },
          ],
        },
        {
          id: "snapshot-2",
          categoryId: "engineering",
          titleKey: "insights.case-studies.content.snapshot-2.title",
          tagKey: "insights.case-studies.content.snapshot-2.tag",
          metricKey: "insights.case-studies.content.snapshot-2.metric",
          iconName: "CodeTags",
          image: "/images/icons/developer-onboarding-flow.png",
          footer: {
            leftTextKey: "insights.case-studies.content.snapshot-2.metric",
            rightTextKey: "insights.case-studies.labels.internal",
            iconName: "CodeTags",
          },
          cards: [
            {
              id: "challenge",
              iconName: "AlertCircleOutline",
              labelKey: "insights.case-studies.labels.challenge",
              textKey: "insights.case-studies.content.snapshot-2.cards.1.text",
            },
            {
              id: "strategy",
              iconName: "LightbulbOnOutline",
              labelKey: "insights.case-studies.labels.strategy",
              textKey: "insights.case-studies.content.snapshot-2.cards.2.text",
            },
            {
              id: "execution",
              iconName: "CheckDecagramOutline",
              labelKey: "insights.case-studies.labels.execution",
              textKey: "insights.case-studies.content.snapshot-2.cards.3.text",
            },
          ],
        },
        {
          id: "snapshot-3",
          categoryId: "product",
          titleKey: "insights.case-studies.content.snapshot-3.title",
          tagKey: "insights.case-studies.content.snapshot-3.tag",
          metricKey: "insights.case-studies.content.snapshot-3.metric",
          iconName: "ViewGridOutline",
          image: "/images/icons/product-strategy.png",
          footer: {
            leftTextKey: "insights.case-studies.content.snapshot-3.metric",
            rightTextKey: "insights.case-studies.labels.internal",
            iconName: "ViewGridOutline",
          },
          cards: [
            {
              id: "challenge",
              iconName: "AlertCircleOutline",
              labelKey: "insights.case-studies.labels.challenge",
              textKey: "insights.case-studies.content.snapshot-3.cards.1.text",
            },
            {
              id: "strategy",
              iconName: "LightbulbOnOutline",
              labelKey: "insights.case-studies.labels.strategy",
              textKey: "insights.case-studies.content.snapshot-3.cards.2.text",
            },
            {
              id: "execution",
              iconName: "CheckDecagramOutline",
              labelKey: "insights.case-studies.labels.execution",
              textKey: "insights.case-studies.content.snapshot-3.cards.3.text",
            },
          ],
        },
        {
          id: "snapshot-4",
          categoryId: "operations",
          titleKey: "insights.case-studies.content.snapshot-4.title",
          tagKey: "insights.case-studies.content.snapshot-4.tag",
          metricKey: "insights.case-studies.content.snapshot-4.metric",
          iconName: "RocketLaunchOutline",
          image: "/images/icons/release-process-standardization.png",
          footer: {
            leftTextKey: "insights.case-studies.content.snapshot-4.metric",
            rightTextKey: "insights.case-studies.labels.internal",
            iconName: "RocketLaunchOutline",
          },
          cards: [
            {
              id: "challenge",
              iconName: "AlertCircleOutline",
              labelKey: "insights.case-studies.labels.challenge",
              textKey: "insights.case-studies.content.snapshot-4.cards.1.text",
            },
            {
              id: "strategy",
              iconName: "LightbulbOnOutline",
              labelKey: "insights.case-studies.labels.strategy",
              textKey: "insights.case-studies.content.snapshot-4.cards.2.text",
            },
            {
              id: "execution",
              iconName: "CheckDecagramOutline",
              labelKey: "insights.case-studies.labels.execution",
              textKey: "insights.case-studies.content.snapshot-4.cards.3.text",
            },
          ],
        },
        {
          id: "snapshot-5",
          categoryId: "engineering",
          titleKey: "insights.case-studies.content.snapshot-5.title",
          tagKey: "insights.case-studies.content.snapshot-5.tag",
          metricKey: "insights.case-studies.content.snapshot-5.metric",
          iconName: "Console",
          image: "/images/icons/cli-experience-upgrade.png",
          footer: {
            leftTextKey: "insights.case-studies.content.snapshot-5.metric",
            rightTextKey: "insights.case-studies.labels.internal",
            iconName: "Console",
          },
          cards: [
            {
              id: "challenge",
              iconName: "AlertCircleOutline",
              labelKey: "insights.case-studies.labels.challenge",
              textKey: "insights.case-studies.content.snapshot-5.cards.1.text",
            },
            {
              id: "strategy",
              iconName: "LightbulbOnOutline",
              labelKey: "insights.case-studies.labels.strategy",
              textKey: "insights.case-studies.content.snapshot-5.cards.2.text",
            },
            {
              id: "execution",
              iconName: "CheckDecagramOutline",
              labelKey: "insights.case-studies.labels.execution",
              textKey: "insights.case-studies.content.snapshot-5.cards.3.text",
            },
          ],
        },
        {
          id: "snapshot-6",
          categoryId: "engineering",
          titleKey: "insights.case-studies.content.snapshot-6.title",
          tagKey: "insights.case-studies.content.snapshot-6.tag",
          metricKey: "insights.case-studies.content.snapshot-6.metric",
          iconName: "FileDocumentOutline",
          image: "/images/icons/docs-structure-rework.png",
          footer: {
            leftTextKey: "insights.case-studies.content.snapshot-6.metric",
            rightTextKey: "insights.case-studies.labels.internal",
            iconName: "FileDocumentOutline",
          },
          cards: [
            {
              id: "challenge",
              iconName: "AlertCircleOutline",
              labelKey: "insights.case-studies.labels.challenge",
              textKey: "insights.case-studies.content.snapshot-6.cards.1.text",
            },
            {
              id: "strategy",
              iconName: "LightbulbOnOutline",
              labelKey: "insights.case-studies.labels.strategy",
              textKey: "insights.case-studies.content.snapshot-6.cards.2.text",
            },
            {
              id: "execution",
              iconName: "CheckDecagramOutline",
              labelKey: "insights.case-studies.labels.execution",
              textKey: "insights.case-studies.content.snapshot-6.cards.3.text",
            },
          ],
        },
        {
          id: "snapshot-7",
          categoryId: "engineering",
          titleKey: "insights.case-studies.content.snapshot-7.title",
          tagKey: "insights.case-studies.content.snapshot-7.tag",
          metricKey: "insights.case-studies.content.snapshot-7.metric",
          iconName: "Laptop",
          image: "/images/icons/local-dev-optimization.png",
          footer: {
            leftTextKey: "insights.case-studies.content.snapshot-7.metric",
            rightTextKey: "insights.case-studies.labels.internal",
            iconName: "Laptop",
          },
          cards: [
            {
              id: "challenge",
              iconName: "AlertCircleOutline",
              labelKey: "insights.case-studies.labels.challenge",
              textKey: "insights.case-studies.content.snapshot-7.cards.1.text",
            },
            {
              id: "strategy",
              iconName: "LightbulbOnOutline",
              labelKey: "insights.case-studies.labels.strategy",
              textKey: "insights.case-studies.content.snapshot-7.cards.2.text",
            },
            {
              id: "execution",
              iconName: "CheckDecagramOutline",
              labelKey: "insights.case-studies.labels.execution",
              textKey: "insights.case-studies.content.snapshot-7.cards.3.text",
            },
          ],
        },
        {
          id: "snapshot-8",
          categoryId: "operations",
          titleKey: "insights.case-studies.content.snapshot-8.title",
          tagKey: "insights.case-studies.content.snapshot-8.tag",
          metricKey: "insights.case-studies.content.snapshot-8.metric",
          iconName: "TestTube",
          image: "/images/icons/testing-strategy.png",
          footer: {
            leftTextKey: "insights.case-studies.content.snapshot-8.metric",
            rightTextKey: "insights.case-studies.labels.internal",
            iconName: "TestTube",
          },
          cards: [
            {
              id: "challenge",
              iconName: "AlertCircleOutline",
              labelKey: "insights.case-studies.labels.challenge",
              textKey: "insights.case-studies.content.snapshot-8.cards.1.text",
            },
            {
              id: "strategy",
              iconName: "LightbulbOnOutline",
              labelKey: "insights.case-studies.labels.strategy",
              textKey: "insights.case-studies.content.snapshot-8.cards.2.text",
            },
            {
              id: "execution",
              iconName: "CheckDecagramOutline",
              labelKey: "insights.case-studies.labels.execution",
              textKey: "insights.case-studies.content.snapshot-8.cards.3.text",
            },
          ],
        },
        {
          id: "snapshot-9",
          categoryId: "design",
          titleKey: "insights.case-studies.content.snapshot-9.title",
          tagKey: "insights.case-studies.content.snapshot-9.tag",
          metricKey: "insights.case-studies.content.snapshot-9.metric",
          iconName: "ShapeOutline",
          image: "/images/icons/component-governance.png",
          footer: {
            leftTextKey: "insights.case-studies.content.snapshot-9.metric",
            rightTextKey: "insights.case-studies.labels.internal",
            iconName: "ShapeOutline",
          },
          cards: [
            {
              id: "challenge",
              iconName: "AlertCircleOutline",
              labelKey: "insights.case-studies.labels.challenge",
              textKey: "insights.case-studies.content.snapshot-9.cards.1.text",
            },
            {
              id: "strategy",
              iconName: "LightbulbOnOutline",
              labelKey: "insights.case-studies.labels.strategy",
              textKey: "insights.case-studies.content.snapshot-9.cards.2.text",
            },
            {
              id: "execution",
              iconName: "CheckDecagramOutline",
              labelKey: "insights.case-studies.labels.execution",
              textKey: "insights.case-studies.content.snapshot-9.cards.3.text",
            },
          ],
        },
        {
          id: "snapshot-10",
          categoryId: "design",
          titleKey: "insights.case-studies.content.snapshot-10.title",
          tagKey: "insights.case-studies.content.snapshot-10.tag",
          metricKey: "insights.case-studies.content.snapshot-10.metric",
          iconName: "AlphaTBoxOutline",
          image: "/images/icons/typography-system.png",
          footer: {
            leftTextKey: "insights.case-studies.content.snapshot-10.metric",
            rightTextKey: "insights.case-studies.labels.internal",
            iconName: "AlphaTBoxOutline",
          },
          cards: [
            {
              id: "challenge",
              iconName: "AlertCircleOutline",
              labelKey: "insights.case-studies.labels.challenge",
              textKey: "insights.case-studies.content.snapshot-10.cards.1.text",
            },
            {
              id: "strategy",
              iconName: "LightbulbOnOutline",
              labelKey: "insights.case-studies.labels.strategy",
              textKey: "insights.case-studies.content.snapshot-10.cards.2.text",
            },
            {
              id: "execution",
              iconName: "CheckDecagramOutline",
              labelKey: "insights.case-studies.labels.execution",
              textKey: "insights.case-studies.content.snapshot-10.cards.3.text",
            },
          ],
        },
        {
          id: "snapshot-11",
          categoryId: "design",
          titleKey: "insights.case-studies.content.snapshot-11.title",
          tagKey: "insights.case-studies.content.snapshot-11.tag",
          metricKey: "insights.case-studies.content.snapshot-11.metric",
          iconName: "VectorSquare",
          image: "/images/icons/token-architecture.png",
          footer: {
            leftTextKey: "insights.case-studies.content.snapshot-11.metric",
            rightTextKey: "insights.case-studies.labels.internal",
            iconName: "VectorSquare",
          },
          cards: [
            {
              id: "challenge",
              iconName: "AlertCircleOutline",
              labelKey: "insights.case-studies.labels.challenge",
              textKey: "insights.case-studies.content.snapshot-11.cards.1.text",
            },
            {
              id: "strategy",
              iconName: "LightbulbOnOutline",
              labelKey: "insights.case-studies.labels.strategy",
              textKey: "insights.case-studies.content.snapshot-11.cards.2.text",
            },
            {
              id: "execution",
              iconName: "CheckDecagramOutline",
              labelKey: "insights.case-studies.labels.execution",
              textKey: "insights.case-studies.content.snapshot-11.cards.3.text",
            },
          ],
        },
        {
          id: "snapshot-12",
          categoryId: "design",
          titleKey: "insights.case-studies.content.snapshot-12.title",
          tagKey: "insights.case-studies.content.snapshot-12.tag",
          metricKey: "insights.case-studies.content.snapshot-12.metric",
          iconName: "MonitorCellphone",
          image: "/images/icons/responsive-patterns.png",
          footer: {
            leftTextKey: "insights.case-studies.content.snapshot-12.metric",
            rightTextKey: "insights.case-studies.labels.internal",
            iconName: "MonitorCellphone",
          },
          cards: [
            {
              id: "challenge",
              iconName: "AlertCircleOutline",
              labelKey: "insights.case-studies.labels.challenge",
              textKey: "insights.case-studies.content.snapshot-12.cards.1.text",
            },
            {
              id: "strategy",
              iconName: "LightbulbOnOutline",
              labelKey: "insights.case-studies.labels.strategy",
              textKey: "insights.case-studies.content.snapshot-12.cards.2.text",
            },
            {
              id: "execution",
              iconName: "CheckDecagramOutline",
              labelKey: "insights.case-studies.labels.execution",
              textKey: "insights.case-studies.content.snapshot-12.cards.3.text",
            },
          ],
        },
        {
          id: "snapshot-13",
          categoryId: "design",
          titleKey: "insights.case-studies.content.snapshot-13.title",
          tagKey: "insights.case-studies.content.snapshot-13.tag",
          metricKey: "insights.case-studies.content.snapshot-13.metric",
          iconName: "Web",
          image: "/images/icons/web-platforms.png",
          footer: {
            leftTextKey: "insights.case-studies.content.snapshot-13.metric",
            rightTextKey: "insights.case-studies.labels.internal",
            iconName: "Web",
          },
          cards: [
            {
              id: "challenge",
              iconName: "AlertCircleOutline",
              labelKey: "insights.case-studies.labels.challenge",
              textKey: "insights.case-studies.content.snapshot-13.cards.1.text",
            },
            {
              id: "strategy",
              iconName: "LightbulbOnOutline",
              labelKey: "insights.case-studies.labels.strategy",
              textKey: "insights.case-studies.content.snapshot-13.cards.2.text",
            },
            {
              id: "execution",
              iconName: "CheckDecagramOutline",
              labelKey: "insights.case-studies.labels.execution",
              textKey: "insights.case-studies.content.snapshot-13.cards.3.text",
            },
          ],
        },
        {
          id: "snapshot-14",
          categoryId: "design",
          titleKey: "insights.case-studies.content.snapshot-14.title",
          tagKey: "insights.case-studies.content.snapshot-14.tag",
          metricKey: "insights.case-studies.content.snapshot-14.metric",
          iconName: "AccessPointCheck",
          image: "/images/icons/accessibility-hardening.png",
          footer: {
            leftTextKey: "insights.case-studies.content.snapshot-14.metric",
            rightTextKey: "insights.case-studies.labels.internal",
            iconName: "AccessPointCheck",
          },
          cards: [
            {
              id: "challenge",
              iconName: "AlertCircleOutline",
              labelKey: "insights.case-studies.labels.challenge",
              textKey: "insights.case-studies.content.snapshot-14.cards.1.text",
            },
            {
              id: "strategy",
              iconName: "LightbulbOnOutline",
              labelKey: "insights.case-studies.labels.strategy",
              textKey: "insights.case-studies.content.snapshot-14.cards.2.text",
            },
            {
              id: "execution",
              iconName: "CheckDecagramOutline",
              labelKey: "insights.case-studies.labels.execution",
              textKey: "insights.case-studies.content.snapshot-14.cards.3.text",
            },
          ],
        },
        {
          id: "snapshot-15",
          categoryId: "product",
          titleKey: "insights.case-studies.content.snapshot-15.title",
          tagKey: "insights.case-studies.content.snapshot-15.tag",
          metricKey: "insights.case-studies.content.snapshot-15.metric",
          iconName: "Route",
          image: "/images/icons/navigation-redesign.png",
          footer: {
            leftTextKey: "insights.case-studies.content.snapshot-15.metric",
            rightTextKey: "insights.case-studies.labels.internal",
            iconName: "Route",
          },
          cards: [
            {
              id: "challenge",
              iconName: "AlertCircleOutline",
              labelKey: "insights.case-studies.labels.challenge",
              textKey: "insights.case-studies.content.snapshot-15.cards.1.text",
            },
            {
              id: "strategy",
              iconName: "LightbulbOnOutline",
              labelKey: "insights.case-studies.labels.strategy",
              textKey: "insights.case-studies.content.snapshot-15.cards.2.text",
            },
            {
              id: "execution",
              iconName: "CheckDecagramOutline",
              labelKey: "insights.case-studies.labels.execution",
              textKey: "insights.case-studies.content.snapshot-15.cards.3.text",
            },
          ],
        },
        {
          id: "snapshot-16",
          categoryId: "product",
          titleKey: "insights.case-studies.content.snapshot-16.title",
          tagKey: "insights.case-studies.content.snapshot-16.tag",
          metricKey: "insights.case-studies.content.snapshot-16.metric",
          iconName: "SitemapOutline",
          image: "/images/icons/information-architecture.png",
          footer: {
            leftTextKey: "insights.case-studies.content.snapshot-16.metric",
            rightTextKey: "insights.case-studies.labels.internal",
            iconName: "SitemapOutline",
          },
          cards: [
            {
              id: "challenge",
              iconName: "AlertCircleOutline",
              labelKey: "insights.case-studies.labels.challenge",
              textKey: "insights.case-studies.content.snapshot-16.cards.1.text",
            },
            {
              id: "strategy",
              iconName: "LightbulbOnOutline",
              labelKey: "insights.case-studies.labels.strategy",
              textKey: "insights.case-studies.content.snapshot-16.cards.2.text",
            },
            {
              id: "execution",
              iconName: "CheckDecagramOutline",
              labelKey: "insights.case-studies.labels.execution",
              textKey: "insights.case-studies.content.snapshot-16.cards.3.text",
            },
          ],
        },
        {
          id: "snapshot-17",
          categoryId: "product",
          titleKey: "insights.case-studies.content.snapshot-17.title",
          tagKey: "insights.case-studies.content.snapshot-17.tag",
          metricKey: "insights.case-studies.content.snapshot-17.metric",
          iconName: "Cellphone",
          image: "/images/icons/mobile-experience.png",
          footer: {
            leftTextKey: "insights.case-studies.content.snapshot-17.metric",
            rightTextKey: "insights.case-studies.labels.internal",
            iconName: "Cellphone",
          },
          cards: [
            {
              id: "challenge",
              iconName: "AlertCircleOutline",
              labelKey: "insights.case-studies.labels.challenge",
              textKey: "insights.case-studies.content.snapshot-17.cards.1.text",
            },
            {
              id: "strategy",
              iconName: "LightbulbOnOutline",
              labelKey: "insights.case-studies.labels.strategy",
              textKey: "insights.case-studies.content.snapshot-17.cards.2.text",
            },
            {
              id: "execution",
              iconName: "CheckDecagramOutline",
              labelKey: "insights.case-studies.labels.execution",
              textKey: "insights.case-studies.content.snapshot-17.cards.3.text",
            },
          ],
        },
        {
          id: "snapshot-18",
          categoryId: "product",
          titleKey: "insights.case-studies.content.snapshot-18.title",
          tagKey: "insights.case-studies.content.snapshot-18.tag",
          metricKey: "insights.case-studies.content.snapshot-18.metric",
          iconName: "AlignHorizontalLeft",
          image: "/images/icons/layout-consistency.png",
          footer: {
            leftTextKey: "insights.case-studies.content.snapshot-18.metric",
            rightTextKey: "insights.case-studies.labels.internal",
            iconName: "AlignHorizontalLeft",
          },
          cards: [
            {
              id: "challenge",
              iconName: "AlertCircleOutline",
              labelKey: "insights.case-studies.labels.challenge",
              textKey: "insights.case-studies.content.snapshot-18.cards.1.text",
            },
            {
              id: "strategy",
              iconName: "LightbulbOnOutline",
              labelKey: "insights.case-studies.labels.strategy",
              textKey: "insights.case-studies.content.snapshot-18.cards.2.text",
            },
            {
              id: "execution",
              iconName: "CheckDecagramOutline",
              labelKey: "insights.case-studies.labels.execution",
              textKey: "insights.case-studies.content.snapshot-18.cards.3.text",
            },
          ],
        },
        {
          id: "snapshot-19",
          categoryId: "engineering",
          titleKey: "insights.case-studies.content.snapshot-19.title",
          tagKey: "insights.case-studies.content.snapshot-19.tag",
          metricKey: "insights.case-studies.content.snapshot-19.metric",
          iconName: "BugOutline",
          image: "/images/icons/debugging-workflow.png",
          footer: {
            leftTextKey: "insights.case-studies.content.snapshot-19.metric",
            rightTextKey: "insights.case-studies.labels.internal",
            iconName: "BugOutline",
          },
          cards: [
            {
              id: "challenge",
              iconName: "AlertCircleOutline",
              labelKey: "insights.case-studies.labels.challenge",
              textKey: "insights.case-studies.content.snapshot-19.cards.1.text",
            },
            {
              id: "strategy",
              iconName: "LightbulbOnOutline",
              labelKey: "insights.case-studies.labels.strategy",
              textKey: "insights.case-studies.content.snapshot-19.cards.2.text",
            },
            {
              id: "execution",
              iconName: "CheckDecagramOutline",
              labelKey: "insights.case-studies.labels.execution",
              textKey: "insights.case-studies.content.snapshot-19.cards.3.text",
            },
          ],
        },
        {
          id: "snapshot-20",
          categoryId: "engineering",
          titleKey: "insights.case-studies.content.snapshot-20.title",
          tagKey: "insights.case-studies.content.snapshot-20.tag",
          metricKey: "insights.case-studies.content.snapshot-20.metric",
          iconName: "FileTreeOutline",
          image: "/images/icons/template-setup-automation.png",
          footer: {
            leftTextKey: "insights.case-studies.content.snapshot-20.metric",
            rightTextKey: "insights.case-studies.labels.internal",
            iconName: "FileTreeOutline",
          },
          cards: [
            {
              id: "challenge",
              iconName: "AlertCircleOutline",
              labelKey: "insights.case-studies.labels.challenge",
              textKey: "insights.case-studies.content.snapshot-20.cards.1.text",
            },
            {
              id: "strategy",
              iconName: "LightbulbOnOutline",
              labelKey: "insights.case-studies.labels.strategy",
              textKey: "insights.case-studies.content.snapshot-20.cards.2.text",
            },
            {
              id: "execution",
              iconName: "CheckDecagramOutline",
              labelKey: "insights.case-studies.labels.execution",
              textKey: "insights.case-studies.content.snapshot-20.cards.3.text",
            },
          ],
        },
        {
          id: "snapshot-21",
          categoryId: "operations",
          titleKey: "insights.case-studies.content.snapshot-21.title",
          tagKey: "insights.case-studies.content.snapshot-21.tag",
          metricKey: "insights.case-studies.content.snapshot-21.metric",
          iconName: "RobotOutline",
          image: "/images/icons/ai-automation.png",
          footer: {
            leftTextKey: "insights.case-studies.content.snapshot-21.metric",
            rightTextKey: "insights.case-studies.labels.internal",
            iconName: "RobotOutline",
          },
          cards: [
            {
              id: "challenge",
              iconName: "AlertCircleOutline",
              labelKey: "insights.case-studies.labels.challenge",
              textKey: "insights.case-studies.content.snapshot-21.cards.1.text",
            },
            {
              id: "strategy",
              iconName: "LightbulbOnOutline",
              labelKey: "insights.case-studies.labels.strategy",
              textKey: "insights.case-studies.content.snapshot-21.cards.2.text",
            },
            {
              id: "execution",
              iconName: "CheckDecagramOutline",
              labelKey: "insights.case-studies.labels.execution",
              textKey: "insights.case-studies.content.snapshot-21.cards.3.text",
            },
          ],
        },
        {
          id: "snapshot-22",
          categoryId: "operations",
          titleKey: "insights.case-studies.content.snapshot-22.title",
          tagKey: "insights.case-studies.content.snapshot-22.tag",
          metricKey: "insights.case-studies.content.snapshot-22.metric",
          iconName: "InfinityLoop",
          image: "/images/icons/devops-growth.png",
          footer: {
            leftTextKey: "insights.case-studies.content.snapshot-22.metric",
            rightTextKey: "insights.case-studies.labels.internal",
            iconName: "InfinityLoop",
          },
          cards: [
            {
              id: "challenge",
              iconName: "AlertCircleOutline",
              labelKey: "insights.case-studies.labels.challenge",
              textKey: "insights.case-studies.content.snapshot-22.cards.1.text",
            },
            {
              id: "strategy",
              iconName: "LightbulbOnOutline",
              labelKey: "insights.case-studies.labels.strategy",
              textKey: "insights.case-studies.content.snapshot-22.cards.2.text",
            },
            {
              id: "execution",
              iconName: "CheckDecagramOutline",
              labelKey: "insights.case-studies.labels.execution",
              textKey: "insights.case-studies.content.snapshot-22.cards.3.text",
            },
          ],
        },
        {
          id: "snapshot-23",
          categoryId: "operations",
          titleKey: "insights.case-studies.content.snapshot-23.title",
          tagKey: "insights.case-studies.content.snapshot-23.tag",
          metricKey: "insights.case-studies.content.snapshot-23.metric",
          iconName: "ShieldLockOutline",
          image: "/images/icons/release-process-standardization.png",
          footer: {
            leftTextKey: "insights.case-studies.content.snapshot-23.metric",
            rightTextKey: "insights.case-studies.labels.internal",
            iconName: "ShieldLockOutline",
          },
          cards: [
            {
              id: "challenge",
              iconName: "AlertCircleOutline",
              labelKey: "insights.case-studies.labels.challenge",
              textKey: "insights.case-studies.content.snapshot-23.cards.1.text",
            },
            {
              id: "strategy",
              iconName: "LightbulbOnOutline",
              labelKey: "insights.case-studies.labels.strategy",
              textKey: "insights.case-studies.content.snapshot-23.cards.2.text",
            },
            {
              id: "execution",
              iconName: "CheckDecagramOutline",
              labelKey: "insights.case-studies.labels.execution",
              textKey: "insights.case-studies.content.snapshot-23.cards.3.text",
            },
          ],
        },
        {
          id: "snapshot-24",
          categoryId: "design",
          titleKey: "insights.case-studies.content.snapshot-24.title",
          tagKey: "insights.case-studies.content.snapshot-24.tag",
          metricKey: "insights.case-studies.content.snapshot-24.metric",
          iconName: "BrushVariant",
          image: "/images/icons/ux-ui-designs.png",
          footer: {
            leftTextKey: "insights.case-studies.content.snapshot-24.metric",
            rightTextKey: "insights.case-studies.labels.internal",
            iconName: "BrushVariant",
          },
          cards: [
            {
              id: "challenge",
              iconName: "AlertCircleOutline",
              labelKey: "insights.case-studies.labels.challenge",
              textKey: "insights.case-studies.content.snapshot-24.cards.1.text",
            },
            {
              id: "strategy",
              iconName: "LightbulbOnOutline",
              labelKey: "insights.case-studies.labels.strategy",
              textKey: "insights.case-studies.content.snapshot-24.cards.2.text",
            },
            {
              id: "execution",
              iconName: "CheckDecagramOutline",
              labelKey: "insights.case-studies.labels.execution",
              textKey: "insights.case-studies.content.snapshot-24.cards.3.text",
            },
          ],
        },
        {
          id: "snapshot-25",
          categoryId: "product",
          titleKey: "insights.case-studies.content.snapshot-25.title",
          tagKey: "insights.case-studies.content.snapshot-25.tag",
          metricKey: "insights.case-studies.content.snapshot-25.metric",
          iconName: "StarFourPointsOutline",
          image: "/images/icons/product-strategy.png",
          footer: {
            leftTextKey: "insights.case-studies.content.snapshot-25.metric",
            rightTextKey: "insights.case-studies.labels.internal",
            iconName: "StarFourPointsOutline",
          },
          cards: [
            {
              id: "challenge",
              iconName: "AlertCircleOutline",
              labelKey: "insights.case-studies.labels.challenge",
              textKey: "insights.case-studies.content.snapshot-25.cards.1.text",
            },
            {
              id: "strategy",
              iconName: "LightbulbOnOutline",
              labelKey: "insights.case-studies.labels.strategy",
              textKey: "insights.case-studies.content.snapshot-25.cards.2.text",
            },
            {
              id: "execution",
              iconName: "CheckDecagramOutline",
              labelKey: "insights.case-studies.labels.execution",
              textKey: "insights.case-studies.content.snapshot-25.cards.3.text",
            },
          ],
        },
        {
          id: "snapshot-26",
          categoryId: "operations",
          titleKey: "insights.case-studies.content.snapshot-26.title",
          tagKey: "insights.case-studies.content.snapshot-26.tag",
          metricKey: "insights.case-studies.content.snapshot-26.metric",
          iconName: "ClipboardCheckOutline",
          image: "/images/icons/release-process-standardization.png",
          footer: {
            leftTextKey: "insights.case-studies.content.snapshot-26.metric",
            rightTextKey: "insights.case-studies.labels.internal",
            iconName: "ClipboardCheckOutline",
          },
          cards: [
            {
              id: "challenge",
              iconName: "AlertCircleOutline",
              labelKey: "insights.case-studies.labels.challenge",
              textKey: "insights.case-studies.content.snapshot-26.cards.1.text",
            },
            {
              id: "strategy",
              iconName: "LightbulbOnOutline",
              labelKey: "insights.case-studies.labels.strategy",
              textKey: "insights.case-studies.content.snapshot-26.cards.2.text",
            },
            {
              id: "execution",
              iconName: "CheckDecagramOutline",
              labelKey: "insights.case-studies.labels.execution",
              textKey: "insights.case-studies.content.snapshot-26.cards.3.text",
            },
          ],
        },
        {
          id: "snapshot-27",
          categoryId: "engineering",
          titleKey: "insights.case-studies.content.snapshot-27.title",
          tagKey: "insights.case-studies.content.snapshot-27.tag",
          metricKey: "insights.case-studies.content.snapshot-27.metric",
          iconName: "TextBoxOutline",
          image: "/images/icons/docs-structure-rework.png",
          footer: {
            leftTextKey: "insights.case-studies.content.snapshot-27.metric",
            rightTextKey: "insights.case-studies.labels.internal",
            iconName: "TextBoxOutline",
          },
          cards: [
            {
              id: "challenge",
              iconName: "AlertCircleOutline",
              labelKey: "insights.case-studies.labels.challenge",
              textKey: "insights.case-studies.content.snapshot-27.cards.1.text",
            },
            {
              id: "strategy",
              iconName: "LightbulbOnOutline",
              labelKey: "insights.case-studies.labels.strategy",
              textKey: "insights.case-studies.content.snapshot-27.cards.2.text",
            },
            {
              id: "execution",
              iconName: "CheckDecagramOutline",
              labelKey: "insights.case-studies.labels.execution",
              textKey: "insights.case-studies.content.snapshot-27.cards.3.text",
            },
          ],
        },
        {
          id: "snapshot-28",
          categoryId: "engineering",
          titleKey: "insights.case-studies.content.snapshot-28.title",
          tagKey: "insights.case-studies.content.snapshot-28.tag",
          metricKey: "insights.case-studies.content.snapshot-28.metric",
          iconName: "Speedometer",
          image: "/images/icons/local-dev-optimization.png",
          footer: {
            leftTextKey: "insights.case-studies.content.snapshot-28.metric",
            rightTextKey: "insights.case-studies.labels.internal",
            iconName: "Speedometer",
          },
          cards: [
            {
              id: "challenge",
              iconName: "AlertCircleOutline",
              labelKey: "insights.case-studies.labels.challenge",
              textKey: "insights.case-studies.content.snapshot-28.cards.1.text",
            },
            {
              id: "strategy",
              iconName: "LightbulbOnOutline",
              labelKey: "insights.case-studies.labels.strategy",
              textKey: "insights.case-studies.content.snapshot-28.cards.2.text",
            },
            {
              id: "execution",
              iconName: "CheckDecagramOutline",
              labelKey: "insights.case-studies.labels.execution",
              textKey: "insights.case-studies.content.snapshot-28.cards.3.text",
            },
          ],
        },
        {
          id: "snapshot-29",
          categoryId: "operations",
          titleKey: "insights.case-studies.content.snapshot-29.title",
          tagKey: "insights.case-studies.content.snapshot-29.tag",
          metricKey: "insights.case-studies.content.snapshot-29.metric",
          iconName: "ChartTimelineVariant",
          image: "/images/icons/testing-strategy.png",
          footer: {
            leftTextKey: "insights.case-studies.content.snapshot-29.metric",
            rightTextKey: "insights.case-studies.labels.internal",
            iconName: "ChartTimelineVariant",
          },
          cards: [
            {
              id: "challenge",
              iconName: "AlertCircleOutline",
              labelKey: "insights.case-studies.labels.challenge",
              textKey: "insights.case-studies.content.snapshot-29.cards.1.text",
            },
            {
              id: "strategy",
              iconName: "LightbulbOnOutline",
              labelKey: "insights.case-studies.labels.strategy",
              textKey: "insights.case-studies.content.snapshot-29.cards.2.text",
            },
            {
              id: "execution",
              iconName: "CheckDecagramOutline",
              labelKey: "insights.case-studies.labels.execution",
              textKey: "insights.case-studies.content.snapshot-29.cards.3.text",
            },
          ],
        },
        {
          id: "snapshot-30",
          categoryId: "design",
          titleKey: "insights.case-studies.content.snapshot-30.title",
          tagKey: "insights.case-studies.content.snapshot-30.tag",
          metricKey: "insights.case-studies.content.snapshot-30.metric",
          iconName: "AccountCheckOutline",
          image: "/images/icons/accessibility-hardening.png",
          footer: {
            leftTextKey: "insights.case-studies.content.snapshot-30.metric",
            rightTextKey: "insights.case-studies.labels.internal",
            iconName: "AccountCheckOutline",
          },
          cards: [
            {
              id: "challenge",
              iconName: "AlertCircleOutline",
              labelKey: "insights.case-studies.labels.challenge",
              textKey: "insights.case-studies.content.snapshot-30.cards.1.text",
            },
            {
              id: "strategy",
              iconName: "LightbulbOnOutline",
              labelKey: "insights.case-studies.labels.strategy",
              textKey: "insights.case-studies.content.snapshot-30.cards.2.text",
            },
            {
              id: "execution",
              iconName: "CheckDecagramOutline",
              labelKey: "insights.case-studies.labels.execution",
              textKey: "insights.case-studies.content.snapshot-30.cards.3.text",
            },
          ],
        },
        {
          id: "snapshot-31",
          categoryId: "product",
          titleKey: "insights.case-studies.content.snapshot-31.title",
          tagKey: "insights.case-studies.content.snapshot-31.tag",
          metricKey: "insights.case-studies.content.snapshot-31.metric",
          iconName: "Devices",
          image: "/images/icons/mobile-experience.png",
          footer: {
            leftTextKey: "insights.case-studies.content.snapshot-31.metric",
            rightTextKey: "insights.case-studies.labels.internal",
            iconName: "Devices",
          },
          cards: [
            {
              id: "challenge",
              iconName: "AlertCircleOutline",
              labelKey: "insights.case-studies.labels.challenge",
              textKey: "insights.case-studies.content.snapshot-31.cards.1.text",
            },
            {
              id: "strategy",
              iconName: "LightbulbOnOutline",
              labelKey: "insights.case-studies.labels.strategy",
              textKey: "insights.case-studies.content.snapshot-31.cards.2.text",
            },
            {
              id: "execution",
              iconName: "CheckDecagramOutline",
              labelKey: "insights.case-studies.labels.execution",
              textKey: "insights.case-studies.content.snapshot-31.cards.3.text",
            },
          ],
        },
        {
          id: "snapshot-32",
          categoryId: "operations",
          titleKey: "insights.case-studies.content.snapshot-32.title",
          tagKey: "insights.case-studies.content.snapshot-32.tag",
          metricKey: "insights.case-studies.content.snapshot-32.metric",
          iconName: "CogOutline",
          image: "/images/icons/ai-automation.png",
          footer: {
            leftTextKey: "insights.case-studies.content.snapshot-32.metric",
            rightTextKey: "insights.case-studies.labels.internal",
            iconName: "CogOutline",
          },
          cards: [
            {
              id: "challenge",
              iconName: "AlertCircleOutline",
              labelKey: "insights.case-studies.labels.challenge",
              textKey: "insights.case-studies.content.snapshot-32.cards.1.text",
            },
            {
              id: "strategy",
              iconName: "LightbulbOnOutline",
              labelKey: "insights.case-studies.labels.strategy",
              textKey: "insights.case-studies.content.snapshot-32.cards.2.text",
            },
            {
              id: "execution",
              iconName: "CheckDecagramOutline",
              labelKey: "insights.case-studies.labels.execution",
              textKey: "insights.case-studies.content.snapshot-32.cards.3.text",
            },
          ],
        },
      ],
      authorCards: [
        {
          id: "author-engineering",
          titleKey: "insights.case-studies.content.author-1.title",
          tagKey: "insights.case-studies.content.author-1.tag",
          descriptionKey: "insights.case-studies.authors.items.1.role",
          iconName: "SourceBranch",
          image: "/images/icons/developer-onboarding-flow.png",
          footer: {
            leftTextKey: "insights.case-studies.authors.active-stream",
            iconName: "SourceBranch",
          },
        },
        {
          id: "author-design",
          titleKey: "insights.case-studies.content.author-2.title",
          tagKey: "insights.case-studies.content.author-2.tag",
          descriptionKey: "insights.case-studies.authors.items.2.role",
          iconName: "VectorSquare",
          image: "/images/icons/design-system-unification.png",
          footer: {
            leftTextKey: "insights.case-studies.authors.active-stream",
            iconName: "VectorSquare",
          },
        },
        {
          id: "author-product",
          titleKey: "insights.case-studies.content.author-3.title",
          tagKey: "insights.case-studies.content.author-3.tag",
          descriptionKey: "insights.case-studies.authors.items.3.role",
          iconName: "Target",
          image: "/images/icons/product-strategy.png",
          footer: {
            leftTextKey: "insights.case-studies.authors.active-stream",
            iconName: "Target",
          },
        },
      ],
      authors: [
        {
          id: "author-engineering",
          nameKey: "insights.case-studies.authors.items.1.name",
          roleKey: "insights.case-studies.authors.items.1.role",
          focusKey: "insights.case-studies.authors.items.1.focus",
          iconName: "CodeTags",
          accentIconName: "SourceBranch",
        },
        {
          id: "author-design",
          nameKey: "insights.case-studies.authors.items.2.name",
          roleKey: "insights.case-studies.authors.items.2.role",
          focusKey: "insights.case-studies.authors.items.2.focus",
          iconName: "PaletteOutline",
          accentIconName: "VectorSquare",
        },
        {
          id: "author-product",
          nameKey: "insights.case-studies.authors.items.3.name",
          roleKey: "insights.case-studies.authors.items.3.role",
          focusKey: "insights.case-studies.authors.items.3.focus",
          iconName: "CompassOutline",
          accentIconName: "Target",
        },
      ],
    },
    engineeringNamespaces: {
      icons: [
        {
          id: "engineering-namespaces-github-icon",
          type: HeroIcons.IMAGE as const,
          src: "/images/logos/github-logo-aristobyte-colors-transparent.png",
          alt: "GitHub Logo",
        },
      ],
      cards: [
        {
          id: "aristobyte",
          githubOrg: "aristobyte",
          titleKey: "insights.engineering-notes.namespaces.aristobyte.title",
          descriptionKey:
            "insights.engineering-notes.namespaces.aristobyte.description",
          href: "https://www.npmjs.com/search?q=%40aristobyte",
          links: [
            {
              labelKey:
                "insights.engineering-notes.namespaces.aristobyte.links.github-org",
              href: "https://github.com/aristobyte",
            },
            {
              labelKey:
                "insights.engineering-notes.namespaces.aristobyte.links.npm-org",
              href: "https://www.npmjs.com/org/aristobyte",
            },
            {
              labelKey:
                "insights.engineering-notes.namespaces.aristobyte.links.github-packages",
              href: "https://github.com/orgs/aristobyte/packages",
            },
          ],
        },
        {
          id: "aristobyte-ui",
          githubOrg: "aristobyte-ui",
          titleKey: "insights.engineering-notes.namespaces.aristobyte-ui.title",
          descriptionKey:
            "insights.engineering-notes.namespaces.aristobyte-ui.description",
          href: "https://www.npmjs.com/org/aristobyte-ui",
          links: [
            {
              labelKey:
                "insights.engineering-notes.namespaces.aristobyte-ui.links.website",
              href: "https://ui.aristobyte.com",
            },
            {
              labelKey:
                "insights.engineering-notes.namespaces.aristobyte-ui.links.github-org",
              href: "https://github.com/aristobyte-ui",
            },
            {
              labelKey:
                "insights.engineering-notes.namespaces.aristobyte-ui.links.npm-org",
              href: "https://www.npmjs.com/org/aristobyte-ui",
            },
            {
              labelKey:
                "insights.engineering-notes.namespaces.aristobyte-ui.links.github-packages",
              href: "https://github.com/orgs/aristobyte-ui/packages",
            },
          ],
        },
      ],
    },
    engineeringNotes: {
      icons: [
        {
          id: "engineering-notes-ui-ux-designs-icon",
          type: HeroIcons.IMAGE as const,
          src: "/images/icons/ux-ui-designs.png",
          alt: "DevOps Growth",
        },
      ],
      filters: [
        {
          id: "all",
          labelKey: "insights.engineering-notes.filters.all",
        },
        {
          id: "release",
          labelKey: "insights.engineering-notes.filters.release",
        },
        {
          id: "decision",
          labelKey: "insights.engineering-notes.filters.decision",
        },
        {
          id: "migration",
          labelKey: "insights.engineering-notes.filters.migration",
        },
        {
          id: "architecture",
          labelKey: "insights.engineering-notes.filters.architecture",
        },
        {
          id: "tooling",
          labelKey: "insights.engineering-notes.filters.tooling",
        },
        {
          id: "security",
          labelKey: "insights.engineering-notes.filters.security",
        },
      ],
      notesEmptyMessageBox: {
        type: "info" as const,
        titleKey: "insights.engineering-notes.message-box.empty-title",
        descriptionKey:
          "insights.engineering-notes.message-box.empty-description",
      },
      notes: [
        {
          id: "note-1",
          date: "2026-02-10",
          type: "release" as const,
          typeLabelKey: "insights.engineering-notes.filters.release",
          namespaceKey:
            "insights.engineering-notes.namespace-labels.aristobyte-ui",
          titleKey: "insights.engineering-notes.notes.note-1.title",
          descriptionKey: "insights.engineering-notes.notes.note-1.description",
          href: "https://www.npmjs.com/package/@aristobyte-ui/cli",
        },
        {
          id: "note-2",
          date: "2026-02-06",
          type: "decision" as const,
          typeLabelKey: "insights.engineering-notes.filters.decision",
          namespaceKey:
            "insights.engineering-notes.namespace-labels.aristobyte-ui",
          titleKey: "insights.engineering-notes.notes.note-2.title",
          descriptionKey: "insights.engineering-notes.notes.note-2.description",
        },
        {
          id: "note-3",
          date: "2026-01-31",
          type: "migration" as const,
          typeLabelKey: "insights.engineering-notes.filters.migration",
          namespaceKey:
            "insights.engineering-notes.namespace-labels.aristobyte-ui",
          titleKey: "insights.engineering-notes.notes.note-3.title",
          descriptionKey: "insights.engineering-notes.notes.note-3.description",
        },
        {
          id: "note-4",
          date: "2026-01-24",
          type: "release" as const,
          typeLabelKey: "insights.engineering-notes.filters.release",
          namespaceKey:
            "insights.engineering-notes.namespace-labels.aristobyte",
          titleKey: "insights.engineering-notes.notes.note-4.title",
          descriptionKey: "insights.engineering-notes.notes.note-4.description",
          href: "https://www.npmjs.com/search?q=%40aristobyte",
        },
        {
          id: "note-5",
          date: "2026-01-20",
          type: "architecture" as const,
          typeLabelKey: "insights.engineering-notes.filters.architecture",
          namespaceKey:
            "insights.engineering-notes.namespace-labels.aristobyte-ui",
          titleKey: "insights.engineering-notes.notes.note-5.title",
          descriptionKey: "insights.engineering-notes.notes.note-5.description",
          href: "https://github.com/aristobyte-ui/aristobyte-ui",
        },
        {
          id: "note-6",
          date: "2026-01-16",
          type: "tooling" as const,
          typeLabelKey: "insights.engineering-notes.filters.tooling",
          namespaceKey:
            "insights.engineering-notes.namespace-labels.aristobyte-ui",
          titleKey: "insights.engineering-notes.notes.note-6.title",
          descriptionKey: "insights.engineering-notes.notes.note-6.description",
          href: "https://www.npmjs.com/package/@aristobyte-ui/cli",
        },
        {
          id: "note-7",
          date: "2026-01-12",
          type: "security" as const,
          typeLabelKey: "insights.engineering-notes.filters.security",
          namespaceKey:
            "insights.engineering-notes.namespace-labels.aristobyte-ui",
          titleKey: "insights.engineering-notes.notes.note-7.title",
          descriptionKey: "insights.engineering-notes.notes.note-7.description",
        },
        {
          id: "note-8",
          date: "2026-01-08",
          type: "architecture" as const,
          typeLabelKey: "insights.engineering-notes.filters.architecture",
          namespaceKey:
            "insights.engineering-notes.namespace-labels.aristobyte",
          titleKey: "insights.engineering-notes.notes.note-8.title",
          descriptionKey: "insights.engineering-notes.notes.note-8.description",
          href: "https://github.com/aristobyte",
        },
        {
          id: "note-9",
          date: "2026-01-05",
          type: "release" as const,
          typeLabelKey: "insights.engineering-notes.filters.release",
          namespaceKey:
            "insights.engineering-notes.namespace-labels.aristobyte-ui",
          titleKey: "insights.engineering-notes.notes.note-9.title",
          descriptionKey: "insights.engineering-notes.notes.note-9.description",
          href: "https://www.npmjs.com/package/@aristobyte-ui/cli",
        },
        {
          id: "note-10",
          date: "2026-01-03",
          type: "release" as const,
          typeLabelKey: "insights.engineering-notes.filters.release",
          namespaceKey:
            "insights.engineering-notes.namespace-labels.aristobyte-ui",
          titleKey: "insights.engineering-notes.notes.note-10.title",
          descriptionKey:
            "insights.engineering-notes.notes.note-10.description",
          href: "https://github.com/aristobyte-ui/aristobyte-ui/releases",
        },
        {
          id: "note-11",
          date: "2025-12-30",
          type: "decision" as const,
          typeLabelKey: "insights.engineering-notes.filters.decision",
          namespaceKey:
            "insights.engineering-notes.namespace-labels.aristobyte",
          titleKey: "insights.engineering-notes.notes.note-11.title",
          descriptionKey:
            "insights.engineering-notes.notes.note-11.description",
        },
        {
          id: "note-12",
          date: "2025-12-27",
          type: "decision" as const,
          typeLabelKey: "insights.engineering-notes.filters.decision",
          namespaceKey:
            "insights.engineering-notes.namespace-labels.aristobyte-ui",
          titleKey: "insights.engineering-notes.notes.note-12.title",
          descriptionKey:
            "insights.engineering-notes.notes.note-12.description",
        },
        {
          id: "note-13",
          date: "2025-12-24",
          type: "migration" as const,
          typeLabelKey: "insights.engineering-notes.filters.migration",
          namespaceKey:
            "insights.engineering-notes.namespace-labels.aristobyte",
          titleKey: "insights.engineering-notes.notes.note-13.title",
          descriptionKey:
            "insights.engineering-notes.notes.note-13.description",
        },
        {
          id: "note-14",
          date: "2025-12-20",
          type: "migration" as const,
          typeLabelKey: "insights.engineering-notes.filters.migration",
          namespaceKey:
            "insights.engineering-notes.namespace-labels.aristobyte-ui",
          titleKey: "insights.engineering-notes.notes.note-14.title",
          descriptionKey:
            "insights.engineering-notes.notes.note-14.description",
        },
        {
          id: "note-15",
          date: "2025-12-18",
          type: "architecture" as const,
          typeLabelKey: "insights.engineering-notes.filters.architecture",
          namespaceKey:
            "insights.engineering-notes.namespace-labels.aristobyte",
          titleKey: "insights.engineering-notes.notes.note-15.title",
          descriptionKey:
            "insights.engineering-notes.notes.note-15.description",
        },
        {
          id: "note-16",
          date: "2025-12-15",
          type: "tooling" as const,
          typeLabelKey: "insights.engineering-notes.filters.tooling",
          namespaceKey:
            "insights.engineering-notes.namespace-labels.aristobyte-ui",
          titleKey: "insights.engineering-notes.notes.note-16.title",
          descriptionKey:
            "insights.engineering-notes.notes.note-16.description",
          href: "https://github.com/aristobyte-ui/aristobyte-ui/tree/master/packages/cli",
        },
        {
          id: "note-17",
          date: "2025-12-12",
          type: "tooling" as const,
          typeLabelKey: "insights.engineering-notes.filters.tooling",
          namespaceKey:
            "insights.engineering-notes.namespace-labels.aristobyte",
          titleKey: "insights.engineering-notes.notes.note-17.title",
          descriptionKey:
            "insights.engineering-notes.notes.note-17.description",
        },
        {
          id: "note-18",
          date: "2025-12-08",
          type: "security" as const,
          typeLabelKey: "insights.engineering-notes.filters.security",
          namespaceKey:
            "insights.engineering-notes.namespace-labels.aristobyte",
          titleKey: "insights.engineering-notes.notes.note-18.title",
          descriptionKey:
            "insights.engineering-notes.notes.note-18.description",
        },
        {
          id: "note-19",
          date: "2025-12-05",
          type: "security" as const,
          typeLabelKey: "insights.engineering-notes.filters.security",
          namespaceKey:
            "insights.engineering-notes.namespace-labels.aristobyte-ui",
          titleKey: "insights.engineering-notes.notes.note-19.title",
          descriptionKey:
            "insights.engineering-notes.notes.note-19.description",
        },
        {
          id: "note-20",
          date: "2025-12-02",
          type: "release" as const,
          typeLabelKey: "insights.engineering-notes.filters.release",
          namespaceKey:
            "insights.engineering-notes.namespace-labels.aristobyte",
          titleKey: "insights.engineering-notes.notes.note-20.title",
          descriptionKey:
            "insights.engineering-notes.notes.note-20.description",
          href: "https://github.com/aristobyte",
        },
      ],
      noteTypeIcon: {
        release: "RocketLaunchOutline",
        decision: "SourceBranch",
        migration: "SwapHorizontal",
        architecture: "VectorLink",
        tooling: "Tools",
        security: "ShieldCheckOutline",
      },
      deepDives: [
        {
          id: "d1",
          titleKey: "insights.engineering-notes.deep-dives.items.d1.title",
          descriptionKey:
            "insights.engineering-notes.deep-dives.items.d1.description",
        },
        {
          id: "d2",
          titleKey: "insights.engineering-notes.deep-dives.items.d2.title",
          descriptionKey:
            "insights.engineering-notes.deep-dives.items.d2.description",
        },
        {
          id: "d3",
          titleKey: "insights.engineering-notes.deep-dives.items.d3.title",
          descriptionKey:
            "insights.engineering-notes.deep-dives.items.d3.description",
        },
      ],
    },
    openSourceRadar: {
      sections: [
        {
          id: "releases",
          titleKey: "insights.open-source-radar.sections.releases.title",
          items: [
            {
              id: "ui-cli-release",
              titleKey:
                "insights.open-source-radar.sections.releases.items.ui-cli-release.title",
              descriptionKey:
                "insights.open-source-radar.sections.releases.items.ui-cli-release.description",
              ctaKey:
                "insights.open-source-radar.sections.releases.items.ui-cli-release.cta",
              href: "https://www.npmjs.com/package/@aristobyte-ui/cli",
            },
            {
              id: "ui-releases",
              titleKey:
                "insights.open-source-radar.sections.releases.items.ui-releases.title",
              descriptionKey:
                "insights.open-source-radar.sections.releases.items.ui-releases.description",
              ctaKey:
                "insights.open-source-radar.sections.releases.items.ui-releases.cta",
              href: "https://github.com/aristobyte-ui/aristobyte-ui/releases",
            },
          ],
        },
        {
          id: "milestones",
          titleKey: "insights.open-source-radar.sections.milestones.title",
          items: [
            {
              id: "project-board",
              titleKey:
                "insights.open-source-radar.sections.milestones.items.project-board.title",
              descriptionKey:
                "insights.open-source-radar.sections.milestones.items.project-board.description",
              ctaKey:
                "insights.open-source-radar.sections.milestones.items.project-board.cta",
              href: "https://github.com/orgs/aristobyte-ui/projects/2/views/1?filterQuery=",
            },
            {
              id: "apps-overview",
              titleKey:
                "insights.open-source-radar.sections.milestones.items.apps-overview.title",
              descriptionKey:
                "insights.open-source-radar.sections.milestones.items.apps-overview.description",
              ctaKey:
                "insights.open-source-radar.sections.milestones.items.apps-overview.cta",
              href: "/apps",
            },
          ],
        },
        {
          id: "discussions",
          titleKey: "insights.open-source-radar.sections.discussions.title",
          items: [
            {
              id: "org-discussions",
              titleKey:
                "insights.open-source-radar.sections.discussions.items.org-discussions.title",
              descriptionKey:
                "insights.open-source-radar.sections.discussions.items.org-discussions.description",
              ctaKey:
                "insights.open-source-radar.sections.discussions.items.org-discussions.cta",
              href: "https://github.com/orgs/aristobyte-ui/discussions",
            },
            {
              id: "community-route",
              titleKey:
                "insights.open-source-radar.sections.discussions.items.community-route.title",
              descriptionKey:
                "insights.open-source-radar.sections.discussions.items.community-route.description",
              ctaKey:
                "insights.open-source-radar.sections.discussions.items.community-route.cta",
              href: "/community",
            },
          ],
        },
      ],
    },
  },
  contact: {
    hero: {
      icon: Icons.AristoByte,
      links: [
        {
          id: "email",
          href: "mailto:info@aristobyte.com",
          type: LinkType.NEXT_LINK,
          labelKey: "contact.hero.links.email",
        },
        {
          id: "whatsapp",
          href: "https://wa.me/48451652749",
          type: LinkType.NEXT_LINK,
          labelKey: "contact.hero.links.whatsapp",
        },
      ],
    },
    cards: [
      {
        id: "email",
        href: "mailto:info@aristobyte.com",
        titleKey: "contact.cards.email.title",
        valueKey: "contact.cards.email.value",
        descriptionKey: "contact.cards.email.description",
        actionKey: "contact.cards.email.action",
      },
      {
        id: "whatsapp",
        href: "https://wa.me/48451652749",
        titleKey: "contact.cards.whatsapp.title",
        valueKey: "contact.cards.whatsapp.value",
        descriptionKey: "contact.cards.whatsapp.description",
        actionKey: "contact.cards.whatsapp.action",
      },
    ],
  },
  footer: {
    socials: [
      {
        id: "github",
        labelKey: "footer.social.github",
        href: "https://github.com/aristobyte",
        iconName: "GithubBrand",
      },
      {
        id: "stackoverflow",
        labelKey: "footer.social.stackoverflow",
        href: "https://stackoverflow.com/users/30507294/aristobyte",
        iconName: "StackOverflowBrand",
      },
      {
        id: "npm",
        labelKey: "footer.social.npm",
        href: "https://www.npmjs.com/~aristobyte_team",
        iconName: "NpmBrand",
      },
      {
        id: "email",
        labelKey: "footer.social.email",
        href: "mailto:info.aristobyte@gmail.com",
        iconName: "EmailOutline",
      },
      {
        id: "linkedin",
        labelKey: "footer.social.linkedin",
        href: "http://linkedin.com/company/aristobyte/",
        iconName: "LinkedinBrand",
      },
      {
        id: "instagram",
        labelKey: "footer.social.instagram",
        href: "https://www.instagram.com/aristo_byte/",
        iconName: "InstagramBrand",
      },
      {
        id: "youtube",
        labelKey: "footer.social.youtube",
        href: "https://www.youtube.com/@aristobyte",
        iconName: "YoutubeBrand",
      },
      {
        id: "open-collective",
        labelKey: "footer.social.open-collective",
        href: "https://opencollective.com/aristobyte",
        iconName: "OpenCollective",
      },
      {
        id: "patreon",
        labelKey: "footer.social.patreon",
        href: "https://www.patreon.com/c/aristobyte",
        iconName: "PatreonBrand",
      },
    ],
  },
  compliance: {
    main: {
      list: [
        {
          id: "terms-and-conditions",
          href: "/compliance/terms-and-conditions",
          labelKey: "compliance.main.list.terms-and-conditions",
        },
        {
          id: "cookie-policy",
          href: "/compliance/cookie-policy",
          labelKey: "compliance.main.list.cookie-policy",
        },
        {
          id: "privacy-policy",
          href: "/compliance/privacy-policy",
          labelKey: "compliance.main.list.privacy-policy",
        },
        {
          id: "return-policy",
          href: "/compliance/return-policy",
          labelKey: "compliance.main.list.return-policy",
        },
        {
          id: "acceptable-use-policy",
          href: "/compliance/acceptable-use-policy",
          labelKey: "compliance.main.list.acceptable-use-policy",
        },
        {
          id: "disclaimer",
          href: "/compliance/disclaimer",
          labelKey: "compliance.main.list.disclaimer",
        },
        {
          id: "eula",
          href: "/compliance/eula",
          labelKey: "compliance.main.list.eula",
        },
        {
          id: "dsar",
          href: "/compliance/dsar",
          labelKey: "compliance.main.list.dsar",
        },
      ],
    },
  },
};
