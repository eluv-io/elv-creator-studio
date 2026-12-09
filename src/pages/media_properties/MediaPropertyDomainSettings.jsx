import {observer} from "mobx-react-lite";
import {useParams} from "react-router-dom";
import {rootStore, mediaPropertyStore, uiStore} from "@/stores";
import PageContent from "@/components/common/PageContent.jsx";
import Inputs from "@/components/inputs/Inputs";
import {Accordion, Group, Stack, Title} from "@mantine/core";
import {MediaPropertyLoginConsentSpec} from "@/specs/MediaPropertySpecs.js";
import ColorOptions from "@/components/inputs/media_property/Components.jsx";

const UserQuestionnaire = observer(() => {
  const { mediaPropertyId } = useParams();

  const mediaProperty = mediaPropertyStore.mediaProperties[mediaPropertyId];

  if(!mediaProperty) { return null; }

  const info = mediaProperty?.metadata?.public?.asset_metadata?.info || {};

  const l10n = rootStore.l10n.pages.media_property.form;
  const inputProps = {
    store: mediaPropertyStore,
    objectId: mediaPropertyId,
    category: l10n.categories.login_settings,
    subcategory: l10n.categories.user_questionnaire,
    path: "/public/asset_metadata/info/login/user_questionnaire"
  };

  return (
    <>
      <Title order={5} mt={35} mb="md">
        { l10n.categories.user_questionnaire }
      </Title>
      <Inputs.Checkbox
        {...inputProps}
        {...l10n.login.user_questionnaire.enable}
        defaultValue={false}
        field="enable"
      />
      {
        !info.login?.user_questionnaire?.enable ? null :
          <>
            <Inputs.Text
              {...inputProps}
              {...l10n.login.user_questionnaire.version_key}
              defaultValue="default"
              field="version_key"
            />
            <Inputs.List
              {...inputProps}
              {...l10n.login.user_questionnaire.questions}
              defaultValue={false}
              field="questions"
              renderItem={props =>
                <>
                  <Inputs.UUID
                    {...props}
                    {...l10n.common.id}
                    hidden
                    field="id"
                  />
                  <Inputs.Text
                    {...props}
                    {...l10n.login.user_questionnaire.question.title}
                    field="title"
                  />
                  <Inputs.TextArea
                    {...props}
                    {...l10n.login.user_questionnaire.question.description}
                    field="description"
                  />
                  <Inputs.Text
                    required
                    {...props}
                    {...l10n.login.user_questionnaire.question.key}
                    field="key"
                  />
                   <Inputs.Select
                    {...props}
                    {...l10n.login.user_questionnaire.question.type}
                    field="type"
                    defaultValue="select"
                    options={[
                      { label: "Single", value: "select" },
                      { label: "Multiple", value: "multiselect" }
                    ]}
                  />
                  <Inputs.Checkbox
                    {...props}
                    {...l10n.login.user_questionnaire.question.required}
                    defaultValue={false}
                    field="required"
                  />
                  <Inputs.List
                    {...props}
                    {...l10n.login.user_questionnaire.question.options}
                    field="options"
                  />
                </>
              }
            />
            <Inputs.Text
              {...inputProps}
              {...l10n.login.user_questionnaire.confirmation.title}
              field="confirmation_title"
            />
            <Inputs.TextArea
              {...inputProps}
              {...l10n.login.user_questionnaire.confirmation.description}
              field="confirmation_description"
            />
          </>
      }
    </>
  );
});

