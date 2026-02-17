import {test} from "@playwright/test";

    test("simple google test", async ({page}) => {
        // test codes

        await page.goto("https://www.google.com");
        await page.waitForTimeout(3000);

       let searchBox = page.locator("textarea[class='yZiJbe']");

       await searchBox.fill("CYDEO");
       //await page.waitForTimeout(3000);

       searchBox.press("Enter");
        //await page.waitForTimeout(3000);




});

/*

<textarea jsname="yZiJbe" class="gLFyf" aria-controls="Alh6id" 
aria-owns="Alh6id" autofocus="" title="Search" value="" 
aria-label="Search" placeholder="" aria-autocomplete="both" 
aria-expanded="true" aria-haspopup="false" autocapitalize="off" 
autocomplete="off" autocorrect="off" id="APjFqb" maxlength="2048" 
name="q" role="combobox" rows="1" spellcheck="false" 
data-ved="0ahUKEwi4-sPXiMOSAxXQKlkFHVVLOMQQ39UDCCg" a
ria-activedescendant="" style=""></textarea>

*/


//textarea[@class = 'yZiJbe']