"use client";

import * as React from "react";
import { SmartLink } from "@/components/ui";

import { GoBackButton } from "./GoBackButton";

import "./compliance.scss";

export const AcceptableUsePolicy = () => (
  <div className="compliance">
    <div className="compliance__container">
      <div className="compliance__document">
        <h1 className="compliance__title">
          <GoBackButton />
          <span>ACCEPTABLE USE POLICY</span>
        </h1>
        <p className="compliance__date">
          Last updated:&nbsp;<b>19.05.2025</b>
        </p>
        <p className="compliance__par">
          This Acceptable Use Policy (&quot;Policy&quot;) is part of our&nbsp;
          AristoByte &nbsp;(&quot;Legal Terms&quot;) and should therefore be
          read alongside our main Legal Terms:&nbsp;
          <SmartLink className="compliance__link" href="/terms-and-conditions">
            https://aristobyte.com/terms-and-conditions
          </SmartLink>
          . If you do not agree with these Legal Terms, please refrain from
          using our Services. Your continued use of our Services implies
          acceptance of these Legal Terms.
        </p>
        <p className="compliance__par">
          Please carefully review this Policy which applies to any and all:
        </p>
        <p className="compliance__par">
          (a) uses of our Services (as defined in &quot;Legal Terms&quot;)
        </p>
        <p className="compliance__par">
          (b) forms, materials, consent tools, comments, post, and all other
          content available on the Services (&quot;Content&quot;)
        </p>
        <h2 className="compliance__title-small">WHO WE ARE</h2>
        <p className="compliance__par">
          We are AristoByte (&quot;Company,&quot; &quot;we,&quot;
          &quot;us,&quot; or &quot;our&quot;) a company registered in Poland at
          Cracow, Lesse Poland. We operate, as well as any other related
          products and services that refer or link to this Policy (collectively,
          the &quot;Services&quot;).
        </p>
        <h2 className="compliance__title-small">USE OF THE SERVICES</h2>
        <p className="compliance__par">
          When you use the Services, you warrant that you will comply with this
          Policy and with all applicable laws.
        </p>
        <p className="compliance__par">
          You also acknowledge that you may not:
        </p>
        <ul className="compliance__list compliance__list--with-dots">
          <li>
            <p className="compliance__par">
              Systematically retrieve data or other content from the Services to
              create or compile, directly or indirectly, a collection,
              compilation, database, or directory without written permission
              from us.
            </p>
          </li>
          <li>
            <p className="compliance__par">
              Make any unauthorized use of the Services, including collecting
              usernames and/or email addresses of users by electronic or other
              means for the purpose of sending unsolicited email, or creating
              user accounts by automated means or under false pretenses.
            </p>
          </li>
          <li>
            <p className="compliance__par">
              Circumvent, disable, or otherwise interfere with security-related
              features of the Services, including features that prevent or
              restrict the use or copying of any Content or enforce limitations
              on the use of the Services and/or the Content contained therein.
            </p>
          </li>
          <li>
            <p className="compliance__par">
              Engage in unauthorized framing of or linking to the Services.
            </p>
          </li>
          <li>
            <p className="compliance__par">
              Trick, defraud, or mislead us and other users, especially in any
              attempt to learn sensitive account information such as user
              passwords.
            </p>
          </li>
          <li>
            <p className="compliance__par">
              Make improper use of our Services, including our support services
              or submit false reports of abuse or misconduct.
            </p>
          </li>
          <li>
            <p className="compliance__par">
              Engage in any automated use of the Services, such as using scripts
              to send comments or messages, or using any data mining, robots, or
              similar data gathering and extraction tools.
            </p>
          </li>
          <li>
            <p className="compliance__par">
              Interfere with, disrupt, or create an undue burden on the Services
              or the networks or the Services connected.
            </p>
          </li>
          <li>
            <p className="compliance__par">
              Attempt to impersonate another user or person or use the username
              of another user.
            </p>
          </li>
          <li>
            <p className="compliance__par">
              Use any information obtained from the Services in order to harass,
              abuse, or harm another person.
            </p>
          </li>
          <li>
            <p className="compliance__par">
              Use the Services as part of any effort to compete with us or
              otherwise use the Services and/or the Content for any
              revenue-generating endeavor or commercial enterprise.
            </p>
          </li>
          <li>
            <p className="compliance__par">
              Decipher, decompile, disassemble, or reverse engineer any of the
              software comprising or in any way making up a part of the
              Services, except as expressly permitted by applicable law.
            </p>
          </li>
          <li>
            <p className="compliance__par">
              Attempt to bypass any measures of the Services designed to prevent
              or restrict access to the Services, or any portion of the
              Services.
            </p>
          </li>
          <li>
            <p className="compliance__par">
              Harass, annoy, intimidate, or threaten any of our employees or
              agents engaged in providing any portion of the Services to you.
            </p>
          </li>
          <li>
            <p className="compliance__par">
              Delete the copyright or other proprietary rights notice from any
              Content.
            </p>
          </li>
          <li>
            <p className="compliance__par">
              Copy or adapt the Services&rsquo; software, including but not
              limited to Flash, PHP, HTML, JavaScript, or other code.
            </p>
          </li>
          <li>
            <p className="compliance__par">
              Upload or transmit (or attempt to upload or to transmit) viruses,
              Trojan horses, or other material, including excessive use of
              capital letters and spamming (continuous posting of repetitive
              text), that interferes with any party&rsquo;s uninterrupted use
              and enjoyment of the Services or modifies, impairs, disrupts,
              alters, or interferes with the use, features, functions,
              operation, or maintenance of the Services.
            </p>
          </li>
          <li>
            <p className="compliance__par">
              Upload or transmit (or attempt to upload or to transmit) any
              material that acts as a passive or active information collection
              or transmission mechanism, including without limitation, clear
              graphics interchange formats (&quot;gifs&quot;), 1&times;1 pixels,
              web bugs, cookies, or other similar devices (sometimes referred to
              as &quot;spyware&quot; or &quot;passive collection
              mechanisms&quot; or &quot;pcms&quot;).
            </p>
          </li>
          <li>
            <p className="compliance__par">
              Except as may be the result of standard search engine or Internet
              browser usage, use, launch, develop, or distribute any automated
              system, including without limitation, any spider, robot, cheat
              utility, scraper, or offline reader that accesses the Services, or
              using or launching any unauthorized script or other software.
            </p>
          </li>
          <li>
            <p className="compliance__par">
              Disparage, tarnish, or otherwise harm, in our opinion, us and/or
              the Services.
            </p>
          </li>
          <li>
            <p className="compliance__par">
              Use the Services in a manner inconsistent with any applicable laws
              or regulations.
            </p>
          </li>
        </ul>
        <h2 className="compliance__title-small">
          CONSEQUENCES OF BREACHING THIS POLICY
        </h2>
        <p className="compliance__par">
          The consequences for violating our Policy will vary depending on the
          severity of the breach and the user&#39;s history on the Services, by
          way of example:
        </p>
        <p className="compliance__par">
          We may, in some cases, give you a warning, however, if your breach is
          serious or if you continue to breach our Legal Terms and this Policy,
          we have the right to suspend or terminate your access to and use of
          our Services and, if applicable, disable your account. We may also
          notify law enforcement or issue legal proceedings against you when we
          believe that there is a genuine risk to an individual or a threat to
          public safety.
        </p>
        <p className="compliance__par">
          We exclude our liability for all action we may take in response to any
          of your breaches of this Policy.
        </p>
        <h2 className="compliance__title-small">
          HOW CAN YOU CONTACT US ABOUT THIS POLICY?
        </h2>
        <p className="compliance__par">
          If you have any further questions or comments, you may contact us by:
        </p>
      </div>
    </div>
  </div>
);