const LoginStyling = observer(() => {
  const { mediaPropertyId } = useParams();

  const l10n = rootStore.l10n.pages.media_property.form;
  const inputProps = {
    store: mediaPropertyStore,
    objectId: mediaPropertyId,
    category: l10n.categories.login_settings,
    subcategory: l10n.categories.login_theme,
    path: "/public/asset_metadata/info/login/styling"
  };

  return (
    <>
      <Title order={5} mt={35} mb="md">
        { l10n.categories.login_theme }
      </Title>
      <Inputs.ImageInput
        {...inputProps}
        {...l10n.login.styling.logos}
        componentProps={{maw: uiStore.inputWidthWide}}
        fields={[
          { ...l10n.login.styling.logo, field: "logo" },
          { ...l10n.login.styling.logo_tv, field: "logo_tv" },
          { ...l10n.login.styling.powered_by_logo, field: "powered_by_logo" }
        ]}
      />
      <Inputs.ImageInput
        {...inputProps}
        {...l10n.login.styling.background_image}
        componentProps={{maw: uiStore.inputWidthWide}}
        fields={[
          { ...l10n.login.styling.background_image_desktop, field: "background_image_desktop", aspectRatio: 16/9, baseSize: 115 },
          { ...l10n.login.styling.background_image_tv, field: "background_image_tv", aspectRatio: 16/9, baseSize: 115 },
          { ...l10n.login.styling.background_image_mobile, field: "background_image_mobile", aspectRatio: 1/2, baseSize: 115 },
        ]}
      />
      <Inputs.InputWrapper {...l10n.login.styling.text}>
        <Group noWrap>
          <Inputs.Color
            {...inputProps}
            {...l10n.login.styling.primary_text_color}
            field="primary_text_color"
          />
          <Inputs.Color
            {...inputProps}
            {...l10n.login.styling.secondary_text_color}
            field="secondary_text_color"
          />
          <Inputs.Color
            {...inputProps}
            {...l10n.login.styling.link_color}
            field="link_color"
          />
        </Group>
      </Inputs.InputWrapper>
      <Group maw={800} mb="md">
        <ColorOptions
          {...inputProps}
          {...l10n.login.styling.login_box}
          field="login_box"
          mb={0}
        />
        <ColorOptions
          {...inputProps}
          {...l10n.login.styling.sign_in_button}
          field="sign_in_button"
          mb={0}
        />
        <ColorOptions
          {...inputProps}
          {...l10n.login.styling.sign_up_button}
          field="sign_up_button"
          mb={0}
        />
        <ColorOptions
          {...inputProps}
          {...l10n.login.styling.inputs}
          field="inputs"
          mb={0}
        />
      </Group>
    </>
  );
});

const LoginTerms = observer(() => {
  const { mediaPropertyId } = useParams();

  const l10n = rootStore.l10n.pages.media_property.form;
  const inputProps = {
    store: mediaPropertyStore,
    objectId: mediaPropertyId,
    category: l10n.categories.login_settings,
    subcategory: l10n.categories.login_terms,
    path: "/public/asset_metadata/info/login/terms"
  };

  return (
    <>
      <Title order={5} mt={35} mb="md">
        { l10n.categories.login_terms }
      </Title>
      <Inputs.RichText
        {...inputProps}
        {...l10n.login.terms.terms_and_conditions}
        localizable
        field="terms"
      />
      <Inputs.InputWrapper
        {...inputProps}
        {...l10n.login.terms.terms_document}
      >
        <Stack mt="md" spacing={0}>
          <Inputs.Text
            {...inputProps}
            {...l10n.login.terms.terms_document_link_text}
            localizable
            field="terms_document_link_text"
          />
          <Inputs.File
            {...inputProps}
            {...l10n.login.terms.terms_document_file}
            localizable
            extensions={["pdf", "html"]}
            field="terms_document"
          />
        </Stack>
      </Inputs.InputWrapper>
    </>
  );
});

