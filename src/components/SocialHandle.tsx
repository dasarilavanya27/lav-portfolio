import { FaGithub, FaGoogle, FaLinkedin } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";

import SocialLink from "@/components/SocialLink";
import { socialHandles } from "@/data/data";

const SocialHandle = () => {
    return (
        <div className="flex gap-4">
            <SocialLink
                href={socialHandles.LinkedIn.url || "#"}
                icon={FaLinkedin}
                label="LinkedIn"
                backgroundColor="#0E76A8"
            />
            <SocialLink
                href={socialHandles.Google.url || "#"}
                icon={FaGoogle}
                label="Google"
                backgroundColor="#EA4336"
            />
            {socialHandles.Github.url && (
                <SocialLink
                    href={socialHandles.Github.url}
                    icon={FaGithub}
                    label="GitHub"
                    backgroundColor="#24292f"
                />
            )}
            <SocialLink
                href={socialHandles.Leetcode.url || "#"}
                icon={SiLeetcode}
                label="Leetcode"
                backgroundColor="#FFB700"
            />
        </div>
    );
};

export default SocialHandle;
