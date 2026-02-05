import {useEffect} from "react";

const useBootstrapForAdminPages = (isAdminPages) => {
    useEffect(() => {
        if (isAdminPages) {

            // Sets Attributes
            document.documentElement.setAttribute('data-layout', 'vertical');
            document.documentElement.setAttribute('data-topbar', 'light');
            document.documentElement.setAttribute('data-sidebar', 'dark');
            document.documentElement.setAttribute('data-sidebar-size', 'lg');
            document.documentElement.setAttribute('data-sidebar-image', 'none');
            document.documentElement.setAttribute('data-preloader', 'disable');
            document.documentElement.setAttribute('data-theme', 'default');
            document.documentElement.setAttribute('data-theme-colors', 'default');

            // Create and append app.min.css
            const linkApp = document.createElement("link");
            linkApp.rel = "stylesheet";
            linkApp.href = "/assets/vendor/app.min.css";
            linkApp.type = "text/css";
            linkApp.id = "app-styles";
            document.head.appendChild(linkApp);

            // Create and append icons.min.css
            const linkIcon = document.createElement("link");
            linkIcon.rel = "stylesheet";
            linkIcon.href = "/assets/vendor/icons.min.css";
            linkIcon.type = "text/css";
            linkIcon.id = "icon-styles";
            document.head.appendChild(linkIcon);

            // Create and append bootstrap.min.css v5.3.2
            const linkBootstrap = document.createElement("link");
            linkBootstrap.rel = "stylesheet";
            linkBootstrap.href = "/assets/vendor/bootstrap.min.css";
            linkBootstrap.type = "text/css";
            linkBootstrap.id = "bootstrap-v5-3-2-styles";
            document.head.appendChild(linkBootstrap);

            // Create and append select 2
            const linkSelect = document.createElement("link");
            linkSelect.rel = "stylesheet";
            linkSelect.href = "/assets/vendor/select2.min.css";
            linkSelect.type = "text/css";
            linkSelect.id = "select2-styles";
            document.head.appendChild(linkSelect);

            /*-----------------
            * Java script
            * ---------------*/

            // Create and append Jquery
            const scriptJquery = document.createElement("script");
            scriptJquery.src = "/assets/js/jquery.js";
            scriptJquery.type = "text/javascript";
            scriptJquery.id = "Jquery-script";
            document.body.appendChild(scriptJquery);

            // Create and append Bootstrap v5.3.2
            const scriptBootstrap = document.createElement("script");
            scriptBootstrap.src = "/assets/js/bootstrap.bundle.min.js";
            scriptBootstrap.type = "text/javascript";
            scriptBootstrap.id = "bootstrap-v5-3-2-script";
            document.body.appendChild(scriptBootstrap);

            // Create and append simplebar.min.js
            const scriptSimpleBar = document.createElement("script");
            scriptSimpleBar.src = "/assets/js/simplebar.min.js";
            scriptSimpleBar.type = "text/javascript";
            scriptSimpleBar.id = "simplbar-script";
            document.body.appendChild(scriptSimpleBar);

            // Create and append waves.min.js
            const scriptWavesMinJs = document.createElement("script");
            scriptWavesMinJs.src = "/assets/js/waves.min.js";
            scriptWavesMinJs.type = "text/javascript";
            scriptWavesMinJs.id = "waves-script";
            document.body.appendChild(scriptWavesMinJs);

            // Create and append feather.min.js
            const scriptFeather = document.createElement("script");
            scriptFeather.src = "/assets/js/feather.min.js";
            scriptFeather.type = "text/javascript";
            scriptFeather.id = "feather-script";
            document.body.appendChild(scriptFeather);

            // Create and append lord-icon-2.1.0.js
            const scriptLordIcon = document.createElement("script");
            scriptLordIcon.src = "/assets/js/lord-icon-2.1.0.js";
            scriptLordIcon.type = "text/javascript";
            scriptLordIcon.id = "lordIcon-script";
            document.body.appendChild(scriptLordIcon);

            // Create and append plugins.js
            const scriptPlugin = document.createElement("script");
            scriptPlugin.src = "/assets/js/plugins.js";
            scriptPlugin.type = "text/javascript";
            scriptPlugin.id = "plugin-script";
            document.body.appendChild(scriptPlugin);

            // Create and append select2.min.js
            const scriptSelect2 = document.createElement("script");
            scriptSelect2.src = "/assets/js/select2.min.js";
            scriptSelect2.type = "text/javascript";
            scriptSelect2.id = "select2-script";
            document.body.appendChild(scriptSelect2);

            // Create and append select2.init.js
            const scriptSelect2InIt = document.createElement("script");
            scriptSelect2InIt.src = "/assets/js/select2.init.js";
            scriptSelect2InIt.type = "text/javascript";
            scriptSelect2InIt.id = "select2InIt-script";
            document.body.appendChild(scriptSelect2InIt);

            // Create and append listjs.init.js
            const scriptListJs = document.createElement("script");
            scriptListJs.src = "/assets/js/listjs.init.js";
            scriptListJs.type = "text/javascript";
            scriptListJs.id = "listJs-script";
            document.body.appendChild(scriptListJs);

            // Create and append app.js
            const scriptApp = document.createElement("script");
            scriptApp.src = "/assets/js/app.js";
            scriptApp.type = "text/javascript";
            scriptApp.id = "app-script";
            document.body.appendChild(scriptApp);


            // Create and append main.js
            const scriptMain = document.createElement("script");
            scriptMain.src = "/assets/js/main.js";
            scriptMain.type = "text/javascript";
            scriptMain.id = "main-script";
            document.body.appendChild(scriptMain);

            // Ensure correct order (e.g., Bootstrap after app.min.css)
            const appLink = document.getElementById("app-styles");
            const bootstrapLink = document.getElementById("bootstrap-v5-3-2-styles");
            document.head.insertBefore(bootstrapLink, appLink.nextSibling);

            // Cleanup on component unmount
            return () => {
                if (document.head.contains(linkApp)) document.head.removeChild(linkApp);
                if (document.head.contains(linkIcon)) document.head.removeChild(linkIcon);
                if (document.head.contains(linkBootstrap)) document.head.removeChild(linkBootstrap);
                if (document.head.contains(linkSelect)) document.head.removeChild(linkSelect);
                /*-----------------
                 * Java script
                * ---------------*/
                if (document.body.contains(scriptJquery)) document.body.removeChild(scriptJquery);
                if (document.body.contains(scriptBootstrap)) document.body.removeChild(scriptBootstrap);
                if (document.body.contains(scriptSimpleBar)) document.body.removeChild(scriptSimpleBar);
                if (document.body.contains(scriptWavesMinJs)) document.body.removeChild(scriptWavesMinJs);
                if (document.body.contains(scriptFeather)) document.body.removeChild(scriptFeather);
                if (document.body.contains(scriptLordIcon)) document.body.removeChild(scriptLordIcon);
                if (document.body.contains(scriptPlugin)) document.body.removeChild(scriptPlugin);
                if (document.body.contains(scriptSelect2)) document.body.removeChild(scriptSelect2);
                if (document.body.contains(scriptSelect2InIt)) document.body.removeChild(scriptSelect2InIt);
                if (document.body.contains(scriptListJs)) document.body.removeChild(scriptListJs);
                if (document.body.contains(scriptApp)) document.body.removeChild(scriptApp);
                if (document.body.contains(scriptMain)) document.body.removeChild(scriptMain);
            };
        }
    }, [isAdminPages]);
};

export default useBootstrapForAdminPages;