const LoginConsentOptions = observer(() => {
  const { mediaPropertyId } = useParams();

  const mediaProperty = mediaPropertyStore.mediaProperties[mediaPropertyId];

  if(!mediaProperty) { return null; }

  const info = mediaProperty?.metadata?.public?.asset_metadata?.info || {};

  const l10n = rootStore.l10n.pages.media_property.form;
  const inputProps = {
    store: mediaPropertyStore,
    objectId: mediaPropertyId,
    category: l10n.categories.login_settings,
    subcategory: l10n.categories.login_consent_options,
    path: "/public/asset_metadata/info/login/consent"
  };

  return (
    <>
      <Title order={5} mt={35} mb="md">
        { l10n.categories.login_consent_options }
      </Title>
      <Inputs.Checkbox
        {...inputProps}
        {...l10n.login.consent.require_consent}
        defaultValue={false}
        field="require_consent"
      />
      {
        !info.login?.consent?.require_consent ? null :
          <Inputs.Checkbox
            {...inputProps}
            {...l10n.login.consent.default_consent}
            defaultValue={true}
            field="default_consent"
          />
      }
      <Inputs.List
        {...inputProps}
        {...l10n.login.consent.custom_consent_options}
        newItemSpec={MediaPropertyLoginConsentSpec}
        field="consent_options"
        fields={[
          { ...l10n.login.consent.key, InputComponent: Inputs.Text, field: "key" },
          { ...l10n.login.consent.initially_checked, InputComponent: Inputs.Checkbox, defaultValue: true, field: "initially_checked" },
          { ...l10n.login.consent.required, InputComponent: Inputs.Checkbox, defaultValue: false, field: "required" },
          { ...l10n.login.consent.message, InputComponent: Inputs.RichText, field: "message", localizable: true },
        ]}
      />
    </>
  );
});

const FeatureSettings = observer(() => {
  const { mediaPropertyId } = useParams();

  const mediaProperty = mediaPropertyStore.mediaProperties[mediaPropertyId];

  if(!mediaProperty) { return null; }

  const l10n = rootStore.l10n.pages.media_property.form;
  const inputProps = {
    store: mediaPropertyStore,
    objectId: mediaPropertyId,
    category: l10n.categories.domain_settings,
    subcategory: l10n.categories.feature_settings,
    path: "/public/asset_metadata/info/domain/features"
  };

  return (
    <>
      <Inputs.InputWrapper {...l10n.domain.features.features} maw={400}>
        <Stack mt="md" spacing="xs">
          <Inputs.Checkbox
            {...inputProps}
            {...l10n.domain.features.discover}
            defaultValue={true}
            field="discover"
            componentProps={{mb: 0}}
          />
          <Inputs.Checkbox
            {...inputProps}
            {...l10n.domain.features.secondary_marketplace}
            defaultValue={true}
            field="secondary_marketplace"
            componentProps={{mb: 0}}
          />
          <Inputs.Checkbox
            {...inputProps}
            {...l10n.domain.features.gifting}
            defaultValue={true}
            field="gifting"
            componentProps={{mb: 0}}
          />
        </Stack>
      </Inputs.InputWrapper>
    </>
  );
});

