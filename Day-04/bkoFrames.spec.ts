import test from "@playwright/test"

test("Handling Frames with FrameLocator", async ({page}) => {

    page.on("dialog", alertType => {

        const Type = alertType.type()
        console.log("The type of the alert is : " + Type)

        const msg = alertType.message()
        console.log("The type of the message is : " + msg)

        alertType.accept()

    })

    await page.goto("https://www.w3schools.com/js/tryit.asp?filename=tryjs_confirm")

    await page.frameLocator("//iframe[@name = 'iframeResult']").locator("//button[text() = 'Try it']").click()


})