const MediaPropertyDomainSettings = observer(() => {
  const { mediaPropertyId } = useParams();

  const mediaProperty = mediaPropertyStore.mediaProperties[mediaPropertyId];

  if(!mediaProperty) { return null; }

  const info = mediaProperty?.metadata?.public?.asset_metadata?.info || {};

  const l10n = rootStore.l10n.pages.media_property.form;
  const inputProps = {
    store: mediaPropertyStore,
    objectId: mediaPropertyId,
    category: l10n.categories.domain_settings,
    path: "/public/asset_metadata/info/domain"
  };

  return (
    <PageContent
      title={`${info.name || mediaProperty.name || "Media Property"} - Customization Settings`}
      section="mediaProperty"
      useHistory
    >
      <Inputs.URL
        {...inputProps}
        {...l10n.domain.custom_domain}
        subcategory={l10n.categories.domain_settings}
        path="/public/asset_metadata/info/domain"
        field="custom_domain"
        defaultValue=""
      />
      <Inputs.List
        {...inputProps}
        {...l10n.domain.secondary_custom_domains}
        subcategory={l10n.categories.domain_settings}
        path="/public/asset_metadata/info/domain"
        field="secondary_custom_domains"
      />
      <Inputs.URL
        {...inputProps}
        {...l10n.domain.tv_login_custom_domain}
        subcategory={l10n.categories.domain_settings}
        path="/public/asset_metadata/info/domain"
        field="tv_login_custom_domain"
        defaultValue=""
      />
      <Inputs.URL
        {...inputProps}
        {...l10n.domain.embed_url_custom_domain}
        subcategory={l10n.categories.domain_settings}
        path="/public/asset_metadata/info/domain"
        field="embed_url_custom_domain"
        defaultValue=""
      />
      <Inputs.URL
        {...inputProps}
        {...l10n.domain.playout_url_custom_domain}
        subcategory={l10n.categories.domain_settings}
        path="/public/asset_metadata/info/domain"
        field="playout_url_custom_domain"
        defaultValue=""
      />
      <Inputs.Checkbox
        {...inputProps}
        {...l10n.domain.hide_home_button}
        subcategory={l10n.categories.domain_settings}
        path="/public/asset_metadata/info/domain"
        field="hide_home_button"
      />
      <Inputs.Checkbox
        {...inputProps}
        {...l10n.domain.hide_eluvio_terms}
        subcategory={l10n.categories.domain_settings}
        path="/public/asset_metadata/info/domain"
        field="hide_eluvio_terms"
      />
      <Title order={3} mt={50} mb="md">
        { l10n.categories.purchase_settings }
      </Title>
      <Inputs.Select
        {...inputProps}
        {...l10n.purchase_settings.purchase_redirect}
        subcategory={l10n.categories.purchase_settings}
        path="/public/asset_metadata/info/purchase_settings"
        field="purchase_redirect"
        defaultValue=""
        options={[
          { label: "None", value: "" },
          { label: "(Property Main Page)", value: "main" },
          ...Object.keys(info.pages || {})
            .filter(pageId => pageId !== "main")
            .map(pageId => ({
              label: info.pages[pageId].label,
              value: pageId
            }))
        ]}
      />
      <Inputs.SingleImageInput
        {...inputProps}
        {...l10n.purchase_settings.purchase_background_tv}
        subcategory={l10n.categories.purchase_settings}
        path="/public/asset_metadata/info/purchase_settings"
        field="background_tv"
        aspectRatio={16/9}
      />
      <Title order={3} mt={50} mb="md">
        { l10n.categories.login_settings }
      </Title>
      <Inputs.Checkbox
        {...inputProps}
        {...l10n.login.disable_login}
        category={l10n.categories.login_settings}
        path="/public/asset_metadata/info/login/settings"
        defaultValue={false}
        field="disable_login"
      />
      {
        info?.login?.settings?.disable_login ? null :
          <>
            <Inputs.Checkbox
              {...inputProps}
              {...l10n.login.disable_registration}
              category={l10n.categories.login_settings}
              path="/public/asset_metadata/info/login/settings"
              defaultValue={false}
              field="disable_registration"
            />
            {
              info.login?.settings?.disable_registration ? null :
                <>
                  <Inputs.Checkbox
                    {...inputProps}
                    {...l10n.login.disable_third_party_login}
                    category={l10n.categories.login_settings}
                    path="/public/asset_metadata/info/login/settings"
                    defaultValue={false}
                    field="disable_third_party_login"
                  />
                  {
                    info.login?.settings?.disable_third_party_login ? null :
                      <Stack ml="xl" spacing={0}>
                        <Inputs.Checkbox
                          {...inputProps}
                          {...l10n.login.disable_google_login}
                          category={l10n.categories.login_settings}
                          path="/public/asset_metadata/info/login/settings"
                          defaultValue={false}
                          field="disable_google_login"
                          componentProps={{maw: uiStore.inputWidthNarrow}}
                        />
                        <Inputs.Checkbox
                          {...inputProps}
                          {...l10n.login.disable_apple_login}
                          category={l10n.categories.login_settings}
                          path="/public/asset_metadata/info/login/settings"
                          defaultValue={false}
                          field="disable_apple_login"
                          componentProps={{maw: uiStore.inputWidthNarrow}}
                        />
                        <Inputs.Checkbox
                          {...inputProps}
                          {...l10n.login.disable_facebook_login}
                          category={l10n.categories.login_settings}
                          path="/public/asset_metadata/info/login/settings"
                          defaultValue={true}
                          field="disable_facebook_login"
                          componentProps={{maw: uiStore.inputWidthNarrow}}
                        />
                      </Stack>
                  }
                </>
            }

            <Accordion maw={uiStore.inputWidth} variant="contained">
              <Accordion.Item value="advanced">
                <Accordion.Control>
                  { l10n.categories.advanced_login_settings }
                </Accordion.Control>
                <Accordion.Panel>
                  {
                    info.login?.settings?.use_openid ? null :
                      <Inputs.Checkbox
                        {...inputProps}
                        {...l10n.login.advanced.use_auth0}
                        category={l10n.categories.login_settings}
                        subcategory={l10n.categories.advanced_login_settings}
                        path="/public/asset_metadata/info/login/settings"
                        defaultValue={false}
                        field="use_auth0"
                      />
                  }
                  {
                    !info.login?.settings?.use_auth0 ? null :
                      <>
                        <Inputs.Text
                          {...inputProps}
                          {...l10n.login.advanced.auth0_domain}
                          category={l10n.categories.login_settings}
                          subcategory={l10n.categories.advanced_login_settings}
                          path="/public/asset_metadata/info/login/settings"
                          field="auth0_domain"
                        />
                        <Inputs.Text
                          {...inputProps}
                          {...l10n.login.advanced.auth0_client_id}
                          category={l10n.categories.login_settings}
                          subcategory={l10n.categories.advanced_login_settings}
                          path="/public/asset_metadata/info/login/settings"
                          field="auth0_client_id"
                        />
                        <Inputs.Text
                          {...inputProps}
                          {...l10n.login.advanced.auth0_native_client_id}
                          category={l10n.categories.login_settings}
                          subcategory={l10n.categories.advanced_login_settings}
                          path="/public/asset_metadata/info/login/settings"
                          field="auth0_native_client_id"
                        />
                      </>
                  }
                  {
                    info.login?.settings?.use_auth0 ? null :
                      <Inputs.Checkbox
                        {...inputProps}
                        {...l10n.login.advanced.use_openid}
                        category={l10n.categories.login_settings}
                        subcategory={l10n.categories.advanced_login_settings}
                        path="/public/asset_metadata/info/login/settings"
                        defaultValue={false}
                        field="use_openid"
                      />
                  }
                  {
                    !info.login?.settings?.use_openid ? null :
                      <>
                        <Inputs.Text
                          {...inputProps}
                          {...l10n.login.advanced.openid_endpoint}
                          category={l10n.categories.login_settings}
                          subcategory={l10n.categories.advanced_login_settings}
                          path="/public/asset_metadata/info/login/settings"
                          field="openid_endpoint"
                        />
                        <Inputs.Text
                          {...inputProps}
                          {...l10n.login.advanced.openid_client_id}
                          category={l10n.categories.login_settings}
                          subcategory={l10n.categories.advanced_login_settings}
                          path="/public/asset_metadata/info/login/settings"
                          field="openid_client_id"
                        />
                        <Inputs.Text
                          {...inputProps}
                          {...l10n.login.advanced.openid_logout_url}
                          category={l10n.categories.login_settings}
                          subcategory={l10n.categories.advanced_login_settings}
                          path="/public/asset_metadata/info/login/settings"
                          field="openid_logout_url"
                        />
                      </>
                  }

                </Accordion.Panel>
              </Accordion.Item>
            </Accordion>

            <LoginStyling />
            <LoginTerms />
            <LoginConsentOptions />
            <UserQuestionnaire />
          </>
      }

      <Title order={3} mt={50} mb="md">
        { l10n.categories.feature_settings }
      </Title>
      <FeatureSettings />
    </PageContent>
  );
});

export default MediaPropertyDomainSettings;
